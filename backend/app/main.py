"""HTTP API of BoviID."""

from __future__ import annotations

import os
import tempfile
from contextlib import asynccontextmanager
from datetime import date, timedelta
from pathlib import Path

from fastapi import Depends, FastAPI, File, HTTPException, Query, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from . import models as m
from .auth import ROLE_PERMISSIONS, USERS, User, current_user, require
from .db import get_session, init_db
from .domain import rules as r
from .etl.normalize import GROUPS, GROUP_BY_CODE
from .etl.pipeline import import_workbook
from .etl.source import SourceError
from .services import herd as herd_svc
from .services.cache import cached
from .services.common import as_of, bull_names
from .services.passport import build_passport

@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    seed = os.environ.get("BOVIID_SEED_XLSX")
    if seed and Path(seed).exists():  # first start of a fresh installation: migrate the farm's workbook
        from .db import SessionLocal

        with SessionLocal() as s:
            if not s.scalar(select(func.count()).select_from(m.Animal)):
                import_workbook(s, seed, Path(seed).name)
    yield


app = FastAPI(title="BoviID — цифровой паспорт КРС", version="1.0", lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])


DB = Depends(get_session)


# --------------------------------------------------------------------------- #
# reference & session
# --------------------------------------------------------------------------- #

@app.get("/api/health")
def health():
    return {"ok": True}


@app.get("/api/meta")
def meta(s: Session = DB):
    return {
        "as_of": as_of(s),
        "groups": [{"code": g.code, "name": g.name, "category": g.category} for g in GROUPS],
        "bulls": [{"code": b.code, "name": b.name, "breed": b.breed, "supplier": b.supplier, "country": b.country}
                  for b in s.scalars(select(m.Bull).order_by(m.Bull.name))],
        "users": [{"key": u.key, "name": u.name, "role": u.role, "role_label": u.role_label, "duties": u.duties,
                   "can": sorted(ROLE_PERMISSIONS[u.role])} for u in USERS.values()],
        "vet_schedule": [{"action": x.action, "short": x.short, "every_days": x.every_days} for x in r.VET_SCHEDULE],
        "has_data": s.scalar(select(func.count()).select_from(m.Animal)) > 0,
    }


# --------------------------------------------------------------------------- #
# herd & animals
# --------------------------------------------------------------------------- #

@app.get("/api/herd")
def herd(s: Session = DB):
    return cached(s, ("herd",), lambda: herd_svc.overview(s))


@app.get("/api/herd/incomplete")
def herd_incomplete(limit: int = 200, s: Session = DB):
    items = cached(s, ("incomplete",), lambda: herd_svc.incomplete_animals(s, None, as_of(s), limit=None))
    return {"total": len(items), "items": items[:limit]}


@app.get("/api/tasks")
def tasks(days: int = Query(7, ge=1, le=60), s: Session = DB):
    return cached(s, ("tasks", days), lambda: herd_svc.tasks(s, days))


@app.get("/api/analytics")
def analytics(s: Session = DB):
    from .services import analytics as an

    return cached(s, ("analytics",), lambda: an.overview(s))


@app.get("/api/health-map")
def health_map(group: str | None = None, s: Session = DB):
    from .services.health_map import health_map as hm

    return hm(s, group)


@app.get("/api/mastitis-watch")
def mastitis_watch(s: Session = DB):
    from .services import analytics as an

    return an.subclinical_mastitis(s)


class VoiceIn(BaseModel):
    text: str = Field(min_length=3, max_length=500)


@app.post("/api/voice/parse")
def voice_parse(body: VoiceIn, s: Session = DB):
    """Turn one spoken or typed phrase into a record draft. Nothing is saved here:
    the user confirms the draft, and the normal entry endpoint stores it."""
    from .services import voice

    return voice.parse(s, body.text)


@app.get("/api/withdrawal")
def withdrawal(s: Session = DB):
    return herd_svc.withdrawal_list(s)


@app.get("/api/animals")
def animals(q: str | None = None, group: str | None = None, status: str | None = "active",
            sex: str | None = None, flag: str | None = None,
            offset: int = 0, limit: int = Query(50, le=500), s: Session = DB):
    return herd_svc.search(s, q, group, status if status != "all" else None, sex, flag, offset, limit)


