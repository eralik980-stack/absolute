"""Pure normalisation functions for the farm's legacy spreadsheets.

Every service on the farm writes the same thing in its own way: four ИНЖ
formats, three date formats, 44 spellings of 11 bulls, 19 spellings of
14 groups. Each function here takes one raw cell and returns a canonical
value (or None when the cell carries nothing usable). They never raise on
bad input, so the importer can record a data-quality issue instead of
crashing.
"""

from __future__ import annotations

import math
import re
from dataclasses import dataclass
from datetime import date, datetime

# --------------------------------------------------------------------------- #
# generic helpers
# --------------------------------------------------------------------------- #


def is_blank(value: object) -> bool:
    if value is None:
        return True
    if isinstance(value, float) and math.isnan(value):
        return True
    if isinstance(value, str) and value.strip() in ("", "nan", "NaN", "None"):
        return True
    try:  # pandas NaT
        import pandas as pd

        if value is pd.NaT:
            return True
    except ImportError:  # pragma: no cover
        pass
    return False


def _key(text: str) -> str:
    """Comparison key: lower case, ё→е, letters and digits only."""
    text = text.casefold().replace("ё", "е")
    return re.sub(r"[^0-9a-zа-яәіңғүұқөһ]", "", text)


# --------------------------------------------------------------------------- #
# identifiers
# --------------------------------------------------------------------------- #

INZH_RE = re.compile(r"^KZT\d{9}$")


def normalize_inzh(value: object) -> str | None:
    """ИНЖ (ear tag id, RK rules) → ``KZT#########``.

    Seen in the data: ``KZT146509510``, ``T146509510``, ``KZ T1 46509510``,
    ``kzt146509510``. All carry the same nine digits.
    """
    if is_blank(value):
        return None
    digits = re.sub(r"\D", "", str(value))
    if len(digits) != 9:
        return None
    return f"KZT{digits}"


def normalize_inv(value: object) -> int | None:
    """Inventory (collar / milking system) number → int."""
    if is_blank(value):
        return None
    if isinstance(value, (int, float)):
        return int(value)
    m = re.match(r"^\s*(\d{3,6})(?:\.0)?\s*$", str(value))
    return int(m.group(1)) if m else None


# --------------------------------------------------------------------------- #
# dates and numbers
# --------------------------------------------------------------------------- #

_DATE_FORMATS = ("%d.%m.%Y", "%d.%m.%y", "%d/%m/%Y", "%Y-%m-%d", "%Y-%m-%d %H:%M:%S")


def parse_date(value: object) -> date | None:
    """Excel dates arrive as datetimes or as text in three day-first formats."""
    if is_blank(value):
        return None
    if isinstance(value, datetime):
        return value.date()
    if isinstance(value, date):
        return value
    if hasattr(value, "to_pydatetime"):  # pandas Timestamp
        return value.to_pydatetime().date()
    text = str(value).strip()
    for fmt in _DATE_FORMATS:
        try:
            return datetime.strptime(text, fmt).date()
        except ValueError:
            continue
    return None


def parse_float(value: object) -> float | None:
    """Numbers, including the milking-system export's ``24,8`` decimal commas."""
    if is_blank(value):
        return None
    if isinstance(value, (int, float)):
        return float(value)
    text = str(value).strip().replace(" ", "").replace(",", ".")
    try:
        return float(text)
    except ValueError:
        return None


def parse_int(value: object) -> int | None:
    number = parse_float(value)
    return None if number is None else int(round(number))


# --------------------------------------------------------------------------- #
# dictionaries
# --------------------------------------------------------------------------- #

SEX_FEMALE = "F"
SEX_MALE = "M"

_SEX = {"телка": SEX_FEMALE, "т": SEX_FEMALE, "телочка": SEX_FEMALE, "корова": SEX_FEMALE,
        "бычок": SEX_MALE, "б": SEX_MALE, "бык": SEX_MALE}


def normalize_sex(value: object) -> str | None:
    if is_blank(value):
        return None
    return _SEX.get(_key(str(value)))


@dataclass(frozen=True)
class GroupDef:
    code: str
    name: str
    category: str  # calves | heifers | in_calf | maternity | milking | dry | hospital | quarantine
    order: int


