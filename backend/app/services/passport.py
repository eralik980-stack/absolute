"""The passport of one animal: everything the farm knows about it, from birth to today."""

from __future__ import annotations

from collections import defaultdict
from datetime import date, timedelta

from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import models as m
from ..domain import regulations as reg
from ..domain import rules as r
from ..etl.normalize import GROUP_BY_CODE
from .common import as_of, bull_names, group_name

SHEET_LABEL = {
    "Реестр": "Реестр (зоотехник)", "Осеменения": "Журнал осеменений", "Отёлы": "Журнал отёлов",
    "Контрольные дойки": "Контрольные дойки", "Ветжурнал": "Ветжурнал", "Ветмероприятия": "Ветмероприятия (акты)",
    "Перемещения": "Журнал перемещений", "Выбытие": "Акты выбытия",
}


def _src(rec) -> dict | None:
    if getattr(rec, "source_sheet", None):
        return {"sheet": SHEET_LABEL.get(rec.source_sheet, rec.source_sheet), "row": rec.source_row,
                "method": rec.match_method}
    if getattr(rec, "created_by", None):
        return {"sheet": "Внесено в BoviID", "row": None, "method": "entry", "by": rec.created_by}
    return None


def brief(a: m.Animal | None, bulls: dict[str, str] | None = None) -> dict | None:
    if a is None:
        return None
    return {
        "id": a.id, "inv_no": a.inv_no, "inzh": a.inzh, "name": a.name, "sex": a.sex, "breed": a.breed,
        "birth_date": a.birth_date, "status": a.status, "status_label": r.STATUS_LABELS.get(a.status, a.status),
        "group": group_name(a.group_code), "sire": (bulls or {}).get(a.sire_code) if a.sire_code else None,
    }