@app.get("/api/animals/by-tag")
def by_tag(text: str = Query(..., max_length=2000), s: Session = DB):
    """Tag scan: the text read off an ear tag photo (OCR runs on the phone) → the animals it fits."""
    return herd_svc.tag_match(s, text)


@app.get("/api/animals/{animal_id}")
def passport(animal_id: int, s: Session = DB):
    p = build_passport(s, animal_id)
    if p is None:
        raise HTTPException(404, "Животное не найдено")
    return p


@app.get("/api/animals/{animal_id}/bull-check")
def bull_check(animal_id: int, s: Session = DB):
    """For each bull in the catalogue: is it closely related to this cow?"""
    a = _animal(s, animal_id)
    mother = a.mother
    grandmother = mother.mother if mother else None
    out = []
    for b in s.scalars(select(m.Bull).order_by(m.Bull.name)):
        rel = r.inbreeding_relation(b.code, a.sire_code, mother.sire_code if mother else None,
                                    grandmother.sire_code if grandmother else None)
        out.append({"code": b.code, "name": b.name, "breed": b.breed, "relation": rel, "safe": rel is None})
    return {"animal_id": animal_id, "bulls": out}


# --------------------------------------------------------------------------- #
# data entry
# --------------------------------------------------------------------------- #

def audit(s: Session, user: User, action: str, summary: str, a: m.Animal | None = None) -> None:
    label = None
    if a is not None:
        label = f"инв. {a.inv_no}" + (f" ({a.inzh})" if a.inzh else "")
    s.add(m.AuditEvent(user_name=user.name, role=user.role_label, action=action,
                       animal_id=a.id if a else None, animal_label=label, summary=summary))


def _animal(s: Session, animal_id: int) -> m.Animal:
    a = s.get(m.Animal, animal_id)
    if a is None:
        raise HTTPException(404, "Животное не найдено")
    return a


def _active(a: m.Animal) -> None:
    if a.status != "active":
        raise HTTPException(422, f"Животное выбыло ({r.STATUS_LABELS.get(a.status)}) — новые записи не вносятся")


def _not_future(d: date) -> None:
    if d > date.today():
        raise HTTPException(422, "Дата не может быть в будущем")


class TreatmentIn(BaseModel):
    date: date
    diagnosis: str = Field(min_length=2)
    drug: str | None = None
    dose: str | None = None
    route: str | None = None
    course_days: int = Field(1, ge=1, le=60)
    withdrawal_days: int = Field(0, ge=0, le=90)


@app.post("/api/animals/{animal_id}/treatments")
def add_treatment(animal_id: int, body: TreatmentIn, user: User = Depends(require("treatment")), s: Session = DB):
    from .etl.normalize import normalize_diagnosis

    a = _animal(s, animal_id)
    _active(a)
    _not_future(body.date)
    d = normalize_diagnosis(body.diagnosis)
    release = body.date + timedelta(days=body.course_days + body.withdrawal_days) if body.withdrawal_days else None
    t = m.Treatment(animal_id=a.id, date=body.date, diagnosis=d.name, diagnosis_category=d.category,
                    diagnosis_detail=d.detail, diagnosis_raw=body.diagnosis, drug=body.drug, dose=body.dose,
                    route=body.route, course_days=body.course_days, milk_withdrawal_days=body.withdrawal_days,
                    milk_release_date=release, vet=user.name, match_method="entry", created_by=user.name)
    audit(s, user, "лечение", f"{d.name}, {body.drug or 'препарат не указан'}, {body.course_days} дн."
          + (f", молоко в стоп-лист до {release:%d.%m.%Y}" if release else ""), a)
    s.add(t)
    s.commit()
    return {"id": t.id, "milk_release": release,
            "message": (f"Молоко коровы инв. {a.inv_no} не сдавать в общий танк до {release:%d.%m.%Y}"
                        if release else "Запись внесена")}


class InseminationIn(BaseModel):
    date: date
    bull_code: str
    sexed_semen: bool = False
    heat_detection: str | None = "наблюдение"
    confirm_inbreeding: bool = False