GROUPS: tuple[GroupDef, ...] = (
    GroupDef("quarantine", "Карантин", "quarantine", 0),
    GroupDef("prophylactic", "Профилакторий", "calves", 1),
    GroupDef("calves_0_3", "Телята до 3 мес", "calves", 2),
    GroupDef("heifers_3_6", "Тёлки 3–6 мес", "heifers", 3),
    GroupDef("heifers_6_12", "Тёлки 6–12 мес", "heifers", 4),
    GroupDef("heifers_breeding", "Тёлки случного возраста", "heifers", 5),
    GroupDef("in_calf_heifers", "Нетели", "in_calf", 6),
    GroupDef("maternity", "Родильное", "maternity", 7),
    GroupDef("fresh", "Новотельные", "milking", 8),
    GroupDef("peak", "Раздой", "milking", 9),
    GroupDef("milking_1", "Дойное 1", "milking", 10),
    GroupDef("milking_2", "Дойное 2", "milking", 11),
    GroupDef("dry", "Сухостой", "dry", 12),
    GroupDef("hospital", "Госпиталь", "hospital", 13),
)
GROUP_BY_CODE = {g.code: g for g in GROUPS}

_GROUP_ALIASES = {
    "карантин": "quarantine",
    "профилакторий": "prophylactic",
    "телятадо3мес": "calves_0_3",
    "телки36мес": "heifers_3_6",
    "телки612мес": "heifers_6_12",
    "телкислучноговозраста": "heifers_breeding",
    "нетели": "in_calf_heifers",
    "родильное": "maternity",
    "новотельные": "fresh",
    "раздой": "peak",
    "дойное1": "milking_1",
    "дойнаягр1": "milking_1",
    "дойн1": "milking_1",
    "дойное2": "milking_2",
    "дойнаягр2": "milking_2",
    "дойн2": "milking_2",
    "сухостой": "dry",
    "сухостойные": "dry",
    "госпиталь": "hospital",
}


def normalize_group(value: object) -> str | None:
    """Group name → group code (``Дойная гр. 1`` / ``дойн.1`` → ``milking_1``)."""
    if is_blank(value):
        return None
    return _GROUP_ALIASES.get(_key(str(value)))


_BREEDS = {
    "голштинская": "Голштинская",
    "голшт": "Голштинская",
    "голштинофризская": "Голштинская",
    "чернопестрая": "Чёрно-пёстрая",
    "чернопестр": "Чёрно-пёстрая",
    "чп": "Чёрно-пёстрая",
    "ангусxголшт": "Помесь ангус × голштинская",
    "ангусхголшт": "Помесь ангус × голштинская",
    "помесьангус": "Помесь ангус × голштинская",
    "помесь": "Помесь",
}


def normalize_breed(value: object) -> str | None:
    if is_blank(value):
        return None
    return _BREEDS.get(_key(str(value)), str(value).strip())


# status of an animal in the register; refined later from the disposal acts
STATUS_ACTIVE = "active"
STATUS_SOLD = "sold"
STATUS_CULLED = "culled"
STATUS_DIED = "died"
STATUS_LEFT = "left"  # left the herd, reason not recorded in the register

_STATUS = {
    "встаде": STATUS_ACTIVE,
    "продан": STATUS_SOLD,
    "продана": STATUS_SOLD,
    "выбракована": STATUS_CULLED,
    "выбракован": STATUS_CULLED,
    "погибла": STATUS_DIED,
    "погиб": STATUS_DIED,
    "выбыл": STATUS_LEFT,
    "выбыла": STATUS_LEFT,
}


def normalize_status(value: object) -> str | None:
    if is_blank(value):
        return None
    return _STATUS.get(_key(str(value)))


_DISPOSAL_KIND = {
    "продажа": ("sale", STATUS_SOLD),
    "продажанаплемя": ("breeding_sale", STATUS_SOLD),
    "выбраковкапродажа": ("cull_sale", STATUS_CULLED),
    "вынужденнаявыбраковка": ("forced_cull", STATUS_CULLED),
    "гибель": ("death", STATUS_DIED),
}


def normalize_disposal_kind(value: object) -> tuple[str, str] | None:
    """Disposal act kind → (kind code, resulting animal status)."""
    if is_blank(value):
        return None
    return _DISPOSAL_KIND.get(_key(str(value)))


@dataclass(frozen=True)
class Diagnosis:
    name: str
    category: str  # mastitis | reproductive | metabolic | hoof | other
    detail: str | None = None


_QUARTERS = {"зл": "задняя левая", "зп": "задняя правая", "пл": "передняя левая", "пп": "передняя правая"}


