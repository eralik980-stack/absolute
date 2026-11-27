"""Migration of the farm's nine legacy sheets into the passport database.

The order matters:

1. bulls and groups (reference data);
2. animals from the register, then animals that only exist in the disposal
   acts (sold bull calves were never entered in the register);
3. inventory-number tenures: who held which collar number when;
4. every history sheet, linking each row to an animal by ИНЖ, or by
   inventory number *at the date of the event*, or by name in context;
5. derived values (lactation of each milk test, mother from calving
   records, current group) and cross-checks.

Anything that cannot be decided automatically becomes a ``DataIssue``
instead of being guessed or dropped.
"""

from __future__ import annotations

import re
import time
from collections import Counter, defaultdict
from dataclasses import dataclass, field
from datetime import date, timedelta
from pathlib import Path
from typing import BinaryIO

from sqlalchemy import insert
from sqlalchemy.orm import Session

from .. import models as m
from . import normalize as n
from .source import Row, read_workbook

def verdicts_key(reg_ok: bool, jour_ok: bool) -> bool:
    """True when a person has to decide (neither source fits)."""
    return not reg_ok and not jour_ok


def _fmt(d: date | None) -> str:
    return d.strftime("%d.%m.%Y") if d else "дата не указана"


ISO_DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}")
MILK_MAX_KG = 70.0  # anything above is a data-entry error, not a cow
NAME_CONTEXT_DAYS = 45


@dataclass
class SheetStats:
    rows: int = 0
    linked: int = 0
    unlinked: int = 0
    by_method: Counter = field(default_factory=Counter)

    def as_dict(self) -> dict:
        return {"rows": self.rows, "linked": self.linked, "unlinked": self.unlinked,
                "by_method": dict(self.by_method)}


@dataclass
class Tenure:
    animal_id: int
    valid_from: date | None
    valid_to: date | None


