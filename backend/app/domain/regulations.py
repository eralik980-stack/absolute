"""Requirements of Kazakhstan law that BoviID checks, with the clause they come from.

Sources (texts checked 28.11.2026 on zakon.uchet.kz; re-check on adilet.zan.kz before a pilot):
* Ветеринарные (ветеринарно-санитарные) правила, приказ МСХ РК от 29.06.2015 № 7-1/587
  (adilet.zan.kz, V1500011940), глава о лейкозе крупного рогатого скота, пп. 1198–1220.
* Правила идентификации сельскохозяйственных животных, приказ МСХ РК от 30.01.2015 № 7-1/68
  (adilet.zan.kz, V1500011127), в редакции приказа от 20.04.2026 № 151.

The app reminds and explains; decisions (diagnosis, slaughter, restrictions) stay with the
state veterinary inspector, as the rules say.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, timedelta

VET_RULES = "Ветеринарные (ветеринарно-санитарные) правила РК"
ID_RULES = "Правила идентификации сельскохозяйственных животных РК"


@dataclass(frozen=True)
class Clause:
    doc: str
    point: str
    text: str

    @property
    def ref(self) -> str:
        return f"{self.doc}, п. {self.point}"


LEUKOSIS_ANNUAL = Clause(VET_RULES, "1198", "в благополучных хозяйствах исследование в РИД один раз в год с 24 месяцев")
LEUKOSIS_CONFIRM = Clause(VET_RULES, "1199", "положительный РИД уточняют в ИФА, положительный ИФА — гематологическими методами")
LEUKOSIS_RETEST = Clause(VET_RULES, "1200", "при отрицательной гематологии животное исследуют повторно через шесть месяцев")
LEUKOSIS_SLAUGHTER = Clause(VET_RULES, "1202", "положительно реагирующих изолируют и не позднее 15 календарных дней направляют на санитарный убой")
LEUKOSIS_SALE = Clause(VET_RULES, "1215", "реализация разрешена, если за 30 дней до неё получен отрицательный результат РИД или ИФА")
LEUKOSIS_MILK = Clause(VET_RULES, "1218", "в неблагополучном хозяйстве молоко больных коров не сдают на переработку")
CALF_ID = Clause(ID_RULES, "2", "телят идентифицируют не позднее 14 рабочих дней по истечении 7 дней со дня рождения")
LOST_TAG = Clause(ID_RULES, "29", "при утере бирки животное изолируют до сверки номеров с ветпаспортами и базой данных")

ALL = (LEUKOSIS_ANNUAL, LEUKOSIS_CONFIRM, LEUKOSIS_RETEST, LEUKOSIS_SLAUGHTER, LEUKOSIS_SALE, LEUKOSIS_MILK,
       CALF_ID, LOST_TAG)

LEUKOSIS_ACTION = "Исследование на лейкоз"
RETEST_DAYS = 183
SALE_TEST_DAYS = 30


def add_working_days(start: date, days: int) -> date:
    """Calendar → working days (Mon–Fri). Public holidays are not counted; the deadline
    is therefore the earliest possible one, which is the safe side for a reminder."""
    d = start
    left = days
    while left > 0:
        d += timedelta(days=1)
        if d.weekday() < 5:
            left -= 1
    return d


def calf_id_deadline(birth: date) -> date:
    return add_working_days(birth + timedelta(days=7), 14)


@dataclass
class LeukosisStatus:
    state: str               # none | negative | open | cleared
    last_date: date | None
    positive_date: date | None = None
    retest_due: date | None = None
    retested_after_days: int | None = None

    def flag(self, today: date) -> dict | None:
        if self.state == "open":
            overdue = self.retest_due and self.retest_due < today
            return {
                "level": "critical", "code": "leukosis_open",
                "text": (f"Лейкоз: положительный РИД {self.positive_date:%d.%m.%Y}, подтверждения и повторного "
                         f"исследования в учёте нет. По правилам диагноз уточняют ИФА и гематологией "
                         f"(п. 1199); при подтверждении — изоляция и санубой не позднее 15 дней (п. 1202), "
                         f"иначе повторное исследование через 6 месяцев (п. 1200) — "
                         + (f"срок прошёл {self.retest_due:%d.%m.%Y}." if overdue
                            else f"до {self.retest_due:%d.%m.%Y}.")),
                "refs": [LEUKOSIS_CONFIRM.ref, LEUKOSIS_SLAUGHTER.ref, LEUKOSIS_RETEST.ref],
            }
        if self.state == "cleared":
            late = (self.retested_after_days or 0) > RETEST_DAYS + 30
            return {
                "level": "warning" if late else "info", "code": "leukosis_cleared",
                "text": (f"Лейкоз: положительный РИД {self.positive_date:%d.%m.%Y}, повторно отрицательно "
                         f"{self.last_date:%d.%m.%Y}"
                         + (f" — через {self.retested_after_days // 30} мес. вместо 6 (п. 1200)." if late else ".")),
                "refs": [LEUKOSIS_RETEST.ref],
            }
        return None


def leukosis_status(tests: list[tuple[date, str | None]]) -> LeukosisStatus:
    """``tests`` — (date, result) of leukosis tests of one animal, any order."""
    tests = sorted(tests)
    if not tests:
        return LeukosisStatus("none", None)
    last_d, last_r = tests[-1]
    positives = [d for d, res in tests if res == "positive"]
    if last_r == "positive":
        return LeukosisStatus("open", last_d, last_d, last_d + timedelta(days=RETEST_DAYS))
    if positives:
        p = positives[-1]
        return LeukosisStatus("cleared", last_d, p, None, (last_d - p).days)
    return LeukosisStatus("negative", last_d)


def sale_readiness(tests: list[tuple[date, str | None]], on: date) -> dict:
    """п. 1215: may the animal be sold on ``on`` as far as leukosis is concerned?"""
    st = leukosis_status(tests)
    if st.state == "open":
        return {"ok": False, "text": "Продажа невозможна: открытый положительный результат по лейкозу.",
                "ref": LEUKOSIS_SLAUGHTER.ref}
    if st.last_date and (on - st.last_date).days <= SALE_TEST_DAYS and st.state in ("negative", "cleared"):
        return {"ok": True, "text": f"Исследование на лейкоз {st.last_date:%d.%m.%Y} — отрицательно, "
                                    f"в пределах 30 дней.", "ref": LEUKOSIS_SALE.ref}
    last = f"последнее — {st.last_date:%d.%m.%Y}" if st.last_date else "исследований нет"
    return {"ok": False, "text": f"Перед продажей нужно исследование на лейкоз (РИД или ИФА) не ранее чем за 30 дней; "
                                 f"{last}.", "ref": LEUKOSIS_SALE.ref}
