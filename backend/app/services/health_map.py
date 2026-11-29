"""Health map: every treatment in the vet journal laid onto the cow's body.

Mastitis is split by udder quarter (when the journal names it), hoof disease by
leg, plus reproductive and metabolic cases. "Repeats" are cows treated twice or
more in the same quarter — the path to quarter atrophy and culling.
"""
from __future__ import annotations

from collections import Counter, defaultdict

from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import models as m
from .common import group_name

SITES = [
    ("udder_fl", "Вымя: передняя левая четверть", "ПЛ четверть", "udder"),
    ("udder_fr", "Вымя: передняя правая четверть", "ПП четверть", "udder"),
    ("udder_rl", "Вымя: задняя левая четверть", "ЗЛ четверть", "udder"),
    ("udder_rr", "Вымя: задняя правая четверть", "ЗП четверть", "udder"),
    ("udder", "Вымя: четверть не записана", "вымя, четверть?", "udder"),
    ("hoof_fl", "Копыто: передняя левая", "ПЛ нога", "hoof"),
    ("hoof_fr", "Копыто: передняя правая", "ПП нога", "hoof"),
    ("hoof_rl", "Копыто: задняя левая", "ЗЛ нога", "hoof"),
    ("hoof_rr", "Копыто: задняя правая", "ЗП нога", "hoof"),
    ("hoof", "Копыта: нога не записана", "нога?", "hoof"),
    ("uterus", "Матка, послед, стельность", "матка", "repro"),
    ("metabolic", "Обмен веществ (кетоз, кальций)", "обмен", "metabolic"),
    ("other", "Другое", "другое", "other"),
]
SHORT = {c: sh for c, _, sh, _ in SITES}
_SIDE = {"передняя левая": "fl", "передняя правая": "fr", "задняя левая": "rl", "задняя правая": "rr"}


def site_of(t: m.Treatment) -> str:
    cat, detail = t.diagnosis_category, (t.diagnosis_detail or "").strip().lower()
    side = next((v for k, v in _SIDE.items() if k in detail), None)
    if cat == "mastitis":
        return f"udder_{side}" if side else "udder"
    if cat == "hoof":
        return f"hoof_{side}" if side else "hoof"
    if cat == "reproductive":
        return "uterus"
    if cat == "metabolic":
        return "metabolic"
    return "other"


def health_map(s: Session, group: str | None = None) -> dict:
    # The herd as it stands today: cows that left are in the culling analytics instead.
    stmt = (select(m.Treatment, m.Animal).join(m.Animal, m.Treatment.animal_id == m.Animal.id)
            .where(m.Animal.status == "active"))
    if group:
        stmt = stmt.where(m.Animal.group_code == group)
    cases: Counter[str] = Counter()
    animals: dict[str, set[int]] = defaultdict(set)
    per_quarter: Counter[tuple[int, str]] = Counter()
    who: dict[int, m.Animal] = {}
    for t, a in s.execute(stmt).all():
        site = site_of(t)
        cases[site] += 1
        animals[site].add(a.id)
        if site.startswith("udder_"):
            per_quarter[(a.id, site)] += 1
            who[a.id] = a
    repeats = sorted(
        ({"id": aid, "inv_no": who[aid].inv_no, "name": who[aid].name, "group": group_name(who[aid].group_code),
          "site": site, "label": SHORT[site], "count": n}
         for (aid, site), n in per_quarter.items() if n >= 2),
        key=lambda x: (-x["count"], x["inv_no"] or 0))
    udder_total = sum(v for k, v in cases.items() if k.startswith("udder"))
    hoof_total = sum(v for k, v in cases.items() if k.startswith("hoof"))
    return {
        "group": group,
        "sites": [{"code": c, "label": lb, "short": sh, "group": g, "cases": cases[c], "animals": len(animals[c])}
                  for c, lb, sh, g in SITES],
        "repeats": repeats,
        "repeat_count": len(repeats),
        "hoof_unknown": cases["hoof"], "hoof_total": hoof_total,
        "udder_unknown": cases["udder"], "udder_total": udder_total,
    }