class Importer:
    def __init__(self, sheets: dict[str, list[Row]]):
        self.sheets = sheets
        self.animals: dict[int, dict] = {}
        self.by_inzh: dict[str, int] = {}
        self.tenures: dict[int, list[Tenure]] = defaultdict(list)
        self.by_name: dict[str, list[int]] = defaultdict(list)
        self.issues: list[dict] = []
        self.stats: dict[str, SheetStats] = defaultdict(SheetStats)
        self.fixes: Counter = Counter()  # silently corrected formats, for the report
        self.records: dict[str, list[dict]] = defaultdict(list)
        self._next_id = 1
        self.bulls = n.BullMatcher([])
        self.activity: dict[int, list[date]] = defaultdict(list)
        self.evidence: dict[int, list[tuple[date, str]]] = defaultdict(list)
        self._deferred_disposals: list[Row] = []
        self._by_animal: dict[str, dict[int, list[dict]]] = {}
        self.group_verdicts: dict[str, int] = {}

    # ------------------------------------------------------------------ utils
    def issue(self, sheet: str, row: int | None, code: str, severity: str, message: str,
              animal_id: int | None = None, payload: dict | None = None, record: tuple[str, int] | None = None):
        self.issues.append({
            "sheet": sheet, "row": row, "code": code, "severity": severity, "message": message,
            "animal_id": animal_id, "payload": payload,
            "record_table": record[0] if record else None,
            "record_id": record[1] if record else None,
            "status": "open",
        })

    def _new_animal(self, **fields) -> int:
        aid = self._next_id
        self._next_id += 1
        fields["id"] = aid
        self.animals[aid] = fields
        if fields.get("inzh"):
            self.by_inzh[fields["inzh"]] = aid
        key = n.name_key(fields.get("name"))
        if key:
            self.by_name[key].append(aid)
        return aid

    def _date(self, value: object, sheet: str) -> date | None:
        # ISO text (milking-system export) is a clean format; day-first text is a hand-typed date
        if isinstance(value, str) and not n.is_blank(value) and not ISO_DATE_RE.match(value.strip()):
            self.fixes[f"{sheet}: дата записана текстом"] += 1
        return n.parse_date(value)

    def _inzh(self, value: object, sheet: str) -> str | None:
        inzh = n.normalize_inzh(value)
        if inzh and str(value).strip() != inzh:
            self.fixes[f"{sheet}: ИНЖ в нестандартном формате"] += 1
        return inzh

    def resolve_inv(self, inv: int | None, on: date | None) -> int | None:
        """Animal that wore collar number ``inv`` on day ``on``."""
        if inv is None:
            return None
        cands = self.tenures.get(inv, [])
        if not cands:
            return None
        if on is None:
            return cands[0].animal_id if len(cands) == 1 else None
        hits = [t for t in cands
                if (t.valid_from is None or t.valid_from <= on) and (t.valid_to is None or on <= t.valid_to)]
        if len(hits) == 1:
            return hits[0].animal_id
        if len(hits) > 1:  # overlapping tenures: the most recent holder
            return max(hits, key=lambda t: t.valid_from or date.min).animal_id
        # a few days of slack around birth / exit (journals are filled in late)
        near = [t for t in cands
                if (t.valid_from is None or t.valid_from - timedelta(days=3) <= on)
                and (t.valid_to is None or on <= t.valid_to + timedelta(days=3))]
        return near[0].animal_id if len(near) == 1 else None

    def _alive(self, aid: int, on: date) -> bool:
        a = self.animals[aid]
        born = a.get("birth_date") or a.get("arrival_date")
        if born and on < born:
            return False
        if a.get("exit_date") and on > a["exit_date"]:
            return False
        return True

    def _link(self, sheet: str, aid: int | None, method: str) -> str | None:
        st = self.stats[sheet]
        st.rows += 1
        if aid is None:
            st.unlinked += 1
            return None
        st.linked += 1
        st.by_method[method] += 1
        return method

    # ------------------------------------------------------------- reference
    def load_reference(self):
        for g in n.GROUPS:
            self.records["herd_group"].append(
                {"code": g.code, "name": g.name, "category": g.category, "sort_order": g.order})
        bulls = []
        for r in self.sheets["Быки"]:
            code = str(r["code"]).strip()
            bulls.append({"code": code, "name": str(r["name"]).strip(),
                          "breed": None if n.is_blank(r["breed"]) else str(r["breed"]),
                          "supplier": None if n.is_blank(r["supplier"]) else str(r["supplier"]),
                          "country": None if n.is_blank(r["country"]) else str(r["country"])})
        self.records["bull"] = bulls
        self.bulls = n.BullMatcher([(b["code"], b["name"]) for b in bulls])

    # --------------------------------------------------------------- animals
    def load_register(self):
        sheet = "Реестр"
        rows = self.sheets[sheet]
        by_inzh: dict[str, list[Row]] = defaultdict(list)
        for r in rows:
            inzh = self._inzh(r["inzh"], sheet)
            if inzh:
                by_inzh[inzh].append(r)

        skip: set[int] = set()
        for inzh, group in by_inzh.items():
            if len(group) < 2:
                continue
            # canonical row: the one without a "проверить"/"перебиркована" remark
            group.sort(key=lambda r: (not n.is_blank(r["note"]), r.row))
            keep, others = group[0], group[1:]
            for o in others:
                skip.add(o.row)
                same_inv = n.normalize_inv(o["inv"]) == n.normalize_inv(keep["inv"])
                remark = "" if n.is_blank(o["note"]) else f" (пометка «{o['note']}»)"
                if same_inv:
                    self.issue(sheet, o.row, "duplicate_row", "info",
                               f"Строка {o.row} повторяет строку {keep.row}{remark}; записи объединены.",
                               payload={"inzh": inzh, "rows": [keep.row, o.row]})
                else:
                    self.issue(sheet, o.row, "duplicate_inzh", "warning",
                               f"ИНЖ {inzh} записан у двух инв. номеров: {n.normalize_inv(keep['inv'])} "
                               f"(строка {keep.row}) и {n.normalize_inv(o['inv'])} (строка {o.row}){remark}. "
                               f"Оставлена запись без пометки, вторую нужно проверить по бирке.",
                               payload={"inzh": inzh, "rows": [keep.row, o.row],
                                        "inv": [n.normalize_inv(keep["inv"]), n.normalize_inv(o["inv"])]})

        for r in rows:
            if r.row in skip:
                continue
            inzh = self._inzh(r["inzh"], sheet)
            breed_raw = r["breed"]
            breed = n.normalize_breed(breed_raw)
            if breed and not n.is_blank(breed_raw) and breed != str(breed_raw).strip():
                self.fixes["Реестр: порода записана по-разному"] += 1
            group_code = n.normalize_group(r["group"])
            if group_code and str(r["group"]).strip() != n.GROUP_BY_CODE[group_code].name:
                self.fixes["Реестр: группа записана по-разному"] += 1
            sire_code = self.bulls.match(r["sire"])
            status = n.normalize_status(r["status"]) or n.STATUS_ACTIVE
            aid = self._new_animal(
                inzh=inzh,
                inzh_raw=None if n.is_blank(r["inzh"]) else str(r["inzh"]).strip(),
                inv_no=n.normalize_inv(r["inv"]),
                name=None if n.is_blank(r["name"]) else str(r["name"]).strip(),
                sex=n.normalize_sex(r["sex"]),
                breed=breed,
                birth_date=self._date(r["birth"], sheet),
                mother_ref=None if n.is_blank(r["mother"]) else str(n.normalize_inv(r["mother"]) or r["mother"]),
                sire_code=sire_code,
                sire_ref=None if n.is_blank(r["sire"]) else str(r["sire"]).strip(),
                origin=None if n.is_blank(r["origin"]) else str(r["origin"]).strip(),
                origin_country_id=None if n.is_blank(r["country_id"]) else str(r["country_id"]).strip(),
                arrival_date=self._date(r["arrival"], sheet),
                group_code=group_code if status == n.STATUS_ACTIVE else None,
                status=status,
                exit_date=None,
                note=None if n.is_blank(r["note"]) else str(r["note"]),
                record_source="register",
                source_row=r.row,
                _mother_raw=r["mother"],
            )
            if not inzh:
                self.issue(sheet, r.row, "missing_inzh", "warning",
                           f"У животного инв. {n.normalize_inv(r['inv'])} не указан ИНЖ (номер ушной бирки).",
                           animal_id=aid)
            if not n.is_blank(r["sire"]) and not sire_code:
                self.issue(sheet, r.row, "unknown_bull", "warning",
                           f"Отец «{r['sire']}» не найден в справочнике быков.", animal_id=aid)
            if not n.is_blank(r["group"]) and not group_code:
                self.issue(sheet, r.row, "unknown_group", "warning", f"Неизвестная группа «{r['group']}».",
                           animal_id=aid)

    def load_disposals(self):
        """Disposal acts are the legal record of an exit: they set status and exit date,
        and create the animals (mostly bull calves) that never made it into the register."""
        sheet = "Выбытие"
        for r in self.sheets[sheet]:
            inzh = self._inzh(r["inzh"], sheet)
            self._date(r["date"], sheet)  # counts hand-typed dates for the report
            inv = n.normalize_inv(r["inv"])
            aid = self.by_inzh.get(inzh) if inzh else None
            method = "inzh"
            if aid is None and inzh:
                aid = self._new_animal(
                    inzh=inzh, inzh_raw=str(r["inzh"]).strip(), inv_no=inv, name=None, sex=None, breed=None,
                    birth_date=None, mother_ref=None, sire_code=None, sire_ref=None, origin=None,
                    origin_country_id=None, arrival_date=None, group_code=None,
                    status=n.STATUS_LEFT, exit_date=None, note=None, record_source="disposal",
                    source_row=r.row, _mother_raw=None)
                self.fixes["Выбытие: животное отсутствовало в реестре — восстановлено"] += 1
                method = "inzh_new"
            if aid is None:  # no ИНЖ on the act: link by collar number once calves are known
                self._deferred_disposals.append(r)
                continue
            self._apply_disposal(r, aid, method)

    def link_deferred_disposals(self):
        sheet = "Выбытие"
        for r in self._deferred_disposals:
            d = n.parse_date(r["date"])
            inv = n.normalize_inv(r["inv"])
            aid = self.resolve_inv(inv, d)
            if aid is None:
                self.issue(sheet, r.row, "disposal_unlinked", "error",
                           f"Акт выбытия {r['act']} без ИНЖ: инв. {inv} на {_fmt(d)} не найден.",
                           payload={"inv": inv})
                self._link(sheet, None, "")
                continue
            self.issue(sheet, r.row, "disposal_without_inzh", "info",
                       f"Акт выбытия {r['act']} оформлен без ИНЖ; связан по инв. {inv} на дату акта.",
                       animal_id=aid)
            self._apply_disposal(r, aid, "inv_date")
            for t in self.tenures.get(inv, []):
                if t.animal_id == aid:
                    t.valid_to = d

    def _apply_disposal(self, r: Row, aid: int, method: str):
        sheet = "Выбытие"
        d = n.parse_date(r["date"])
        kind = n.normalize_disposal_kind(r["kind"])
        inv = n.normalize_inv(r["inv"])
        a = self.animals[aid]
        if kind is None:
            self.issue(sheet, r.row, "unknown_disposal_kind", "warning",
                       f"Неизвестный вид выбытия «{r['kind']}».", animal_id=aid)
        new_status = kind[1] if kind else n.STATUS_LEFT
        if a["record_source"] == "register" and a["status"] == n.STATUS_ACTIVE:
            self.issue(sheet, r.row, "status_conflict", "warning",
                       f"В реестре животное инв. {a['inv_no']} числится «в стаде», но есть акт выбытия "
                       f"№ {r['act']} от {_fmt(d)}. Статус взят из акта.", animal_id=aid)
            a["group_code"] = None
        a["status"] = new_status
        a["exit_date"] = d
        if a.get("inv_no") is None:
            a["inv_no"] = inv
        self.records["disposal"].append({
            "animal_id": aid, "date": d, "kind": kind[0] if kind else "other",
            "reason": None if n.is_blank(r["reason"]) else str(r["reason"]),
            "live_weight_kg": n.parse_float(r["weight"]),
            "act_no": None if n.is_blank(r["act"]) else str(r["act"]),
            "source_sheet": sheet, "source_row": r.row, "match_method": self._link(sheet, aid, method),
        })

    def build_tenures(self):
        for aid, a in self.animals.items():
            if a.get("inv_no") is None:
                continue
            start = a.get("arrival_date") or a.get("birth_date")
            self.tenures[a["inv_no"]].append(Tenure(aid, start, a.get("exit_date")))
        for tens in self.tenures.values():
            tens.sort(key=lambda t: t.valid_from or date.min)

    def complete_from_calvings(self):
        """Animals restored from disposal acts get birth date, sex and mother from the calving journal."""
        orphans = {a["inv_no"]: aid for aid, a in self.animals.items()
                   if a["record_source"] == "disposal" and a.get("inv_no") is not None}
        if not orphans:
            return
        by_calf_inv: dict[int, list[Row]] = defaultdict(list)
        for r in self.sheets["Отёлы"]:
            ci = n.normalize_inv(r["calf_inv"])
            if ci is not None:
                by_calf_inv[ci].append(r)
        for aid, a in self.animals.items():
            if a["record_source"] != "disposal" or a.get("inv_no") is None:
                continue
            exit_d = a.get("exit_date")
            births = [(n.parse_date(r["date"]), r) for r in by_calf_inv.get(a["inv_no"], [])]
            births = [(d, r) for d, r in births if d and (exit_d is None or d <= exit_d)]
            if not births:
                self.issue("Выбытие", a["source_row"], "orphan_animal", "warning",
                           f"Животное ИНЖ {a['inzh']} есть только в акте выбытия: нет ни в реестре, "
                           f"ни в журнале отёлов.", animal_id=aid)
                continue
            d, r = max(births, key=lambda x: x[0])
            a["birth_date"] = d
            a["sex"] = n.normalize_sex(r["calf_sex"])
            a["origin"] = "собственного воспроизводства"
            a["_mother_raw"] = r["inv"]
            a["_mother_from_calving"] = True

    # ------------------------------------------------------------- pedigree
    def link_mothers(self):
        for aid, a in self.animals.items():
            raw = a.pop("_mother_raw", None)
            from_calving = a.pop("_mother_from_calving", False)
            if n.is_blank(raw):
                continue
            mid = None
            if isinstance(raw, str) and n.normalize_inzh(raw) and not raw.strip().isdigit():
                mid = self.by_inzh.get(n.normalize_inzh(raw))
            else:
                mid = self.resolve_inv(n.normalize_inv(raw), a.get("birth_date"))
            if mid is None or mid == aid:
                if not from_calving:
                    self.issue("Реестр", a.get("source_row"), "mother_unlinked", "info",
                               f"Мать «{raw}» не найдена среди животных комплекса на дату рождения.",
                               animal_id=aid)
                continue
            a["mother_id"] = mid

    # ------------------------------------------------------- history sheets
    def _restore_calf(self, r: Row, d: date, calf_inv: int, mother_id: int | None, died: bool) -> int:
        """A calf numbered in the calving journal but missing from the register."""
        mother = self.animals.get(mother_id) if mother_id else None
        aid = self._new_animal(
            inzh=None, inzh_raw=None, inv_no=calf_inv, name=None, sex=n.normalize_sex(r["calf_sex"]),
            breed=mother.get("breed") if mother else None, birth_date=d, mother_id=mother_id,
            mother_ref=None if mother is None else str(mother.get("inv_no")), sire_code=None, sire_ref=None,
            origin="собственного воспроизводства", origin_country_id=None, arrival_date=None,
            group_code=None, status=n.STATUS_DIED if died else n.STATUS_ACTIVE,
            exit_date=d if died else None, note=None, record_source="calving", source_row=r.row)
        self.tenures[calf_inv].append(Tenure(aid, d, d if died else None))
        self.tenures[calf_inv].sort(key=lambda t: t.valid_from or date.min)
        self.fixes["Отёлы: телёнок отсутствовал в реестре — восстановлен"] += 1
        if not died:
            self.issue("Отёлы", r.row, "calf_not_registered", "warning",
                       f"Телёнок инв. {calf_inv} (родился {_fmt(d)}) есть в журнале отёлов, но не внесён "
                       f"в реестр и не имеет ИНЖ. Нужно пробирковать и внести.", animal_id=aid)
        return aid

    def load_inseminations(self):
        sheet = "Осеменения"
        for r in self.sheets[sheet]:
            d = self._date(r["date"], sheet)
            inv = n.normalize_inv(r["inv"])
            aid = self.resolve_inv(inv, d)
            bull = self.bulls.match(r["bull"])
            if bull and str(r["bull"]).strip() != bull:
                self.fixes["Осеменения: бык записан по-разному"] += 1
            if not bull:
                self.issue(sheet, r.row, "unknown_bull", "warning", f"Бык «{r['bull']}» не найден в справочнике.",
                           animal_id=aid)
            rec = {
                "animal_id": aid, "inv_ref": inv, "date": d, "bull_code": bull,
                "bull_ref": None if n.is_blank(r["bull"]) else str(r["bull"]),
                "sexed_semen": n.normalize_yes(r["sexed"]),
                "technician": None if n.is_blank(r["technician"]) else str(r["technician"]),
                "heat_detection": None if n.is_blank(r["heat"]) else str(r["heat"]),
                "preg_check_date": self._date(r["us_date"], sheet),
                "preg_result": n.normalize_pregnancy(r["us_result"]),
                "source_sheet": sheet, "source_row": r.row,
                "match_method": self._link(sheet, aid, "inv_date"),
            }
            self.records["insemination"].append(rec)
            if aid is None:
                self.issue(sheet, r.row, "unlinked", "error",
                           f"Осеменение {_fmt(d)}: инв. {inv} на эту дату не принадлежал ни одному животному.")
            else:
                self.activity[aid].append(d)

    def load_calvings(self):
        sheet = "Отёлы"
        for r in self.sheets[sheet]:
            d = self._date(r["date"], sheet)
            inv = n.normalize_inv(r["inv"])
            aid = self.resolve_inv(inv, d)
            calf_inv = n.normalize_inv(r["calf_inv"])
            calf_id = self.resolve_inv(calf_inv, d) if calf_inv is not None else None
            flags = n.parse_calving_note(r["note"])
            if calf_id is None and calf_inv is not None and d is not None:
                calf_id = self._restore_calf(r, d, calf_inv, aid, flags["calf_died"])
            sex_raw = r["calf_sex"]
            if not n.is_blank(sex_raw) and len(str(sex_raw).strip()) == 1:
                self.fixes["Отёлы: пол телёнка сокращён (т/б)"] += 1
            lact_raw = n.parse_int(r["lactation"])
            rec = {
                "animal_id": aid, "inv_ref": inv, "date": d,
                "lactation_no": lact_raw, "lactation_no_raw": lact_raw,
                "ease": n.normalize_calving_ease(r["ease"]),
                "calf_sex": n.normalize_sex(sex_raw), "calf_weight_kg": n.parse_float(r["calf_weight"]),
                "calf_inv": calf_inv, "calf_id": calf_id, **flags,
                "source_sheet": sheet, "source_row": r.row, "match_method": self._link(sheet, aid, "inv_date"),
            }
            self.records["calving"].append(rec)
            if aid is None:
                self.issue(sheet, r.row, "unlinked", "error",
                           f"Отёл {_fmt(d)}: корова инв. {inv} на эту дату не найдена.")
            else:
                self.activity[aid].append(d)
                self.evidence[aid].append((d, "calving"))
            if calf_id is not None:
                calf = self.animals[calf_id]
                if calf.get("mother_id") is None and aid is not None:
                    calf["mother_id"] = aid
                    self.fixes["Мать телёнка восстановлена по журналу отёлов"] += 1
                elif aid is not None and calf.get("mother_id") not in (None, aid):
                    self.issue(sheet, r.row, "mother_conflict", "warning",
                               f"По реестру мать телёнка инв. {calf_inv} — животное #{calf['mother_id']}, "
                               f"а по журналу отёлов — корова инв. {inv}.", animal_id=calf_id)

        # lactation numbers: 0 is an entry error -> previous lactation + 1
        by_cow: dict[int, list[dict]] = defaultdict(list)
        for c in self.records["calving"]:
            if c["animal_id"] is not None:
                by_cow[c["animal_id"]].append(c)
        for aid, cs in by_cow.items():
            cs.sort(key=lambda c: c["date"])
            prev_no, prev_date = 0, None
            for c in cs:
                if c["date"] == prev_date:  # twins share the calving
                    c["lactation_no"] = prev_no
                    continue
                if not c["lactation_no"]:
                    c["lactation_no"] = prev_no + 1
                    self.issue(sheet, c["source_row"], "lactation_zero", "info",
                               f"Номер лактации 0 исправлен на {c['lactation_no']} по порядку отёлов.",
                               animal_id=aid)
                prev_no, prev_date = c["lactation_no"], c["date"]

    def load_milk_tests(self):
        sheet = "Контрольные дойки"
        calvings: dict[int, list[tuple[date, int]]] = defaultdict(list)
        for c in self.records["calving"]:
            if c["animal_id"] is not None:
                calvings[c["animal_id"]].append((c["date"], c["lactation_no"]))
        for cs in calvings.values():
            cs.sort()
        suspicious = 0
        for r in self.sheets[sheet]:
            d = self._date(r["date"], sheet)
            inv = n.normalize_inv(r["inv"])
            aid = self.resolve_inv(inv, d)
            if isinstance(r["milk"], str):
                self.fixes["Контрольные дойки: удой с десятичной запятой"] += 1
            milk = n.parse_float(r["milk"])
            bad = milk is None or milk <= 0 or milk > MILK_MAX_KG
            lact = None
            if aid is not None:
                before = [no for cd, no in calvings.get(aid, []) if cd <= d]
                lact = before[-1] if before else None
            rec = {
                "animal_id": aid, "inv_ref": inv, "date": d, "milk_kg": milk,
                "fat_pct": n.parse_float(r["fat"]), "protein_pct": n.parse_float(r["protein"]),
                "scc_k": n.parse_float(r["scc"]), "dim": n.parse_int(r["dim"]),
                "lactation_no": lact, "suspicious": bad,
                "source_sheet": sheet, "source_row": r.row, "match_method": self._link(sheet, aid, "inv_date"),
            }
            self.records["milk_test"].append(rec)
            if bad:
                suspicious += 1
                self.issue(sheet, r.row, "milk_outlier", "warning",
                           f"Контрольная дойка {_fmt(d)}: удой {r['milk']} кг невозможен — "
                           f"значение исключено из расчётов.", animal_id=aid)
            if aid is None:
                self.issue(sheet, r.row, "unlinked", "error",
                           f"Контрольная дойка {_fmt(d)}: инв. {inv} на эту дату не найден.")
            else:
                self.activity[aid].append(d)
                self.evidence[aid].append((d, "milk"))

    def load_movements(self):
        sheet = "Перемещения"
        for r in self.sheets[sheet]:
            d = self._date(r["date"], sheet)
            inv = n.normalize_inv(r["inv"])
            aid = self.resolve_inv(inv, d)
            fg, tg = n.normalize_group(r["from"]), n.normalize_group(r["to"])
            for raw, code in ((r["from"], fg), (r["to"], tg)):
                if not n.is_blank(raw) and code is None:
                    self.issue(sheet, r.row, "unknown_group", "warning", f"Неизвестная группа «{raw}».",
                               animal_id=aid)
            self.records["movement"].append({
                "animal_id": aid, "inv_ref": inv, "date": d, "from_group": fg, "to_group": tg,
                "reason": None if n.is_blank(r["reason"]) else str(r["reason"]),
                "source_sheet": sheet, "source_row": r.row, "match_method": self._link(sheet, aid, "inv_date"),
            })
            if aid is None:
                self.issue(sheet, r.row, "unlinked", "error",
                           f"Перемещение {_fmt(d)}: инв. {inv} на эту дату не найден.")
            else:
                self.activity[aid].append(d)
                if tg == "hospital":
                    self.evidence[aid].append((d, "hospital"))

    def load_vet_actions(self):
        sheet = "Ветмероприятия"
        unknown: dict[str, list[int]] = defaultdict(list)
        for r in self.sheets[sheet]:
            d = self._date(r["date"], sheet)
            inzh = self._inzh(r["inzh"], sheet)
            aid = self.by_inzh.get(inzh) if inzh else None
            action = str(r["action"]).strip()
            kind = "vaccination" if action.casefold().startswith("вакцин") else "test"
            result = n.normalize_test_result(r["result"]) if kind == "test" else None
            if kind == "test" and n.is_blank(r["result"]):
                result = None
            rec_id = len(self.records["vet_action"]) + 1
            self.records["vet_action"].append({
                "id": rec_id, "animal_id": aid, "inzh_ref": None if n.is_blank(r["inzh"]) else str(r["inzh"]),
                "date": d, "kind": kind, "action": action,
                "method": None if n.is_blank(r["method"]) else str(r["method"]),
                "batch": None if n.is_blank(r["batch"]) else str(r["batch"]),
                "result": result,
                "source_sheet": sheet, "source_row": r.row, "match_method": self._link(sheet, aid, "inzh"),
            })
            if aid is None:
                unknown[inzh or str(r["inzh"])].append(r.row)
            if result == "positive":
                self.issue(sheet, r.row, "positive_test", "error",
                           f"{action} {_fmt(d)}: результат ПОЛОЖИТЕЛЬНЫЙ. Нужны ограничения по ветправилам.",
                           animal_id=aid, record=("vet_action", rec_id))
        for inzh, rows in unknown.items():
            self.issue(sheet, rows[0], "unknown_inzh", "error",
                       f"ИНЖ {inzh} встречается в ветмероприятиях ({len(rows)} записей), "
                       f"но такого животного нет ни в реестре, ни в актах выбытия.",
                       payload={"inzh": inzh, "rows": rows[:50], "count": len(rows)})

    def load_treatments(self):
        sheet = "Ветжурнал"
        for r in self.sheets[sheet]:
            d = self._date(r["date"], sheet)
            inv, name = n.split_animal_ref(r["animal"])
            diag = n.normalize_diagnosis(r["diagnosis"]) or n.Diagnosis("Не указан", "other")
            aid, method, candidates, why = None, "", [], ""

            if inv is not None:
                aid = self.resolve_inv(inv, d)
                method = "inv_date" if name is None else "inv_name"
                if aid is not None and name:
                    own = n.name_key(self.animals[aid].get("name"))
                    if own and own != n.name_key(name):
                        self.issue(sheet, r.row, "name_mismatch", "warning",
                                   f"В записи «{r['animal']}» кличка не совпадает: у инв. {inv} на "
                                   f"{_fmt(d)} кличка «{self.animals[aid]['name']}».", animal_id=aid)
                    self.fixes["Ветжурнал: животное указано как «номер + кличка»"] += 1
            elif name:
                aid, candidates, why = self._resolve_by_name(name, d, diag)
                method = "name"
            withdrawal = n.parse_int(r["withdrawal"])
            course = n.parse_int(r["course"])
            release = None
            if d and withdrawal:
                release = d + timedelta(days=(course or 1) + withdrawal)
            if not n.is_blank(r["diagnosis"]) and diag.name != str(r["diagnosis"]).strip():
                self.fixes["Ветжурнал: диагноз записан по-разному"] += 1
            rec_id = len(self.records["treatment"]) + 1
            self.records["treatment"].append({
                "id": rec_id, "animal_id": aid, "animal_ref": str(r["animal"]), "date": d,
                "diagnosis": diag.name, "diagnosis_category": diag.category, "diagnosis_detail": diag.detail,
                "diagnosis_raw": None if n.is_blank(r["diagnosis"]) else str(r["diagnosis"]),
                "drug": None if n.is_blank(r["drug"]) else str(r["drug"]),
                "dose": None if n.is_blank(r["dose"]) else str(r["dose"]),
                "route": None if n.is_blank(r["route"]) else str(r["route"]),
                "course_days": course, "milk_withdrawal_days": withdrawal, "milk_release_date": release,
                "vet": None if n.is_blank(r["vet"]) else str(r["vet"]),
                "source_sheet": sheet, "source_row": r.row, "match_method": self._link(sheet, aid, method),
            })
            if aid is None:
                if candidates:
                    self.issue(sheet, r.row, "ambiguous_name", "warning",
                               f"Лечение {_fmt(d)} записано на кличку «{name}» — подходят "
                               f"{len(candidates)} животных. Выберите нужное.",
                               payload={"candidates": candidates}, record=("treatment", rec_id))
                else:
                    self.issue(sheet, r.row, "unlinked", "error",
                               f"Лечение {_fmt(d)}: животное «{r['animal']}» не найдено.",
                               record=("treatment", rec_id))
            elif method == "name":
                self.issue(sheet, r.row, "linked_by_name", "info",
                           f"Лечение {_fmt(d)} записано только кличкой «{name}». Из {len(candidates)} "
                           f"животных с этой кличкой выбрано инв. {self.animals[aid].get('inv_no')}: {why}. "
                           f"Проверьте.", animal_id=aid, record=("treatment", rec_id),
                           payload={"candidates": candidates})

    def _resolve_by_name(self, name: str, on: date | None,
                         diag: n.Diagnosis) -> tuple[int | None, list[int], str]:
        """Vet journal rows written with a name only (``Berta``). Names repeat across
        the herd, so candidates (that name, female, alive on the date) are scored by
        what the other journals say happened to each of them around that day:
        moved to the hospital, calved shortly before a post-calving diagnosis,
        being milked when mastitis was treated. Only a single clear winner is linked."""
        cands = [aid for aid in self.by_name.get(n.name_key(name) or "", [])
                 if on is None or self._alive(aid, on)]
        cands = [aid for aid in cands if self.animals[aid].get("sex") != n.SEX_MALE] or cands
        if len(cands) == 1:
            return cands[0], cands, "единственное животное с этой кличкой на дату лечения"
        if on is None or not cands:
            return None, cands, ""
        post_calving = diag.category in ("reproductive", "metabolic")
        scored: list[tuple[int, int, list[str]]] = []
        for aid in cands:
            score, reasons = 0, []
            for d, kind in self.evidence.get(aid, []):
                delta = (on - d).days
                if kind == "hospital" and -3 <= delta <= 3:
                    score += 5
                    reasons.append(f"переведена в госпиталь {_fmt(d)}")
                elif kind == "calving" and post_calving and 0 <= delta <= 45:
                    score += 3
                    reasons.append(f"отёл {_fmt(d)}")
                elif kind == "milk" and diag.category == "mastitis" and abs(delta) <= 40:
                    score += 1
                    if "в дойке" not in reasons:
                        reasons.append("в дойке")
            scored.append((score, aid, reasons))
        scored.sort(reverse=True)
        best, second = scored[0], scored[1]
        if best[0] > 0 and best[0] > second[0]:
            return best[1], cands, ", ".join(dict.fromkeys(best[2]))
        return None, cands, ""

    # --------------------------------------------------------------- checks
    def infer_hospital_returns(self):
        """``после лечения`` rows leave "Куда" empty: the cow goes back to the group
        she was taken from."""
        came_from: dict[int, str | None] = {}
        for mv in sorted((mv for mv in self.records["movement"] if mv["animal_id"] is not None),
                         key=lambda mv: (mv["date"], mv["source_row"])):
            aid = mv["animal_id"]
            if mv["to_group"] == "hospital":
                came_from[aid] = mv["from_group"]
            elif mv["from_group"] == "hospital" and mv["to_group"] is None and came_from.get(aid):
                mv["to_group"] = came_from[aid]
                self.fixes["Перемещения: группа после госпиталя восстановлена"] += 1

    def finalize(self):
        self.infer_hospital_returns()
        last_move: dict[int, dict] = {}
        for mv in self.records["movement"]:
            aid = mv["animal_id"]
            if aid is None or mv["to_group"] is None:
                continue
            if aid not in last_move or mv["date"] >= last_move[aid]["date"]:
                last_move[aid] = mv
        today = self.as_of()
        verdicts: Counter = Counter()
        for aid, a in self.animals.items():
            if a["status"] != n.STATUS_ACTIVE:
                continue
            mv = last_move.get(aid)
            if a.get("group_code") is None and mv:
                a["group_code"] = mv["to_group"]
                continue
            if not mv or a.get("group_code") == mv["to_group"]:
                continue
            reg, jour = a["group_code"], mv["to_group"]
            expected, why = self.expected_groups(aid, today)
            reg_ok, jour_ok = reg in expected, jour in expected
            reg_name, jour_name = n.GROUP_BY_CODE[reg].name, n.GROUP_BY_CODE[jour].name
            head = (f"В реестре группа «{reg_name}», а по журналу перемещений последний перевод "
                    f"{_fmt(mv['date'])} — в «{jour_name}».")
            if jour_ok and not reg_ok:
                a["group_code"] = jour
                verdicts["journal"] += 1
                msg = f"{head} Принята группа по журналу: {why}. Реестр устарел."
            elif reg_ok and not jour_ok:
                verdicts["register"] += 1
                msg = f"{head} Принята группа по реестру: {why}. В журнал не внесён перевод — внесите его."
            elif reg_ok and jour_ok:
                a["group_code"] = jour
                verdicts["both_plausible"] += 1
                msg = (f"{head} Обе группы возможны ({why}); принята группа по журналу — у перевода есть дата, "
                       f"у записи реестра нет.")
            else:
                verdicts["unclear"] += 1
                msg = f"{head} Ни одна не подходит по физиологии ({why}). Уточните в коровнике."
            self.issue("Реестр", a.get("source_row"), "group_mismatch", "warning" if verdicts_key(reg_ok, jour_ok) else "info",
                       msg, animal_id=aid, payload={"register": reg, "journal": jour,
                                                    "expected": sorted(expected)})
        self.group_verdicts = dict(verdicts)

    def as_of(self) -> date:
        dates = [r["date"] for key in ("movement", "insemination", "calving", "milk_test")
                 for r in self.records[key] if r["date"]]
        return max(dates) if dates else date.today()

    def expected_groups(self, aid: int, today: date) -> tuple[set[str], str]:
        """Groups an animal can physiologically be in today, and why."""
        a = self.animals[aid]
        calvings = sorted(c["date"] for c in self.records_by_animal("calving", aid))
        last_cal = calvings[-1] if calvings else None
        services = [i for i in self.records_by_animal("insemination", aid)
                    if i["preg_result"] == "pregnant" and (last_cal is None or i["date"] > last_cal)]
        if services:
            due = max(i["date"] for i in services) + timedelta(days=280)
            to_due = (due - today).days
            if to_due <= 60:
                return {"dry", "maternity", "hospital"}, f"стельная, отёл ожидается {_fmt(due)} — пора быть в сухостое"
            if last_cal is None:
                return {"in_calf_heifers", "heifers_breeding", "hospital"}, f"стельная нетель, отёл {_fmt(due)}"
            return ({"peak", "milking_1", "milking_2", "fresh", "hospital"},
                    f"стельная, до отёла {to_due} дн. — ещё в дойке")
        if last_cal is not None:
            since = (today - last_cal).days
            if since <= 21:
                return {"fresh", "maternity", "hospital"}, f"отёл {_fmt(last_cal)}, {since} дн. назад"
            return {"fresh", "peak", "milking_1", "milking_2", "hospital"}, f"дойная, отёл {_fmt(last_cal)}"
        birth = a.get("birth_date")
        if birth is None:
            return set(n.GROUP_BY_CODE), "дата рождения неизвестна"
        months = (today - birth).days / 30.4
        if months < 3:
            return {"prophylactic", "calves_0_3", "hospital"}, f"телёнок {months:.0f} мес."
        if months < 6:
            return {"calves_0_3", "heifers_3_6", "hospital"}, f"возраст {months:.0f} мес."
        if months < 12:
            return {"heifers_3_6", "heifers_6_12", "hospital"}, f"возраст {months:.0f} мес."
        return {"heifers_6_12", "heifers_breeding", "in_calf_heifers", "hospital"}, f"тёлка {months:.0f} мес."

    def records_by_animal(self, table: str, aid: int) -> list[dict]:
        idx = self._by_animal.get(table)
        if idx is None:
            idx = defaultdict(list)
            for r in self.records[table]:
                if r.get("animal_id") is not None:
                    idx[r["animal_id"]].append(r)
            self._by_animal[table] = idx
        return idx.get(aid, [])

    # ----------------------------------------------------------------- run
    def run(self):
        self.load_reference()
        self.load_register()
        self.load_disposals()
        self.complete_from_calvings()
        self.build_tenures()
        self.link_mothers()
        self.load_calvings()
        self.link_deferred_disposals()
        self.load_inseminations()
        self.load_movements()
        self.load_milk_tests()
        self.load_vet_actions()
        self.load_treatments()
        self.finalize()
        return self


