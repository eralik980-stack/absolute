"""Herd-level views: overview by group, the daily work list, the milk tank stop-list.

Everything is computed from one bulk load of the active herd (a few thousand
rows per table), so a page costs a handful of queries regardless of herd size.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from dataclasses import dataclass, field
from datetime import date, timedelta

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from .. import models as m
from ..domain import regulations as reg
from ..domain import rules as r
from ..etl.normalize import GROUPS
from .common import as_of, bull_names, group_name


@dataclass
class Cow:
    a: m.Animal
    insems: list = field(default_factory=list)
    calvings: list = field(default_factory=list)
    vet_last: dict = field(default_factory=dict)
    treatments: list = field(default_factory=list)
    positives: list = field(default_factory=list)
    has_milk_after: date | None = None
    issues: int = 0


@dataclass
class LastAction:
    date: date
    result: str | None = None


def load_active(s: Session) -> dict[int, Cow]:
    """The active herd with just what the herd views need. Heavy tables are
    aggregated in the database (last vet action per type, open withdrawals) and
    light ones are read as plain column tuples, never as ORM objects."""
    herd = {a.id: Cow(a) for a in s.scalars(select(m.Animal).where(m.Animal.status == "active"))}
    active = select(m.Animal.id).where(m.Animal.status == "active").scalar_subquery()

    for row in s.execute(select(m.Insemination.animal_id, m.Insemination.date, m.Insemination.preg_result,
                                m.Insemination.bull_code).where(m.Insemination.animal_id.in_(active))
                         .order_by(m.Insemination.date)):
        herd[row.animal_id].insems.append(row)
    for row in s.execute(select(m.Calving.animal_id, m.Calving.date).where(m.Calving.animal_id.in_(active))
                         .order_by(m.Calving.date)):
        herd[row.animal_id].calvings.append(row)
    for aid, action, last in s.execute(select(m.VetAction.animal_id, m.VetAction.action, func.max(m.VetAction.date))
                                       .where(m.VetAction.animal_id.in_(active))
                                       .group_by(m.VetAction.animal_id, m.VetAction.action)):
        herd[aid].vet_last[action] = LastAction(last)
    leuk: dict[int, list] = defaultdict(list)
    ever_pos = select(m.VetAction.animal_id).where(m.VetAction.result == "positive")
    for aid, d, res in s.execute(select(m.VetAction.animal_id, m.VetAction.date, m.VetAction.result).where(
            m.VetAction.animal_id.in_(active), m.VetAction.action == reg.LEUKOSIS_ACTION,
            m.VetAction.animal_id.in_(ever_pos))):
        leuk[aid].append((d, res))
    for aid, t in leuk.items():
        st = reg.leukosis_status(t)
        if st.state == "open":  # only unresolved positives count; a later negative closes the case
            herd[aid].positives.append(LastAction(st.positive_date, "positive"))
    today = as_of(s)
    for row in s.execute(select(m.Treatment.animal_id, m.Treatment.milk_release_date).where(
            m.Treatment.animal_id.in_(active), m.Treatment.milk_release_date > today)):
        herd[row.animal_id].treatments.append(row)
    for aid, cnt in s.execute(select(m.DataIssue.animal_id, func.count()).where(
            m.DataIssue.animal_id.in_(active), m.DataIssue.status == "open", m.DataIssue.severity != "info")
            .group_by(m.DataIssue.animal_id)):
        herd[aid].issues = cnt
    return herd


def repro_state(c: Cow, today: date) -> tuple[str, dict]:
    since = c.calvings[-1].date if c.calvings else date.min
    after = [i for i in c.insems if i.date > since]
    preg = next((i for i in reversed(after) if i.preg_result == "pregnant"), None)
    if preg:
        due = preg.date + timedelta(days=r.GESTATION_DAYS)
        return "pregnant", {"insem": preg, "due": due}
    if after and after[-1].preg_result is None:
        return "awaiting_check", {"insem": after[-1]}
    if c.calvings or after:
        return "open", {"since": since}
    return "heifer", {}


def overview(s: Session) -> dict:
    today = as_of(s)
    herd = load_active(s)
    by_group: dict[str, Counter] = defaultdict(Counter)
    totals = Counter()
    for c in herd.values():
        g = c.a.group_code or "none"
        st, _ = repro_state(c, today)
        by_group[g]["total"] += 1
        if c.a.sex == "F" and st in ("pregnant", "open", "awaiting_check"):
            by_group[g][st] += 1
            totals[st] += 1
        if any(t.milk_release_date and t.milk_release_date > today for t in c.treatments):
            by_group[g]["withdrawal"] += 1
            totals["withdrawal"] += 1
        if c.positives:
            by_group[g]["positive"] += 1
            totals["positive"] += 1
        if c.issues:
            by_group[g]["issues"] += 1
            totals["issues"] += 1
        totals[c.a.sex or "?"] += 1
    groups = [{"code": g.code, "name": g.name, "category": g.category, **dict(by_group.get(g.code, Counter()))}
              for g in GROUPS]
    if "none" in by_group:
        groups.append({"code": None, "name": "Группа не указана", "category": "none", **dict(by_group["none"])})
    exits = s.execute(select(m.Disposal.kind, func.count()).where(
        m.Disposal.date > today - timedelta(days=365)).group_by(m.Disposal.kind)).all()
    incomplete = incomplete_animals(s, herd, today, limit=None)
    return {
        "as_of": today,
        "active": len(herd), "females": totals["F"], "males": totals["M"],
        "pregnant": totals["pregnant"], "open": totals["open"], "awaiting_check": totals["awaiting_check"],
        "milk_withdrawal": totals["withdrawal"], "positive_tests": totals["positive"],
        "with_data_issues": totals["issues"], "incomplete_history": len(incomplete),
        "groups": [g for g in groups if g.get("total")],
        "exits_last_year": {k: v for k, v in exits},
    }


def incomplete_animals(s: Session, herd: dict[int, Cow] | None, today: date, limit: int | None = 50) -> list[dict]:
    """Active animals whose history has gaps the farm can fix."""
    herd = herd if herd is not None else load_active(s)
    out = []
    for c in herd.values():
        a = c.a
        gaps = []
        if not a.inzh:
            gaps.append("нет ИНЖ")
        if a.birth_date is None:
            gaps.append("нет даты рождения")
        own = (a.origin or "").startswith("собствен")
        if own and a.mother_id is None:
            gaps.append("неизвестна мать")
        if own and a.sire_code is None:
            gaps.append("неизвестен отец")
        if a.group_code is None:
            gaps.append("не указана группа")
        for rule in r.VET_SCHEDULE:
            last = c.vet_last.get(rule.action)
            _, state = r.vet_status(rule, last.date if last else None, a.birth_date, today)
            if state == "overdue":
                gaps.append(f"пропущено: {rule.short}")
        for cal in c.calvings:
            bought_in_calf = a.arrival_date is not None and (cal.date - a.arrival_date).days < 280
            if cal.date - timedelta(days=300) >= date(2022, 3, 1) and not bought_in_calf and not any(
                    timedelta(days=250) <= cal.date - i.date <= timedelta(days=300) for i in c.insems):
                gaps.append(f"нет осеменения перед отёлом {cal.date:%d.%m.%Y}")
        if gaps:
            out.append({"id": a.id, "inv_no": a.inv_no, "inzh": a.inzh, "name": a.name,
                        "group": group_name(a.group_code), "gaps": gaps})
    out.sort(key=lambda x: (-len(x["gaps"]), x["inv_no"] or 0))
    return out if limit is None else out[:limit]


def withdrawal_list(s: Session) -> dict:
    """Milk tank stop-list: cows whose milk must not go to the common tank today."""
    today = as_of(s)
    stmt = (select(m.Treatment, m.Animal).join(m.Animal, m.Animal.id == m.Treatment.animal_id)
            .where(m.Treatment.milk_release_date > today, m.Animal.status == "active")
            .order_by(m.Treatment.milk_release_date))
    seen: dict[int, dict] = {}
    for t, a in s.execute(stmt):
        row = seen.get(a.id)
        if row is None or t.milk_release_date > row["release"]:
            seen[a.id] = {"id": a.id, "inv_no": a.inv_no, "name": a.name, "group": group_name(a.group_code),
                          "diagnosis": t.diagnosis, "drug": t.drug, "treated": t.date,
                          "release": t.milk_release_date, "days_left": (t.milk_release_date - today).days,
                          "vet": t.vet}
    rows = sorted(seen.values(), key=lambda x: x["release"])
    return {"as_of": today, "count": len(rows), "items": rows}


def tasks(s: Session, horizon_days: int = 7) -> dict:
    """What has to be done on the farm in the next ``horizon_days`` (and what is late)."""
    today = as_of(s)
    end = today + timedelta(days=horizon_days)
    herd = load_active(s)
    bulls = bull_names(s)
    lists: dict[str, list] = {k: [] for k in ("preg_check", "dry_off", "calving", "service", "vet", "withdrawal",
                                              "identify")}
    campaigns: Counter = Counter()

    def who(a: m.Animal) -> dict:
        return {"id": a.id, "inv_no": a.inv_no, "name": a.name, "group": group_name(a.group_code)}

    for c in herd.values():
        a = c.a
        st, info = repro_state(c, today)
        if a.sex == "F":
            if st == "awaiting_check":
                check_from = info["insem"].date + timedelta(days=r.PREG_CHECK_AFTER_DAYS[0])
                if check_from <= end:
                    lists["preg_check"].append({**who(a), "date": check_from, "late": check_from < today,
                                                "detail": f"осеменена {info['insem'].date:%d.%m.%Y}, "
                                                          f"{bulls.get(info['insem'].bull_code, '')}"})
            elif st == "pregnant":
                due = info["due"]
                dry = due - timedelta(days=r.DRY_OFF_BEFORE_CALVING)
                if dry <= end and a.group_code not in ("dry", "maternity") and c.calvings:
                    lists["dry_off"].append({**who(a), "date": dry, "late": dry < today,
                                             "detail": f"ожидаемый отёл {due:%d.%m.%Y}"})
                if due <= today + timedelta(days=21):
                    lists["calving"].append({**who(a), "date": due, "late": due < today,
                                             "detail": f"стельность от {info['insem'].date:%d.%m.%Y}"})
            elif st == "open" and c.calvings:
                ready = c.calvings[-1].date + timedelta(days=r.VOLUNTARY_WAITING_DAYS)
                if ready <= end:
                    lists["service"].append({**who(a), "date": ready, "late": (today - ready).days > 60,
                                             "detail": f"отёл {c.calvings[-1].date:%d.%m.%Y}, "
                                                       f"{(today - c.calvings[-1].date).days} дн. без стельности"})
            elif st == "heifer" and a.birth_date and a.group_code == "heifers_breeding":
                lists["service"].append({**who(a), "date": a.birth_date + timedelta(days=r.FIRST_SERVICE_AGE_DAYS),
                                         "late": False, "detail": "тёлка случного возраста"})
        if not a.inzh and a.birth_date:
            deadline = reg.calf_id_deadline(a.birth_date)
            if deadline <= end:
                lists["identify"].append({**who(a), "date": deadline, "late": deadline < today,
                                          "detail": f"родился {a.birth_date:%d.%m.%Y}, нет бирки (ИНЖ) — "
                                                    f"идентифицировать в ИСЖ"})
        for rule in r.VET_SCHEDULE:
            last = c.vet_last.get(rule.action)
            due, state = r.vet_status(rule, last.date if last else None, a.birth_date, today)
            if state == "overdue":
                lists["vet"].append({**who(a), "date": due, "late": True,
                                     "detail": f"{rule.short}: пропущена кампания {r.campaign_label(rule, due)}"
                                               + (f", последний раз {last.date:%d.%m.%Y}" if last else ", ни разу")})
            elif state == "due":
                campaigns[(rule.short, due)] += 1
        if c.positives:
            p = c.positives[0].date
            due = p + timedelta(days=reg.RETEST_DAYS)
            lists["vet"].append({**who(a), "date": due, "late": due < today,
                                 "detail": f"Лейкоз: положительный РИД {p:%d.%m.%Y} без подтверждения — "
                                           f"уточнить ИФА (п. 1199) или повторить (п. 1200)"})
    lists["withdrawal"] = withdrawal_list(s)["items"]
    for k, v in lists.items():
        if k != "withdrawal":
            v.sort(key=lambda x: x["date"])
    upcoming = [{"action": action, "month": f"{r.MONTHS_RU[d.month]} {d.year}", "starts": d, "heads": cnt}
                for (action, d), cnt in sorted(campaigns.items(), key=lambda x: x[0][1])]
    return {"as_of": today, "horizon_days": horizon_days, "lists": lists,
            "counts": {k: len(v) for k, v in lists.items()}, "campaigns": upcoming}


def search(s: Session, q: str | None, group: str | None, status: str | None, sex: str | None,
           flag: str | None, offset: int, limit: int) -> dict:
    stmt = select(m.Animal)
    exact = []  # an exact number or ИНЖ goes to the top: a collar number is shared over time
    if q:
        q = q.strip()
        digits = "".join(ch for ch in q if ch.isdigit())
        conds = [m.Animal.name.ilike(f"%{q}%")]
        if digits:
            conds.append(m.Animal.inzh.like(f"%{digits}%"))
            if len(digits) <= 5:
                conds.append(m.Animal.inv_no == int(digits))
                exact.append(m.Animal.inv_no != int(digits))
                sub = select(m.InvTenure.animal_id).where(m.InvTenure.inv_no == int(digits))
                conds.append(m.Animal.id.in_(sub))
        from sqlalchemy import or_
        stmt = stmt.where(or_(*conds))
        exact.append(m.Animal.inzh != q.upper())
    if group:
        stmt = stmt.where(m.Animal.group_code == group)
    if status == "active":
        stmt = stmt.where(m.Animal.status == "active")
    elif status == "gone":
        stmt = stmt.where(m.Animal.status != "active")
    if sex:
        stmt = stmt.where(m.Animal.sex == sex)
    if flag == "issues":
        stmt = stmt.where(m.Animal.id.in_(select(m.DataIssue.animal_id).where(
            m.DataIssue.status == "open", m.DataIssue.severity != "info")))
    elif flag == "positive":
        stmt = stmt.where(m.Animal.id.in_([aid for aid, c in load_active(s).items() if c.positives]))
    elif flag == "withdrawal":
        stmt = stmt.where(m.Animal.id.in_(select(m.Treatment.animal_id).where(
            m.Treatment.milk_release_date > as_of(s))))
    total = s.scalar(select(func.count()).select_from(stmt.subquery()))
    rows = s.scalars(stmt.order_by(*exact, m.Animal.status != "active", m.Animal.inv_no, m.Animal.id)
                     .offset(offset).limit(limit)).all()
    bulls = bull_names(s)
    return {"total": total, "items": [{
        "id": a.id, "inv_no": a.inv_no, "inzh": a.inzh, "name": a.name, "sex": a.sex, "breed": a.breed,
        "birth_date": a.birth_date, "group": group_name(a.group_code), "status": a.status,
        "status_label": r.STATUS_LABELS.get(a.status, a.status), "sire": bulls.get(a.sire_code),
        "exit_date": a.exit_date,
    } for a in rows]}


def campaign_list(s: Session, action: str) -> dict:
    """Animals that should be in the current (or a missed) campaign for ``action``:
    the vet's sheet for the day, grouped as the herd is housed."""
    rule = r.VET_RULE_BY_ACTION.get(action)
    if rule is None:
        raise ValueError(action)
    today = as_of(s)
    items = []
    for c in load_active(s).values():
        a = c.a
        if not a.inzh:  # no ear tag: the act cannot be filed, it is in the identification list
            continue
        last = c.vet_last.get(action)
        due, state = r.vet_status(rule, last.date if last else None, a.birth_date, today)
        if state in ("due", "overdue"):
            items.append({"id": a.id, "inv_no": a.inv_no, "inzh": a.inzh, "name": a.name,
                          "group": group_name(a.group_code), "group_code": a.group_code,
                          "last": last.date if last else None, "state": state, "campaign": due})
    order = {g.code: g.order for g in GROUPS}
    items.sort(key=lambda x: (order.get(x["group_code"], 99), x["inv_no"] or 0))
    return {"action": action, "kind": rule.kind, "as_of": today, "count": len(items), "items": items}


