"""Manager analytics: what the nine journals say when they are finally read together.

Each block answers one question a dairy manager actually asks, and every number
links back to animals so it can be checked.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from datetime import timedelta

from sqlalchemy import select
from sqlalchemy.orm import Session, aliased

from .. import models as m
from ..domain import regulations as reg
from ..domain import rules as r
from .common import as_of, bull_names, group_name

SCC_WATCH_K = 400        # subclinical mastitis threshold
SCC_HIGH_K = 700         # "clearly ill" level used for the untreated count


def _rate(p: int, n: int) -> float | None:
    return round(100 * p / n, 1) if n else None


def conception(s: Session) -> dict:
    """Share of services confirmed pregnant at the scan, by bull, technician, semen, month, year."""
    rows = s.execute(select(m.Insemination.bull_code, m.Insemination.technician, m.Insemination.sexed_semen,
                            m.Insemination.heat_detection, m.Insemination.date, m.Insemination.preg_result)
                     .where(m.Insemination.preg_result.is_not(None))).all()
    names = {b.code: b.name for b in s.scalars(select(m.Bull))}
    breeds = {b.code: b.breed for b in s.scalars(select(m.Bull))}
    agg: dict[str, dict] = defaultdict(lambda: defaultdict(lambda: [0, 0]))
    for bull, tech, sexed, heat, d, res in rows:
        hit = res == "pregnant"
        for key, val in (("bull", bull), ("technician", tech), ("semen", "сексированное" if sexed else "обычное"),
                         ("heat", heat), ("month", d.month), ("year", d.year), ("tech_year", f"{tech}|{d.year}")):
            cell = agg[key][val]
            cell[0] += hit
            cell[1] += 1
    total = sum(c[1] for c in agg["year"].values())
    overall = _rate(sum(c[0] for c in agg["year"].values()), total)

    def table(key, label=lambda k: k):
        return sorted(({"key": label(k), "services": n, "rate": _rate(p, n)} for k, (p, n) in agg[key].items()),
                      key=lambda x: -(x["rate"] or 0))

    by_tech_year: dict[str, dict] = defaultdict(dict)
    for k, (p, n) in agg["tech_year"].items():
        tech, year = k.split("|")
        by_tech_year[tech][year] = _rate(p, n)
    return {
        "overall": overall, "services": total,
        "by_bull": [{**x, "key": names.get(x["key"], x["key"]), "breed": breeds.get(x["key"])} for x in table("bull")],
        "by_technician": table("technician"),
        "by_semen": table("semen"), "by_heat": table("heat"),
        "by_month": sorted(table("month"), key=lambda x: x["key"]),
        "by_year": sorted(table("year"), key=lambda x: x["key"]),
        "by_technician_year": by_tech_year,
    }


def inbreeding(s: Session) -> dict:
    """Services where the bull is the cow's own sire or her maternal grandsire."""
    cow, mother = aliased(m.Animal), aliased(m.Animal)
    rows = s.execute(select(m.Insemination, cow, mother.sire_code)
                     .join(cow, cow.id == m.Insemination.animal_id)
                     .outerjoin(mother, mother.id == cow.mother_id)).all()
    names = bull_names(s)
    found, by_year, by_tech = [], Counter(), Counter()
    for i, c, mgs in rows:
        rel = r.inbreeding_relation(i.bull_code, c.sire_code, mgs)
        if rel:
            by_year[i.date.year] += 1
            by_tech[i.technician] += 1
            found.append({"id": c.id, "inv_no": c.inv_no, "name": c.name, "date": i.date,
                          "bull": names.get(i.bull_code), "relation": rel, "technician": i.technician,
                          "result": i.preg_result, "status": c.status})
    total = len(rows)
    found.sort(key=lambda x: x["date"], reverse=True)
    return {"count": len(found), "share": _rate(len(found), total),
            "father": sum(1 for f in found if "отец" in f["relation"]),
            "grandfather": sum(1 for f in found if "дед" in f["relation"]),
            "by_year": dict(sorted(by_year.items())), "by_technician": dict(by_tech), "recent": found[:40]}


def subclinical_mastitis(s: Session, days: int = 60) -> dict:
    """Active cows whose latest control milking shows high somatic cells and who were
    not treated for mastitis around it: the cases nobody has noticed yet."""
    today = as_of(s)
    since = today - timedelta(days=days)
    latest: dict[int, m.MilkTest] = {}
    for t in s.scalars(select(m.MilkTest).where(m.MilkTest.date >= since, m.MilkTest.animal_id.is_not(None))
                       .order_by(m.MilkTest.date)):
        latest[t.animal_id] = t
    hits = {aid: t for aid, t in latest.items() if (t.scc_k or 0) >= SCC_WATCH_K}
    if not hits:
        return {"count": 0, "items": [], "untreated_high_all_time": 0}
    treated = {aid for aid, d in s.execute(select(m.Treatment.animal_id, m.Treatment.date).where(
        m.Treatment.animal_id.in_(hits), m.Treatment.diagnosis == "Мастит", m.Treatment.date >= since - timedelta(days=14)))}
    animals = {a.id: a for a in s.scalars(select(m.Animal).where(m.Animal.id.in_(hits), m.Animal.status == "active"))}
    history: dict[int, list[float]] = defaultdict(list)
    for aid, scc in s.execute(select(m.MilkTest.animal_id, m.MilkTest.scc_k).where(
            m.MilkTest.animal_id.in_(hits), m.MilkTest.scc_k.is_not(None)).order_by(m.MilkTest.date)):
        history[aid].append(scc)
    items = []
    for aid, t in hits.items():
        a = animals.get(aid)
        if a is None or aid in treated:
            continue
        run = 0
        for v in reversed(history[aid]):
            if v >= SCC_WATCH_K:
                run += 1
            else:
                break
        items.append({"id": a.id, "inv_no": a.inv_no, "name": a.name, "group": group_name(a.group_code),
                      "date": t.date, "scc": t.scc_k, "milk": t.milk_kg, "dim": t.dim, "in_a_row": run})
    items.sort(key=lambda x: (-x["in_a_row"], -(x["scc"] or 0)))
    # how often a clearly high reading was never followed by treatment, over the whole history
    high = s.execute(select(m.MilkTest.animal_id, m.MilkTest.date).where(m.MilkTest.scc_k >= SCC_HIGH_K)).all()
    treat_dates: dict[int, list] = defaultdict(list)
    for aid, d in s.execute(select(m.Treatment.animal_id, m.Treatment.date).where(m.Treatment.diagnosis == "Мастит")):
        treat_dates[aid].append(d)
    untreated = sum(1 for aid, d in high
                    if not any(-14 <= (x - d).days <= 30 for x in treat_dates.get(aid, [])))
    return {"count": len(items), "threshold": SCC_WATCH_K, "items": items,
            "untreated_high_all_time": untreated, "high_all_time": len(high)}