# --------------------------------------------------------------------------- #
# persistence
# --------------------------------------------------------------------------- #

_ANIMAL_FIELDS = {c.name for c in m.Animal.__table__.columns}

_TABLES = [
    ("herd_group", m.Group), ("bull", m.Bull), ("animal", m.Animal), ("inv_tenure", m.InvTenure),
    ("insemination", m.Insemination), ("calving", m.Calving), ("milk_test", m.MilkTest),
    ("treatment", m.Treatment), ("vet_action", m.VetAction), ("movement", m.Movement),
    ("disposal", m.Disposal), ("data_issue", m.DataIssue),
]


def build_report(imp: Importer, seconds: float, file_name: str) -> dict:
    sev = Counter(i["severity"] for i in imp.issues)
    codes = Counter(i["code"] for i in imp.issues)
    raw_bulls = {str(r["bull"]).strip() for r in imp.sheets["Осеменения"] if not n.is_blank(r["bull"])}
    raw_bulls |= {str(r["sire"]).strip() for r in imp.sheets["Реестр"] if not n.is_blank(r["sire"])}
    raw_groups = {str(r["group"]).strip() for r in imp.sheets["Реестр"] if not n.is_blank(r["group"])}
    raw_groups |= {str(r[k]).strip() for r in imp.sheets["Перемещения"] for k in ("from", "to")
                   if not n.is_blank(r[k])}
    raw_breeds = {str(r["breed"]).strip() for r in imp.sheets["Реестр"] if not n.is_blank(r["breed"])}
    raw_diag = {str(r["diagnosis"]).strip() for r in imp.sheets["Ветжурнал"] if not n.is_blank(r["diagnosis"])}
    reused_inv = sum(1 for tens in imp.tenures.values() if len({t.animal_id for t in tens}) > 1)
    return {
        "file": file_name,
        "seconds": round(seconds, 2),
        "animals": {
            "total": len(imp.animals),
            "from_register": sum(1 for a in imp.animals.values() if a["record_source"] == "register"),
            "restored_from_disposal": sum(1 for a in imp.animals.values() if a["record_source"] == "disposal"),
            "active": sum(1 for a in imp.animals.values() if a["status"] == n.STATUS_ACTIVE),
        },
        "unification": {
            "bulls": {"spellings": len(raw_bulls), "canonical": len(imp.records["bull"])},
            "groups": {"spellings": len(raw_groups), "canonical": len(n.GROUPS)},
            "breeds": {"spellings": len(raw_breeds),
                       "canonical": len({n.normalize_breed(b) for b in raw_breeds})},
            "diagnoses": {"spellings": len(raw_diag),
                          "canonical": len({n.normalize_diagnosis(d).name for d in raw_diag})},
            "reused_inventory_numbers": reused_inv,
        },
        "sheets": {k: v.as_dict() for k, v in imp.stats.items()},
        "fixes": dict(imp.fixes.most_common()),
        "group_conflicts": imp.group_verdicts,
        "issues": {"total": len(imp.issues), "by_severity": dict(sev), "by_code": dict(codes.most_common())},
    }