def build_passport(s: Session, animal_id: int) -> dict | None:
    a = s.get(m.Animal, animal_id)
    if a is None:
        return None
    today = as_of(s)
    bulls = bull_names(s)

    def q(model, order=True):
        stmt = select(model).where(model.animal_id == animal_id)
        if order:
            stmt = stmt.order_by(model.date)
        return s.scalars(stmt).all()

    insems, calvings, milk = q(m.Insemination), q(m.Calving), q(m.MilkTest)
    treats, vet, moves, disp = q(m.Treatment), q(m.VetAction), q(m.Movement), q(m.Disposal)
    tenures = s.scalars(select(m.InvTenure).where(m.InvTenure.animal_id == animal_id)).all()
    issues = s.scalars(select(m.DataIssue).where(m.DataIssue.animal_id == animal_id)).all()
    calf_rows = s.scalars(select(m.Animal).where(m.Animal.mother_id == animal_id).order_by(m.Animal.birth_date)).all()

    # ---------------------------------------------------------- pedigree
    mother = a.mother
    grandmother = mother.mother if mother else None
    pedigree = {
        "mother": brief(mother, bulls),
        "sire": {"code": a.sire_code, "name": bulls.get(a.sire_code)} if a.sire_code else None,
        "sire_ref": a.sire_ref,
        "maternal_grandmother": brief(grandmother, bulls),
        "maternal_grandsire": ({"code": mother.sire_code, "name": bulls.get(mother.sire_code)}
                               if mother and mother.sire_code else None),
    }
    mgs = mother.sire_code if mother else None
    dmgs = grandmother.sire_code if grandmother else None

    # ------------------------------------------------------- reproduction
    last_calving = calvings[-1] if calvings else None
    since = last_calving.date if last_calving else date.min
    after = [i for i in insems if i.date > since]
    preg = next((i for i in reversed(after) if i.preg_result == "pregnant"), None)
    repro: dict = {"state": None, "label": None}
    if a.sex == "F" and a.status == "active":
        if preg:
            due = preg.date + timedelta(days=r.GESTATION_DAYS)
            repro = {"state": "pregnant", "label": "стельная", "since": preg.date, "bull": bulls.get(preg.bull_code),
                     "expected_calving": due, "dry_off": due - timedelta(days=r.DRY_OFF_BEFORE_CALVING),
                     "days_pregnant": (today - preg.date).days}
        elif after and after[-1].preg_result is None:
            last = after[-1]
            repro = {"state": "awaiting_check", "label": "осеменена, ждёт УЗИ", "since": last.date,
                     "check_from": last.date + timedelta(days=r.PREG_CHECK_AFTER_DAYS[0]),
                     "bull": bulls.get(last.bull_code)}
        elif last_calving or after:
            repro = {"state": "open", "label": "яловая", "services_since_calving": len(after),
                     "days_open": (today - since).days if last_calving else None}
        else:
            repro = {"state": "heifer", "label": "не осеменялась"}
    insem_list = []
    for i in insems:
        rel = r.inbreeding_relation(i.bull_code, a.sire_code, mgs, dmgs)
        insem_list.append({"id": i.id, "date": i.date, "bull": bulls.get(i.bull_code) or i.bull_ref,
                           "bull_code": i.bull_code, "sexed": i.sexed_semen, "technician": i.technician,
                           "heat": i.heat_detection, "check_date": i.preg_check_date, "result": i.preg_result,
                           "inbreeding": rel, "source": _src(i)})
    repro["inseminations"] = insem_list
    repro["calvings"] = [{
        "id": c.id, "date": c.date, "lactation": c.lactation_no, "ease": c.ease, "calf_sex": c.calf_sex,
        "calf_weight": c.calf_weight_kg, "calf_inv": c.calf_inv, "calf_id": c.calf_id, "twins": c.twins,
        "calf_died": c.calf_died, "retained_placenta": c.retained_placenta, "source": _src(c),
    } for c in calvings]

    # --------------------------------------------------------- lactations
    lact: dict[int, list] = defaultdict(list)
    for t in milk:
        lact[t.lactation_no or 0].append(t)
    lactations = []
    for no in sorted(lact):
        tests = lact[no]
        good = [t.milk_kg for t in tests if not t.suspicious and t.milk_kg]
        cal = next((c for c in calvings if c.lactation_no == no), None)
        lactations.append({
            "no": no, "calving_date": cal.date if cal else None, "tests": len(tests),
            "avg_milk": round(sum(good) / len(good), 1) if good else None,
            "peak_milk": max(good) if good else None,
            "high_scc": sum(1 for t in tests if (t.scc_k or 0) >= r.SCC_ALERT_K),
        })
    milk_series = [{"date": t.date, "milk": t.milk_kg, "fat": t.fat_pct, "protein": t.protein_pct,
                    "scc": t.scc_k, "dim": t.dim, "lactation": t.lactation_no, "suspicious": t.suspicious,
                    "source": _src(t)} for t in milk]

    # ------------------------------------------------------------- health
    schedule = []
    last_by_action: dict[str, m.VetAction] = {}
    for v in vet:
        last_by_action[v.action] = v
    if a.status == "active":
        for rule in r.VET_SCHEDULE:
            last = last_by_action.get(rule.action)
            due, state = r.vet_status(rule, last.date if last else None, a.birth_date, today)
            schedule.append({"action": rule.short, "kind": rule.kind, "last_date": last.date if last else None,
                             "last_result": last.result if last else None, "next_due": due,
                             "campaign": r.campaign_label(rule, due) if due else None, "state": state})
    treatments = [{
        "id": t.id, "date": t.date, "diagnosis": t.diagnosis, "detail": t.diagnosis_detail,
        "category": t.diagnosis_category, "drug": t.drug, "dose": t.dose, "route": t.route,
        "course_days": t.course_days, "withdrawal_days": t.milk_withdrawal_days,
        "milk_release": t.milk_release_date, "vet": t.vet, "source": _src(t),
    } for t in treats]
    vet_actions = [{"id": v.id, "date": v.date, "kind": v.kind, "action": v.action, "method": v.method,
                    "batch": v.batch, "result": v.result, "source": _src(v)} for v in vet]

    # -------------------------------------------------------------- flags
    flags = []
    active_wd = [t for t in treats if t.milk_release_date and t.milk_release_date > today]
    if active_wd and a.status == "active":
        until = max(t.milk_release_date for t in active_wd)
        flags.append({"level": "critical", "code": "milk_withdrawal",
                      "text": f"Молоко НЕ сдавать в общий танк до {until:%d.%m.%Y} "
                              f"({active_wd[-1].drug}, ожидание {active_wd[-1].milk_withdrawal_days} дн.)"})
    leuk_tests = [(v.date, v.result) for v in vet if v.action == reg.LEUKOSIS_ACTION]
    leuk = reg.leukosis_status(leuk_tests)
    lf = leuk.flag(today) if a.status == "active" or leuk.state == "open" else None
    if lf:
        flags.append(lf)
    if a.status == "active" and not a.inzh and a.birth_date:
        deadline = reg.calf_id_deadline(a.birth_date)
        flags.append({"level": "critical" if deadline < today else "warning", "code": "no_inzh",
                      "text": f"Нет ИНЖ (бирки): животное не учтено в ИСЖ, ветмероприятия по нему не отражаются. "
                              f"Срок идентификации — до {deadline:%d.%m.%Y} ({reg.CALF_ID.ref}).",
                      "refs": [reg.CALF_ID.ref]})
    overdue = [x for x in schedule if x["state"] == "overdue"]
    if overdue:
        flags.append({"level": "warning", "code": "vet_overdue",
                      "text": "Просрочено: " + ", ".join(x["action"] for x in overdue)})
    inbred = [i for i in insem_list if i["inbreeding"]]
    if inbred:
        flags.append({"level": "warning", "code": "inbreeding",
                      "text": f"Близкородственное осеменение {inbred[-1]['date']:%d.%m.%Y}: {inbred[-1]['inbreeding']}"})
    open_issues = [i for i in issues if i.status == "open" and i.severity != "info"]
    if open_issues:
        flags.append({"level": "info", "code": "data_issues",
                      "text": f"В данных есть вопросы для проверки: {len(open_issues)}"})

    # -------------------------------------------------------- completeness
    checks = completeness_checks(a, mother, insems, calvings, milk, vet, schedule, today)
    done = sum(1 for c in checks if c["ok"])

    # ----------------------------------------------------------- timeline
    tl = []

    def add(d, kind, title, detail=None, rec=None):
        if d:
            tl.append({"date": d, "kind": kind, "title": title, "detail": detail, "source": _src(rec) if rec else None})

    if a.birth_date:
        add(a.birth_date, "birth", "Рождение", f"мать инв. {mother.inv_no}" if mother else a.origin)
    if a.arrival_date:
        add(a.arrival_date, "arrival", "Поступление на комплекс", a.origin)
    for i in insem_list:
        res = {"pregnant": "стельная", "open": "яловая"}.get(i["result"] or "", "результат УЗИ не внесён")
        add(i["date"], "insemination", f"Осеменение — {i['bull'] or 'бык не указан'}",
            f"УЗИ: {res}" + (f" · ⚠ {i['inbreeding']}" if i["inbreeding"] else ""),
            next(x for x in insems if x.id == i["id"]))
    for c in calvings:
        sex = {"F": "тёлочка", "M": "бычок"}.get(c.calf_sex or "", "")
        add(c.date, "calving", f"Отёл, лактация {c.lactation_no}",
            ", ".join(x for x in [sex, f"{c.calf_weight_kg:.0f} кг" if c.calf_weight_kg else "",
                                   "двойня" if c.twins else "", "телёнок не выжил" if c.calf_died else "",
                                   "задержание последа" if c.retained_placenta else ""] if x), c)
    for t in treats:
        add(t.date, "treatment", f"Лечение: {t.diagnosis}",
            f"{t.drug or ''} {t.dose or ''}, {t.course_days or '?'} дн. · {t.vet or ''}".strip(), t)
    for v in vet:
        res = {"negative": " — отрицательно", "positive": " — ПОЛОЖИТЕЛЬНО"}.get(v.result or "", "")
        add(v.date, "vet", f"{v.action}{res}", f"{v.method or ''} · серия {v.batch or '—'}", v)
    for mv in moves:
        add(mv.date, "movement", f"Перевод: {group_name(mv.from_group) or '—'} → {group_name(mv.to_group) or '—'}",
            mv.reason, mv)
    for d in disp:
        add(d.date, "disposal", "Выбытие", f"{d.reason or d.kind} · акт № {d.act_no}", d)
    tl.sort(key=lambda e: (e["date"], e["kind"]), reverse=True)

    group = GROUP_BY_CODE.get(a.group_code) if a.group_code else None
    return {
        "as_of": today,
        "animal": {
            **brief(a, bulls),
            "inzh_raw": a.inzh_raw, "age": r.age_label(a.birth_date, a.exit_date or today),
            "origin": a.origin, "origin_country_id": a.origin_country_id, "arrival_date": a.arrival_date,
            "group_code": a.group_code, "group_category": group.category if group else None,
            "exit_date": a.exit_date, "note": a.note, "record_source": a.record_source,
            "register_row": a.source_row,
        },
        "inv_history": [{"inv_no": t.inv_no, "from": t.valid_from, "to": t.valid_to} for t in tenures],
        "pedigree": pedigree,
        "offspring": [brief(c, bulls) for c in calf_rows],
        "reproduction": repro,
        "lactations": lactations,
        "milk": milk_series,
        "health": {"treatments": treatments, "vet_actions": vet_actions, "schedule": schedule},
        "movements": [{"date": mv.date, "from": group_name(mv.from_group), "to": group_name(mv.to_group),
                       "reason": mv.reason, "source": _src(mv)} for mv in moves],
        "disposal": [{"date": d.date, "kind": d.kind, "reason": d.reason, "weight": d.live_weight_kg,
                      "act_no": d.act_no, "source": _src(d)} for d in disp],
        "flags": flags,
        "sale_check": reg.sale_readiness(leuk_tests, today) if a.status == "active" else None,
        "completeness": {"score": round(100 * done / len(checks)) if checks else 100, "checks": checks},
        "timeline": tl,
        "issues": [{"id": i.id, "code": i.code, "severity": i.severity, "message": i.message, "status": i.status,
                    "sheet": i.sheet, "row": i.row} for i in issues],
    }