def normalize_diagnosis(value: object) -> Diagnosis | None:
    if is_blank(value):
        return None
    raw = str(value).strip()
    k = _key(raw)
    if "мастит" in k:
        q = re.search(r"\(([зп])/([лп])", raw.casefold())
        detail = _QUARTERS.get(q.group(1) + q.group(2)) if q else None
        return Diagnosis("Мастит", "mastitis", detail and f"четверть: {detail}")
    if "эндометрит" in k:
        detail = "послеродовой" if "послерод" in k else ("острый" if "остр" in k else None)
        return Diagnosis("Эндометрит", "reproductive", detail)
    if "кетоз" in k:
        return Diagnosis("Кетоз", "metabolic", "субклинический" if "субклин" in k else None)
    if "последа" in k:
        return Diagnosis("Задержание последа", "reproductive")
    if "прерываниестельности" in k:
        return Diagnosis("Прерывание стельности", "reproductive")
    if "гипокальциемия" in k:
        return Diagnosis("Гипокальциемия", "metabolic")
    if "родильныйпарез" in k:
        return Diagnosis("Родильный парез", "metabolic")
    for hoof in ("Пододерматит", "Ламинит", "Болезнь Мортелларо", "Язва подошвы", "Хромота"):
        if _key(hoof) in k:
            return Diagnosis(hoof, "hoof")
    return Diagnosis(raw[:1].upper() + raw[1:], "other")


def normalize_test_result(value: object) -> str | None:
    """Lab result of a planned test: ``отр.``/``отр``/``-``/``отрицательно`` → negative."""
    if is_blank(value):
        return None
    k = _key(str(value))
    if k in ("", "отр", "отрицательно", "отрицат") or str(value).strip() == "-":
        return "negative"
    if k in ("пол", "положительно", "положит"):
        return "positive"
    return None


_CALVING_EASE = {"легкий": "easy", "спомощью": "assisted", "тяжелый": "difficult"}


def normalize_calving_ease(value: object) -> str | None:
    if is_blank(value):
        return None
    return _CALVING_EASE.get(_key(str(value)))


def parse_calving_note(value: object) -> dict[str, bool]:
    """``двойня, телёнок не выжил, задерж. последа`` → flags."""
    k = "" if is_blank(value) else _key(str(value))
    return {
        "twins": "двойня" in k,
        "calf_died": "невыжил" in k,
        "retained_placenta": "последа" in k,
    }


_PREG_RESULT = {"стельная": "pregnant", "яловая": "open"}


def normalize_pregnancy(value: object) -> str | None:
    if is_blank(value):
        return None
    return _PREG_RESULT.get(_key(str(value)))


def normalize_yes(value: object) -> bool:
    return not is_blank(value) and _key(str(value)) in ("да", "yes", "1", "true")


# --------------------------------------------------------------------------- #
# bulls
# --------------------------------------------------------------------------- #

BULL_CODE_RE = re.compile(r"(\d{3}HO\d{5}|KZ-[A-Z]{2}-\d{4})", re.IGNORECASE)


class BullMatcher:
    """Resolves the many spellings of a sire to the bull catalogue code.

    ``Gerold``, ``GEROLD``, ``276HO00961``, ``Gerold (276HO00961)`` → ``276HO00961``.
    """

    def __init__(self, bulls: list[tuple[str, str]]):
        self._codes = {code.upper(): code for code, _ in bulls}
        self._names = {_key(name): code for code, name in bulls}

    def match(self, value: object) -> str | None:
        if is_blank(value):
            return None
        text = str(value)
        m = BULL_CODE_RE.search(text)
        if m and m.group(1).upper() in self._codes:
            return self._codes[m.group(1).upper()]
        name_part = re.sub(r"\(.*?\)", "", BULL_CODE_RE.sub("", text))
        return self._names.get(_key(name_part))


# --------------------------------------------------------------------------- #
# free-text animal reference in the vet journal
# --------------------------------------------------------------------------- #

_VET_REF_RE = re.compile(r"^\s*(\d{3,6})\s+(.+?)\s*$")


def split_animal_ref(value: object) -> tuple[int | None, str | None]:
    """Vet journal "Животное": ``1034`` | ``1034 Liesl`` | ``Berta`` → (inv, name)."""
    if is_blank(value):
        return None, None
    if isinstance(value, (int, float)):
        return int(value), None
    text = str(value).strip()
    inv = normalize_inv(text)
    if inv is not None:
        return inv, None
    m = _VET_REF_RE.match(text)
    if m:
        return int(m.group(1)), m.group(2)
    return None, text


def name_key(value: object) -> str | None:
    return None if is_blank(value) else _key(str(value))