def culling(s: Session) -> dict:
    rows = s.execute(select(m.Disposal.kind, m.Disposal.reason, m.Disposal.date)).all()
    involuntary = [x for x in rows if x.kind in ("cull_sale", "forced_cull", "death")]
    groups = {"Мастит и вымя": ("мастит", "вымя", "четверт"), "Воспроизводство": ("яловост", "бесплод", "гинеколог", "аборт"),
              "Конечности": ("конечност", "хромот", "копыт"), "Низкая продуктивность": ("продуктивн",)}
    by_cause: Counter = Counter()
    for x in involuntary:
        reason = (x.reason or "").casefold()
        cause = next((g for g, keys in groups.items() if any(k in reason for k in keys)), "Прочее")
        by_cause[cause] += 1
    return {"involuntary": len(involuntary),
            "by_cause": [{"cause": k, "count": v, "share": _rate(v, len(involuntary))} for k, v in by_cause.most_common()],
            "by_reason": [{"reason": k, "count": v} for k, v in Counter(x.reason for x in involuntary).most_common(10)]}


def leukosis(s: Session) -> dict:
    """Leukosis cases by their latest result, against Ветправила РК пп. 1199–1202."""
    today = as_of(s)
    tests: dict[int, list] = defaultdict(list)
    for aid, d, res in s.execute(select(m.VetAction.animal_id, m.VetAction.date, m.VetAction.result)
                                 .where(m.VetAction.action == reg.LEUKOSIS_ACTION, m.VetAction.animal_id.is_not(None))):
        tests[aid].append((d, res))
    ever_positive = [aid for aid, t in tests.items() if any(res == "positive" for _, res in t)]
    animals = {a.id: a for a in s.scalars(select(m.Animal).where(m.Animal.id.in_(ever_positive)))}
    items = []
    for aid in ever_positive:
        a, st = animals[aid], reg.leukosis_status(tests[aid])
        items.append({"id": a.id, "inv_no": a.inv_no, "name": a.name, "status": r.STATUS_LABELS.get(a.status),
                      "active": a.status == "active", "group": group_name(a.group_code), "state": st.state,
                      "positive_since": st.positive_date, "last_test": st.last_date,
                      "retest_due": st.retest_due, "retested_after_days": st.retested_after_days})
    items.sort(key=lambda x: (x["state"] != "open", not x["active"], x["positive_since"]))
    open_active = [x for x in items if x["state"] == "open" and x["active"]]
    cleared = [x for x in items if x["state"] == "cleared"]
    late_retest = [x for x in cleared if (x["retested_after_days"] or 0) > reg.RETEST_DAYS + 30]
    return {
        "positive_animals": len(items), "open_in_herd": len(open_active),
        "open_overdue": sum(1 for x in open_active if x["retest_due"] and x["retest_due"] < today),
        "in_milking": sum(1 for x in open_active if x["group"] in ("Новотельные", "Раздой", "Дойное 1", "Дойное 2")),
        "cleared": len(cleared), "late_retest": len(late_retest),
        "culled": sum(1 for x in items if not x["active"]),
        "refs": [c.ref for c in (reg.LEUKOSIS_CONFIRM, reg.LEUKOSIS_RETEST, reg.LEUKOSIS_SLAUGHTER)],
        "items": items,
    }


def milk_trend(s: Session) -> list[dict]:
    agg: dict[str, list] = defaultdict(lambda: [0.0, 0, 0, 0])
    for d, milk, scc in s.execute(select(m.MilkTest.date, m.MilkTest.milk_kg, m.MilkTest.scc_k)
                                  .where(m.MilkTest.suspicious.is_(False))):
        k = f"{d.year}-{d.month:02d}"
        a = agg[k]
        if milk:
            a[0] += milk
            a[1] += 1
        if scc is not None:
            a[2] += scc >= SCC_WATCH_K
            a[3] += 1
    return [{"month": k, "avg_milk": round(v[0] / v[1], 1) if v[1] else None, "cows": v[1],
             "high_scc_share": _rate(v[2], v[3])} for k, v in sorted(agg.items())]


def overview(s: Session) -> dict:
    return {"as_of": as_of(s), "conception": conception(s), "inbreeding": inbreeding(s),
            "subclinical_mastitis": subclinical_mastitis(s), "culling": culling(s), "leukosis": leukosis(s),
            "milk_trend": milk_trend(s)}