@app.post("/api/animals/{animal_id}/inseminations")
def add_insemination(animal_id: int, body: InseminationIn, user: User = Depends(require("insemination")),
                     s: Session = DB):
    a = _animal(s, animal_id)
    _active(a)
    _not_future(body.date)
    if a.sex != "F":
        raise HTTPException(422, "Осеменять можно только тёлок и коров")
    if s.get(m.Bull, body.bull_code) is None:
        raise HTTPException(422, "Бык не найден в справочнике")
    passport_ = build_passport(s, a.id)
    if passport_["reproduction"].get("state") == "pregnant":
        raise HTTPException(422, "Корова стельная по последнему УЗИ — осеменение не требуется")
    mother = a.mother
    gm = mother.mother if mother else None
    rel = r.inbreeding_relation(body.bull_code, a.sire_code, mother.sire_code if mother else None,
                                gm.sire_code if gm else None)
    if rel and not body.confirm_inbreeding:
        raise HTTPException(409, f"Близкородственное осеменение: {rel}. Выберите другого быка "
                                 f"или подтвердите осознанно.")
    i = m.Insemination(animal_id=a.id, inv_ref=a.inv_no, date=body.date, bull_code=body.bull_code,
                       bull_ref=body.bull_code, sexed_semen=body.sexed_semen, technician=user.name,
                       heat_detection=body.heat_detection, match_method="entry", created_by=user.name)
    audit(s, user, "осеменение", f"бык {body.bull_code}" + (f", подтверждено при родстве: {rel}" if rel else ""), a)
    s.add(i)
    s.commit()
    return {"id": i.id, "check_from": body.date + timedelta(days=r.PREG_CHECK_AFTER_DAYS[0]),
            "message": f"Осеменение внесено. УЗИ на стельность — с "
                       f"{body.date + timedelta(days=r.PREG_CHECK_AFTER_DAYS[0]):%d.%m.%Y}"}


class PregCheckIn(BaseModel):
    date: date
    result: str = Field(pattern="^(pregnant|open)$")


@app.post("/api/inseminations/{insem_id}/check")
def pregnancy_check(insem_id: int, body: PregCheckIn, user: User = Depends(require("insemination")),
                    s: Session = DB):
    i = s.get(m.Insemination, insem_id)
    if i is None:
        raise HTTPException(404, "Осеменение не найдено")
    if body.date < i.date:
        raise HTTPException(422, "УЗИ не может быть раньше осеменения")
    audit(s, user, "УЗИ", f"осеменение {i.date:%d.%m.%Y}: {'стельная' if body.result == 'pregnant' else 'яловая'}",
          s.get(m.Animal, i.animal_id))
    i.preg_check_date, i.preg_result = body.date, body.result
    s.commit()
    return {"ok": True}


class CalvingIn(BaseModel):
    date: date
    ease: str = Field("easy", pattern="^(easy|assisted|difficult)$")
    calf_sex: str = Field(pattern="^(F|M)$")
    calf_weight_kg: float | None = Field(None, ge=10, le=80)
    calf_inv: int | None = None
    calf_inzh: str | None = None
    calf_died: bool = False
    retained_placenta: bool = False