def completeness_checks(a, mother, insems, calvings, milk, vet, schedule, today) -> list[dict]:
    own = (a.origin or "").startswith("собствен")
    checks = [
        {"key": "inzh", "label": "ИНЖ (ушная бирка)", "ok": bool(a.inzh)},
        {"key": "birth", "label": "Дата рождения", "ok": a.birth_date is not None},
    ]
    if own:
        checks += [
            {"key": "mother", "label": "Мать", "ok": mother is not None},
            {"key": "sire", "label": "Отец (бык)", "ok": a.sire_code is not None},
        ]
    elif a.origin:
        checks.append({"key": "import_doc", "label": "Номер страны происхождения",
                       "ok": bool(a.origin_country_id) or "Казахстан" in (a.origin or "")})
    if a.status == "active":
        checks.append({"key": "group", "label": "Текущая группа", "ok": a.group_code is not None})
        checks.append({"key": "vet_plan", "label": "Плановые ветмероприятия в срок",
                       "ok": not any(x["state"] == "overdue" for x in schedule)})
    for c in calvings:
        has_service = any(timedelta(days=250) <= c.date - i.date <= timedelta(days=300) for i in insems)
        bought_in_calf = a.arrival_date is not None and (c.date - a.arrival_date).days < 280
        if c.date - timedelta(days=300) >= date(2022, 3, 1) and not bought_in_calf:  # journal starts in 2022
            checks.append({"key": f"service_{c.id}", "label": f"Осеменение перед отёлом {c.date:%d.%m.%Y}",
                           "ok": has_service})
    for c in calvings:
        nxt = next((x.date for x in calvings if x.date > c.date), None)
        window_end = min(nxt or today, today)
        if (window_end - c.date).days > 60 and c.date < today - timedelta(days=60):
            has_test = any(c.date <= t.date <= window_end for t in milk)
            checks.append({"key": f"milk_{c.id}", "label": f"Контрольные дойки в лактации {c.lactation_no}",
                           "ok": has_test})
    return checks