def tag_match(s: Session, text: str) -> dict:
    """Animals whose ИНЖ or collar number fits the digits read off a tag photo, with what to watch."""
    from .tagmatch import match
    tenure: dict[int, list[int]] = defaultdict(list)
    for aid, inv in s.execute(select(m.InvTenure.animal_id, m.InvTenure.inv_no)):
        tenure[aid].append(inv)
    bulls = bull_names(s)
    rows = [{
        "id": a.id, "inv_no": a.inv_no, "inzh": a.inzh, "name": a.name, "sex": a.sex, "breed": a.breed,
        "birth_date": a.birth_date, "group": group_name(a.group_code), "status": a.status,
        "status_label": r.STATUS_LABELS.get(a.status, a.status), "sire": bulls.get(a.sire_code),
        "exit_date": a.exit_date, "tenure": sorted(set(tenure.get(a.id, [])) | ({a.inv_no} if a.inv_no else set())),
    } for a in s.scalars(select(m.Animal))]
    res = match(rows, text)
    ids = [x["id"] for x in res["items"]]
    if ids:
        today = as_of(s)
        stop = set(s.scalars(select(m.Treatment.animal_id).where(
            m.Treatment.animal_id.in_(ids), m.Treatment.milk_release_date > today)))
        herd = load_active(s)
        issues = set(s.scalars(select(m.DataIssue.animal_id).where(
            m.DataIssue.animal_id.in_(ids), m.DataIssue.status == "open", m.DataIssue.severity != "info")))
        for x in res["items"]:
            w = []
            if x["id"] in stop:
                w.append("Стоп-лист: молоко не сдавать")
            c = herd.get(x["id"])
            if c is not None and c.positives:
                w.append("Лейкоз: РИД+ без подтверждения")
            if x["id"] in issues:
                w.append("Есть вопросы к данным")
            x["warnings"] = w
    return res