@app.post("/api/animals/{animal_id}/calvings")
def add_calving(animal_id: int, body: CalvingIn, user: User = Depends(require("calving")), s: Session = DB):
    from .etl.normalize import normalize_inzh

    a = _animal(s, animal_id)
    _active(a)
    _not_future(body.date)
    if a.sex != "F":
        raise HTTPException(422, "Отёл возможен только у коровы или нетели")
    prev = s.scalars(select(m.Calving).where(m.Calving.animal_id == a.id).order_by(m.Calving.date.desc())).first()
    if prev and (body.date - prev.date).days < 240:
        raise HTTPException(422, f"Предыдущий отёл был {prev.date:%d.%m.%Y} — слишком рано для нового")
    warnings = []
    service = s.scalars(select(m.Insemination).where(
        m.Insemination.animal_id == a.id, m.Insemination.date.between(
            body.date - timedelta(days=300), body.date - timedelta(days=250)))).first()
    if service is None:
        warnings.append("Нет осеменения за 250–300 дней до отёла — проверьте журнал осеменений")
    calf_inzh = normalize_inzh(body.calf_inzh) if body.calf_inzh else None
    if body.calf_inzh and not calf_inzh:
        raise HTTPException(422, "ИНЖ телёнка должен содержать 9 цифр (формат KZT#########)")
    if calf_inzh and s.scalar(select(m.Animal.id).where(m.Animal.inzh == calf_inzh)):
        raise HTTPException(422, f"ИНЖ {calf_inzh} уже присвоен другому животному")
    if body.calf_inv and s.scalar(select(m.InvTenure.id).where(
            m.InvTenure.inv_no == body.calf_inv, m.InvTenure.valid_to.is_(None))):
        raise HTTPException(422, f"Инв. № {body.calf_inv} сейчас занят другим животным")
    calf = None
    if body.calf_inv or calf_inzh:
        calf = m.Animal(inzh=calf_inzh, inv_no=body.calf_inv, sex=body.calf_sex, breed=a.breed,
                        birth_date=body.date, mother_id=a.id, mother_ref=str(a.inv_no),
                        sire_code=service.bull_code if service else None,
                        origin="собственного воспроизводства",
                        group_code=None if body.calf_died else "prophylactic",
                        status="died" if body.calf_died else "active",
                        exit_date=body.date if body.calf_died else None, record_source="entry")
        s.add(calf)
        s.flush()
        if body.calf_inv:
            s.add(m.InvTenure(animal_id=calf.id, inv_no=body.calf_inv, valid_from=body.date,
                              valid_to=body.date if body.calf_died else None))
    c = m.Calving(animal_id=a.id, inv_ref=a.inv_no, date=body.date,
                  lactation_no=(prev.lactation_no or 0) + 1 if prev else 1, ease=body.ease,
                  calf_sex=body.calf_sex, calf_weight_kg=body.calf_weight_kg, calf_inv=body.calf_inv,
                  calf_id=calf.id if calf else None, calf_died=body.calf_died,
                  retained_placenta=body.retained_placenta, match_method="entry", created_by=user.name)
    s.add(c)
    s.add(m.Movement(animal_id=a.id, inv_ref=a.inv_no, date=body.date, from_group=a.group_code, to_group="fresh",
                     reason="отёл", match_method="entry", created_by=user.name))
    audit(s, user, "отёл", f"лактация {c.lactation_no}, телёнок {'тёлочка' if body.calf_sex == 'F' else 'бычок'}"
          + (f" инв. {body.calf_inv}" if body.calf_inv else ""), a)
    a.group_code = "fresh"
    s.commit()
    return {"id": c.id, "calf_id": calf.id if calf else None, "lactation": c.lactation_no, "warnings": warnings}


class MovementIn(BaseModel):
    date: date
    to_group: str
    reason: str | None = None


@app.post("/api/animals/{animal_id}/movements")
def add_movement(animal_id: int, body: MovementIn, user: User = Depends(require("movement")), s: Session = DB):
    a = _animal(s, animal_id)
    _active(a)
    _not_future(body.date)
    if body.to_group not in GROUP_BY_CODE:
        raise HTTPException(422, "Неизвестная группа")
    if body.to_group == a.group_code:
        raise HTTPException(422, "Животное уже в этой группе")
    mv = m.Movement(animal_id=a.id, inv_ref=a.inv_no, date=body.date, from_group=a.group_code,
                    to_group=body.to_group, reason=body.reason, match_method="entry", created_by=user.name)
    audit(s, user, "перевод", f"{GROUP_BY_CODE[a.group_code].name if a.group_code else '—'} → "
          f"{GROUP_BY_CODE[body.to_group].name}", a)
    a.group_code = body.to_group
    s.add(mv)
    s.commit()
    return {"id": mv.id}


class VetActionIn(BaseModel):
    date: date
    action: str
    method: str | None = None
    batch: str | None = None
    result: str | None = Field(None, pattern="^(negative|positive)$")


