"""Farm rules. The intervals are not textbook guesses: they are the medians the
farm actually follows, measured on its own 2022–2026 records (see README)."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, timedelta


@dataclass(frozen=True)
class VetRule:
    action: str                 # as written in the vet service acts
    short: str
    kind: str                   # vaccination | test
    every_days: int             # observed median interval
    from_age_days: int          # youngest age at which the farm includes an animal
    campaign_months: tuple[int, ...]  # the farm runs herd-wide campaigns in these months


# Measured on the farm's 2022–2026 acts: e.g. tuberculin testing — 1006 head in
# October 2026, 916 in April 2026; leukosis — every November.
VET_SCHEDULE: tuple[VetRule, ...] = (
    VetRule("Вакцинация против ящура", "Ящур", "vaccination", 182, 120, (3, 9)),
    VetRule("Исследование на бруцеллёз", "Бруцеллёз", "test", 182, 60, (4, 10)),
    VetRule("Туберкулинизация", "Туберкулёз", "test", 182, 60, (4, 10)),
    VetRule("Исследование на лейкоз", "Лейкоз", "test", 365, 730, (11,)),  # с 24 мес.: Ветправила РК, п. 1198
    VetRule("Вакцинация против сибирской язвы", "Сибирская язва", "vaccination", 365, 90, (5,)),
    VetRule("Вакцинация против ИРТ, ВД, ПГ-3", "ИРТ, ВД, ПГ-3", "vaccination", 365, 180, (8,)),
)
VET_RULE_BY_ACTION = {r.action: r for r in VET_SCHEDULE}
CAMPAIGN_SLACK_DAYS = 45  # a repeat counts if done up to this many days before the nominal interval

MONTHS_RU = ("", "январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь",
             "октябрь", "ноябрь", "декабрь")


def _campaign_start(rule: VetRule, not_before: date) -> date:
    """First campaign month that starts on/after the month of ``not_before``."""
    y, mth = not_before.year, not_before.month
    for _ in range(25):
        if mth in rule.campaign_months:
            return date(y, mth, 1)
        mth += 1
        if mth == 13:
            y, mth = y + 1, 1
    return not_before


def _month_end(d: date) -> date:
    nxt = date(d.year + (d.month == 12), d.month % 12 + 1, 1)
    return nxt - timedelta(days=1)


def vet_status(rule: VetRule, last: date | None, birth: date | None, today: date) -> tuple[date | None, str]:
    """(campaign in which the animal is due, state). State: ``ok`` | ``due`` (campaign
    is this month or next) | ``overdue`` (a campaign it was eligible for has passed
    without a record)."""
    if birth is None and last is None:
        return None, "ok"
    eligible = birth + timedelta(days=rule.from_age_days) if birth else date.min
    if last is not None:
        eligible = max(eligible, last + timedelta(days=rule.every_days - CAMPAIGN_SLACK_DAYS))
    due = _campaign_start(rule, eligible)
    if _month_end(due) < today:
        return due, "overdue"
    if due <= today + timedelta(days=31):
        return due, "due"
    return due, "ok"


def campaign_label(rule: VetRule, due: date) -> str:
    return f"{MONTHS_RU[due.month]} {due.year}"


GESTATION_DAYS = 280          # observed: 279.8
PREG_CHECK_AFTER_DAYS = (30, 40)
DRY_OFF_BEFORE_CALVING = 60   # observed: 60.3
FIRST_SERVICE_AGE_DAYS = 450  # heifers are served from ~15 months (observed first service: 19 months)
VOLUNTARY_WAITING_DAYS = 50   # after calving, before the cow is served again
SCC_ALERT_K = 400             # somatic cells, thousand/ml: subclinical mastitis threshold

STATUS_LABELS = {
    "active": "в стаде", "sold": "продано", "culled": "выбраковано", "died": "пало", "left": "выбыло",
}


def age_label(birth: date | None, on: date) -> str | None:
    if birth is None:
        return None
    months = (on.year - birth.year) * 12 + on.month - birth.month - (on.day < birth.day)
    if months < 1:
        return f"{(on - birth).days} дн."
    years, months = divmod(months, 12)
    parts = []
    if years:
        parts.append(f"{years} г.")
    if months:
        parts.append(f"{months} мес.")
    return " ".join(parts)


def inbreeding_relation(bull: str | None, sire: str | None, maternal_grandsire: str | None,
                        dam_maternal_grandsire: str | None = None) -> str | None:
    """Close relation between the chosen bull and the cow, from the farm's own pedigree."""
    if not bull:
        return None
    if bull == sire:
        return "бык — отец коровы"
    if bull == maternal_grandsire:
        return "бык — дед коровы по матери"
    if bull == dam_maternal_grandsire:
        return "бык — прадед коровы по матери"
    return None