def write(session: Session, imp: Importer) -> None:
    # children first: re-import replaces the whole legacy layer
    session.execute(m.Animal.__table__.update().values(mother_id=None))
    for _, model in reversed(_TABLES):
        session.execute(model.__table__.delete())
    session.flush()

    session.execute(insert(m.Group), imp.records["herd_group"])
    session.execute(insert(m.Bull), imp.records["bull"])
    animals = [{k: v for k, v in a.items() if k in _ANIMAL_FIELDS} for a in imp.animals.values()]
    # insert without mother links first (self-reference), then set them
    mothers = [{"id": a["id"], "mother_id": a["mother_id"]} for a in animals if a.get("mother_id")]
    for a in animals:
        a["mother_id"] = None
        for f in _ANIMAL_FIELDS:
            a.setdefault(f, None)
    session.execute(insert(m.Animal), animals)
    if mothers:
        from sqlalchemy import update

        session.execute(update(m.Animal), mothers)
    tenures = [{"animal_id": t.animal_id, "inv_no": inv, "valid_from": t.valid_from, "valid_to": t.valid_to}
               for inv, tens in imp.tenures.items() for t in tens]
    session.execute(insert(m.InvTenure), tenures)
    for name, model in _TABLES[4:-1]:
        rows = imp.records[name]
        if rows:
            session.execute(insert(model), rows)
    if imp.issues:
        session.execute(insert(m.DataIssue), imp.issues)
    _sync_sequences(session)


def _sync_sequences(session: Session) -> None:
    """Rows above were inserted with explicit ids; on PostgreSQL the id sequences must
    be moved past them, or the first record entered in the app collides."""
    if session.get_bind().dialect.name != "postgresql":
        return
    from sqlalchemy import text

    for _, model in _TABLES:
        table = model.__table__
        if "id" not in table.c:
            continue
        session.execute(text(
            f"SELECT setval(pg_get_serial_sequence('{table.name}', 'id'), "
            f"COALESCE((SELECT MAX(id) FROM {table.name}), 0) + 1, false)"))


def import_workbook(session: Session, src: str | Path | BinaryIO, file_name: str | None = None) -> dict:
    started = time.perf_counter()
    sheets = read_workbook(src)
    imp = Importer(sheets).run()
    write(session, imp)
    report = build_report(imp, time.perf_counter() - started, file_name or str(src))
    session.add(m.ImportRun(file_name=report["file"], report=report))
    session.commit()
    return report