@app.post("/api/animals/{animal_id}/vet-actions")
def add_vet_action(animal_id: int, body: VetActionIn, user: User = Depends(require("vet_action")),
                   s: Session = DB):
    a = _animal(s, animal_id)
    _active(a)
    _not_future(body.date)
    kind = "vaccination" if body.action.casefold().startswith("вакцин") else "test"
    v = m.VetAction(animal_id=a.id, inzh_ref=a.inzh, date=body.date, kind=kind, action=body.action,
                    method=body.method, batch=body.batch, result=body.result if kind == "test" else None,
                    match_method="entry", created_by=user.name)
    audit(s, user, "ветмероприятие", body.action + (f": {'ПОЛОЖИТЕЛЬНО' if body.result == 'positive' else 'отрицательно'}"
                                                    if body.result else ""), a)
    s.add(v)
    s.commit()
    return {"id": v.id}


@app.get("/api/campaign")
def campaign(action: str, s: Session = DB):
    try:
        return herd_svc.campaign_list(s, action)
    except ValueError:
        raise HTTPException(404, "Неизвестное мероприятие") from None


class CampaignItem(BaseModel):
    animal_id: int
    result: str | None = Field(None, pattern="^(negative|positive)$")


class CampaignIn(BaseModel):
    date: date
    action: str
    method: str | None = None
    batch: str | None = Field(None, max_length=20)
    items: list[CampaignItem] = Field(min_length=1, max_length=5000)


@app.post("/api/campaign")
def record_campaign(body: CampaignIn, user: User = Depends(require("vet_action")), s: Session = DB):
    """One act for a whole group: every listed animal gets the record in one transaction."""
    _not_future(body.date)
    if body.action not in r.VET_RULE_BY_ACTION:
        raise HTTPException(422, "Неизвестное мероприятие")
    kind = r.VET_RULE_BY_ACTION[body.action].kind
    ids = [i.animal_id for i in body.items]
    if len(set(ids)) != len(ids):
        raise HTTPException(422, "Животное указано дважды")
    animals = {a.id: a for a in s.scalars(select(m.Animal).where(m.Animal.id.in_(ids)))}
    bad = [i for i in ids if i not in animals or animals[i].status != "active"]
    if bad:
        raise HTTPException(422, f"Не в стаде или не найдены: {len(bad)} животных")
    already = set(s.scalars(select(m.VetAction.animal_id).where(
        m.VetAction.animal_id.in_(ids), m.VetAction.action == body.action, m.VetAction.date == body.date)))
    rows, positives = [], []
    for it in body.items:
        if it.animal_id in already:
            continue
        a = animals[it.animal_id]
        res = (it.result or "negative") if kind == "test" else None
        if res == "positive":
            positives.append(a.inv_no)
        rows.append(m.VetAction(animal_id=a.id, inzh_ref=a.inzh, date=body.date, kind=kind, action=body.action,
                                method=body.method, batch=body.batch, result=res, match_method="entry",
                                created_by=user.name))
    s.add_all(rows)
    audit(s, user, "ветмероприятие (группа)",
          f"{body.action}, {len(rows)} голов" + (f", серия {body.batch}" if body.batch else "")
          + (f"; ПОЛОЖИТЕЛЬНО: инв. {', '.join(map(str, positives))}" if positives else ""))
    s.commit()
    return {"saved": len(rows), "skipped_already_recorded": len(already), "positive": positives,
            "message": f"Внесено {len(rows)} записей" + (f", пропущено {len(already)} уже внесённых" if already else "")}


class MilkTestIn(BaseModel):
    date: date
    milk_kg: float = Field(gt=0, le=70)
    fat_pct: float | None = Field(None, ge=1, le=8)
    protein_pct: float | None = Field(None, ge=1, le=6)
    scc_k: float | None = Field(None, ge=0, le=10000)


@app.post("/api/animals/{animal_id}/milk-tests")
def add_milk_test(animal_id: int, body: MilkTestIn, user: User = Depends(require("milk_test")), s: Session = DB):
    a = _animal(s, animal_id)
    _active(a)
    _not_future(body.date)
    last = s.scalars(select(m.Calving).where(m.Calving.animal_id == a.id, m.Calving.date <= body.date)
                     .order_by(m.Calving.date.desc())).first()
    if last is None:
        raise HTTPException(422, "У животного нет отёла — контрольная дойка невозможна")
    t = m.MilkTest(animal_id=a.id, inv_ref=a.inv_no, date=body.date, milk_kg=body.milk_kg, fat_pct=body.fat_pct,
                   protein_pct=body.protein_pct, scc_k=body.scc_k, dim=(body.date - last.date).days,
                   lactation_no=last.lactation_no, match_method="entry", created_by=user.name)
    audit(s, user, "контрольная дойка", f"{body.milk_kg} кг" + (f", соматика {body.scc_k:.0f}" if body.scc_k else ""), a)
    s.add(t)
    s.commit()
    return {"id": t.id}


# --------------------------------------------------------------------------- #
# data quality & migration
# --------------------------------------------------------------------------- #

ISSUE_LABELS = {
    "ambiguous_name": "Лечение записано кличкой — выбрать животное",
    "linked_by_name": "Привязано по кличке — проверить",
    "calf_not_registered": "Телёнок не внесён в реестр",
    "group_mismatch": "Группа в реестре ≠ журнал перемещений",
    "milk_outlier": "Невозможный удой",
    "positive_test": "Положительный результат исследования",
    "duplicate_inzh": "Один ИНЖ у двух номеров",
    "duplicate_row": "Повтор строки реестра",
    "missing_inzh": "Нет ИНЖ",
    "lactation_zero": "Лактация 0 исправлена",
    "disposal_without_inzh": "Акт выбытия без ИНЖ",
    "status_conflict": "Статус в реестре ≠ акт выбытия",
    "unknown_inzh": "ИНЖ не найден",
    "unlinked": "Запись не привязана",
    "mother_conflict": "Мать по реестру ≠ журнал отёлов",
    "name_mismatch": "Кличка не совпадает с номером",
}


@app.get("/api/issues/summary")
def issues_summary(s: Session = DB):
    rows = s.execute(select(m.DataIssue.code, m.DataIssue.severity, m.DataIssue.status, func.count())
                     .group_by(m.DataIssue.code, m.DataIssue.severity, m.DataIssue.status)).all()
    out: dict[str, dict] = {}
    for code, sev, st, cnt in rows:
        d = out.setdefault(code, {"code": code, "label": ISSUE_LABELS.get(code, code), "severity": sev,
                                  "open": 0, "resolved": 0})
        d[st] = d.get(st, 0) + cnt
    return sorted(out.values(), key=lambda x: ({"error": 0, "warning": 1, "info": 2}.get(x["severity"], 3), -x["open"]))


@app.get("/api/issues")
def issues(code: str | None = None, status: str = "open", offset: int = 0, limit: int = Query(50, le=500),
           s: Session = DB):
    stmt = select(m.DataIssue)
    if code:
        stmt = stmt.where(m.DataIssue.code == code)
    if status != "all":
        stmt = stmt.where(m.DataIssue.status == status)
    total = s.scalar(select(func.count()).select_from(stmt.subquery()))
    rows = s.scalars(stmt.order_by(m.DataIssue.id).offset(offset).limit(limit)).all()
    cand_ids = {c for i in rows for c in ((i.payload or {}).get("candidates") or [])}
    cands = {a.id: a for a in s.scalars(select(m.Animal).where(m.Animal.id.in_(cand_ids)))} if cand_ids else {}
    linked = {a.id: a for a in s.scalars(select(m.Animal).where(
        m.Animal.id.in_({i.animal_id for i in rows if i.animal_id})))}
    from .services.common import group_name

    def cand(a: m.Animal) -> dict:
        return {"id": a.id, "inv_no": a.inv_no, "name": a.name, "birth_date": a.birth_date,
                "group": group_name(a.group_code), "status": r.STATUS_LABELS.get(a.status)}

    return {"total": total, "items": [{
        "id": i.id, "code": i.code, "label": ISSUE_LABELS.get(i.code, i.code), "severity": i.severity,
        "message": i.message, "sheet": i.sheet, "row": i.row, "status": i.status, "resolution": i.resolution,
        "resolved_by": i.resolved_by,
        "animal": cand(linked[i.animal_id]) if i.animal_id in linked else None,
        "candidates": [cand(cands[c]) for c in (i.payload or {}).get("candidates", []) if c in cands],
        "record_table": i.record_table, "record_id": i.record_id,
    } for i in rows]}


class ResolveIn(BaseModel):
    animal_id: int | None = None
    note: str | None = None


@app.post("/api/issues/{issue_id}/resolve")
def resolve_issue(issue_id: int, body: ResolveIn, user: User = Depends(require("issue")), s: Session = DB):
    i = s.get(m.DataIssue, issue_id)
    if i is None:
        raise HTTPException(404, "Вопрос не найден")
    if body.animal_id is not None and i.record_table == "treatment" and i.record_id:
        t = s.get(m.Treatment, i.record_id)
        if t is None or body.animal_id not in ((i.payload or {}).get("candidates") or [body.animal_id]):
            raise HTTPException(422, "Это животное не подходит к записи")
        t.animal_id = body.animal_id
        t.match_method = "manual"
        i.animal_id = body.animal_id
    audit(s, user, "проверка данных", f"{ISSUE_LABELS.get(i.code, i.code)}: "
          + ("привязано к животному" if body.animal_id else "отмечено как проверенное"),
          s.get(m.Animal, body.animal_id or i.animal_id) if (body.animal_id or i.animal_id) else None)
    i.status = "resolved"
    i.resolution = body.note or ("Привязано вручную" if body.animal_id else "Проверено")
    i.resolved_by = f"{user.name} ({user.role_label})"
    s.commit()
    return {"ok": True}


@app.get("/api/import/report")
def import_report(s: Session = DB):
    run = s.scalars(select(m.ImportRun).order_by(m.ImportRun.id.desc())).first()
    if run is None:
        raise HTTPException(404, "Данные ещё не загружались")
    return {"id": run.id, "started_at": run.started_at, **run.report}


def entered_in_app(s: Session) -> int:
    return sum(s.scalar(select(func.count()).select_from(model).where(model.created_by.is_not(None))) or 0
               for model in (m.Insemination, m.Calving, m.MilkTest, m.Treatment, m.VetAction, m.Movement))


@app.post("/api/import")
def run_import(file: UploadFile = File(...), force: bool = False, user: User = Depends(require("import")),
               s: Session = DB):
    if not (file.filename or "").lower().endswith((".xlsx", ".xlsm")):
        raise HTTPException(422, "Нужен файл Excel (.xlsx)")
    entered = entered_in_app(s)
    if entered and not force:
        raise HTTPException(409, f"В BoviID уже внесено {entered} записей. Повторный перенос из Excel заменит "
                                 f"базу и они пропадут. Перенос нужен один раз — при запуске.")
    with tempfile.NamedTemporaryFile(suffix=".xlsx", delete=False) as tmp:
        tmp.write(file.file.read())
        path = tmp.name
    try:
        report = import_workbook(s, path, file.filename)
        audit(s, user, "перенос данных", f"файл «{file.filename}»: {report['animals']['total']} животных"
              + (f", заменено {entered} записей, внесённых вручную" if entered else ""))
        s.commit()
        return report
    except SourceError as e:
        raise HTTPException(422, str(e)) from e
    finally:
        os.unlink(path)


@app.get("/api/audit")
def audit_log(animal_id: int | None = None, limit: int = Query(50, le=500), s: Session = DB):
    stmt = select(m.AuditEvent).order_by(m.AuditEvent.id.desc()).limit(limit)
    if animal_id is not None:
        stmt = stmt.where(m.AuditEvent.animal_id == animal_id)
    return [{"at": e.at, "user": e.user_name, "role": e.role, "action": e.action, "animal_id": e.animal_id,
             "animal": e.animal_label, "summary": e.summary} for e in s.scalars(stmt)]


@app.get("/api/me")
def me(user: User = Depends(current_user)):
    return {"key": user.key, "name": user.name, "role": user.role, "role_label": user.role_label,
            "can": sorted(ROLE_PERMISSIONS[user.role])}


# --------------------------------------------------------------------------- #
# frontend (built SPA) — served by the same process in production
# --------------------------------------------------------------------------- #

STATIC = Path(os.environ.get("BOVIID_STATIC", Path(__file__).resolve().parents[2] / "frontend" / "dist"))
if STATIC.exists():
    app.mount("/assets", StaticFiles(directory=STATIC / "assets"), name="assets")

    @app.get("/{path:path}", include_in_schema=False)
    def spa(path: str):
        target = STATIC / path
        if path and target.is_file():
            return FileResponse(target)
        return FileResponse(STATIC / "index.html")


__all__ = ["app", "bull_names"]
