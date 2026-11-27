"""Hands-free entry: one spoken (or typed) phrase → a structured record.

"Корова 1914, мастит задняя левая, кобактан три дня"
→ treatment of inv. 1914: mastitis, rear-left quarter, Cobactan 2.5 %,
  40 ml i/m, 3 days, milk withdrawal 1 day.

Dose, route, course and withdrawal are not invented: they are the way this
farm has actually used the drug (most frequent combination in its own vet
journal). The parser is rule-based on purpose: it works offline, gives the
same answer every time and explains what it recognised.
"""

from __future__ import annotations

import re
from collections import Counter
from datetime import timedelta

from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import models as m
from ..etl.normalize import GROUPS, _key, normalize_diagnosis
from .common import as_of

_HUNDREDS = {"сто": 100, "двести": 200, "триста": 300, "четыреста": 400, "пятьсот": 500, "шестьсот": 600, "семьсот": 700,
             "восемьсот": 800, "девятьсот": 900}
_TEENS = {"одиннадцать": 11, "двенадцать": 12, "тринадцать": 13, "четырнадцать": 14, "пятнадцать": 15,
          "шестнадцать": 16, "семнадцать": 17, "восемнадцать": 18, "девятнадцать": 19}
_TENS = {"двадцать": 20, "тридцать": 30, "сорок": 40, "пятьдесят": 50, "шестьдесят": 60, "семьдесят": 70,
         "восемьдесят": 80, "девяносто": 90}
_UNITS = {"один": 1, "одна": 1, "два": 2, "две": 2, "три": 3, "четыре": 4, "пять": 5, "шесть": 6, "семь": 7,
          "восемь": 8, "девять": 9, "десять": 10}

DIAGNOSIS_WORDS = {
    "мастит": "Мастит", "эндометрит": "Эндометрит", "послед": "Задержание последа", "кетоз": "Кетоз",
    "ламинит": "Ламинит", "хромот": "Хромота", "мортелларо": "Болезнь Мортелларо", "язва": "Язва подошвы",
    "пододерматит": "Пододерматит", "гипокальц": "Гипокальциемия", "парез": "Родильный парез",
    "аборт": "Прерывание стельности", "прерывани": "Прерывание стельности",
}
QUARTERS = {("задн", "лев"): "з/л", ("задн", "прав"): "з/п", ("передн", "лев"): "п/л", ("передн", "прав"): "п/п"}
DRUG_ALIASES = {
    "кобактан": "Кобактан 2,5%", "мастиет": "Мастиет форте", "мастиэт": "Мастиет форте", "окситоцин": "Окситоцин",
    "метромакс": "Метромакс", "пропиленгликол": "Пропиленгликоль", "глицерин": "Пропиленгликоль",
    "флунекс": "Флунекс + расчистка", "нитокс": "Расчистка копыт + Нитокс 200", "борглюконат": "Кальция борглюконат 20%",
    "кальци": "Кальция борглюконат 20%", "повязк": "Обработка копыта, повязка",
}
VACCINES = {
    "ящур": "Вакцинация против ящура", "сибирск": "Вакцинация против сибирской язвы", "язв": None,
    "ирт": "Вакцинация против ИРТ, ВД, ПГ-3", "бруцел": "Исследование на бруцеллёз", "туберкул": "Туберкулинизация",
    "лейкоз": "Исследование на лейкоз",
}


def words_to_numbers(text: str) -> str:
    """'тысяча девятьсот четырнадцать' → '1914'; 'три дня' → '3 дня'."""
    tokens = text.split()
    out: list[str] = []
    i = 0
    while i < len(tokens):
        t = tokens[i].casefold().strip(",.")
        if t in ("тысяча", "тысячи", "две") or t in _HUNDREDS or t in _TENS or t in _TEENS or t in _UNITS:
            total, used = 0, 0
            j = i
            if tokens[j].casefold().strip(",.") == "две" and j + 1 < len(tokens) and \
                    tokens[j + 1].casefold().startswith("тысяч"):
                total += 2000
                j += 2
            elif tokens[j].casefold().strip(",.") in ("тысяча", "тысячи"):
                total += 1000
                j += 1
            for table in (_HUNDREDS, _TENS, _TEENS, _UNITS):
                if j < len(tokens) and tokens[j].casefold().strip(",.") in table:
                    total += table[tokens[j].casefold().strip(",.")]
                    j += 1
                    if table is _TEENS:
                        break
            used = j - i
            if used:
                out.append(str(total))
                i = j
                continue
        out.append(tokens[i])
        i += 1
    return " ".join(out)


def drug_catalogue(s: Session) -> dict[str, dict]:
    """How the farm actually uses each drug: the most frequent dose/route/course/withdrawal."""
    combos: dict[str, Counter] = {}
    diag_for: dict[str, Counter] = {}
    for t in s.execute(select(m.Treatment.drug, m.Treatment.dose, m.Treatment.route, m.Treatment.course_days,
                              m.Treatment.milk_withdrawal_days, m.Treatment.diagnosis)):
        if not t.drug:
            continue
        combos.setdefault(t.drug, Counter())[(t.dose, t.route, t.course_days, t.milk_withdrawal_days)] += 1
        diag_for.setdefault(t.drug, Counter())[t.diagnosis] += 1
    out = {}
    for drug, c in combos.items():
        (dose, route, course, wd), n = c.most_common(1)[0]
        out[drug] = {"drug": drug, "dose": dose, "route": route, "course_days": course, "withdrawal_days": wd or 0,
                     "uses": sum(c.values()), "usual_for": diag_for[drug].most_common(1)[0][0]}
    return out


def parse(s: Session, text: str) -> dict:
    raw = text.strip()
    norm = words_to_numbers(raw)
    low = norm.casefold().replace("ё", "е")
    rec: list[str] = []
    today = as_of(s)

    # ----- which animal
    animal = None
    m_inv = re.search(r"(?:инв\w*|номер|№|корова|тел\w*|нетел\w*|бычок)?\s*(\d{3,5})\b", low)
    candidates = []
    if m_inv:
        inv = int(m_inv.group(1))
        a = s.scalars(select(m.Animal).where(m.Animal.inv_no == inv, m.Animal.status == "active")).first()
        if a:
            animal = {"id": a.id, "inv_no": a.inv_no, "name": a.name, "inzh": a.inzh}
            rec.append(f"животное: инв. {inv}")
        else:
            candidates.append(inv)

    # ----- when
    when = today
    if "позавчера" in low:
        when = today - timedelta(days=2)
    elif "вчера" in low:
        when = today - timedelta(days=1)

    # ----- what kind of record
    kind = "treatment"
    if re.search(r"осемен", low):
        kind = "insemination"
    elif re.search(r"перев\w*|в групп", low):
        kind = "movement"
    elif re.search(r"вакцин|привив|исследован|туберкулин|взяли кровь", low):
        kind = "vet_action"

    result: dict = {"text": raw, "normalized": norm, "kind": kind, "animal": animal, "date": when,
                    "unknown_inv": candidates[0] if candidates else None}

    if kind == "treatment":
        diag = next((v for k, v in DIAGNOSIS_WORDS.items() if k in low), None)
        quarter = next((q for (a, b), q in QUARTERS.items() if a in low and b in low), None)
        if diag == "Мастит" and quarter:
            diag_text = f"Мастит ({quarter} четв.)"
        else:
            diag_text = diag
        cat = drug_catalogue(s)
        drug_name = next((v for k, v in DRUG_ALIASES.items() if k in low), None)
        drug = cat.get(drug_name) if drug_name else None
        if drug is None and diag:  # no drug said: the farm's usual drug for this diagnosis
            usual = sorted((d for d in cat.values() if d["usual_for"] == normalize_diagnosis(diag).name),
                           key=lambda d: -d["uses"])
            drug = usual[0] if usual else None
            if drug:
                rec.append(f"препарат не назван — подставлен обычный для диагноза: {drug['drug']}")
        course = None
        m_days = re.search(r"(\d{1,2})\s*(дн|день|дня|суток|сут)", low)
        if m_days:
            course = int(m_days.group(1))
        if diag:
            rec.append(f"диагноз: {diag_text}")
        if drug:
            rec.append(f"препарат: {drug['drug']} ({drug['dose']}, {drug['route']})")
        fields = {
            "diagnosis": diag_text, "drug": drug["drug"] if drug else None, "dose": drug["dose"] if drug else None,
            "route": drug["route"] if drug else None,
            "course_days": course or (drug["course_days"] if drug else 1),
            "withdrawal_days": drug["withdrawal_days"] if drug else 0,
        }
        if course:
            rec.append(f"курс: {course} дн.")
        if fields["withdrawal_days"]:
            release = when + timedelta(days=fields["course_days"] + fields["withdrawal_days"])
            rec.append(f"молоко в стоп-лист до {release:%d.%m.%Y}")
        result["fields"] = fields
        result["missing"] = [k for k, v in (("животное", animal), ("диагноз", diag), ("препарат", drug)) if not v]
    elif kind == "insemination":
        bulls = list(s.scalars(select(m.Bull)))
        bull = next((b for b in bulls if _key(b.name) in _key(low) or b.code.casefold() in low), None)
        result["fields"] = {"bull_code": bull.code if bull else None, "sexed_semen": "сексир" in low,
                            "heat_detection": "синхронизация" if "синхрон" in low else "наблюдение"}
        if bull:
            rec.append(f"бык: {bull.name}")
        result["missing"] = [k for k, v in (("животное", animal), ("бык", bull)) if not v]
    elif kind == "movement":
        group = None
        for g in GROUPS:
            stem = _key(g.name)[:6]
            if stem and stem in _key(low):
                group = g
        if "сухост" in low or "запуск" in low:
            group = next(g for g in GROUPS if g.code == "dry")
        if "госпитал" in low or "лечени" in low:
            group = next(g for g in GROUPS if g.code == "hospital")
        result["fields"] = {"to_group": group.code if group else None, "reason": "запуск" if "запуск" in low else None}
        if group:
            rec.append(f"в группу: {group.name}")
        result["missing"] = [k for k, v in (("животное", animal), ("группа", group)) if not v]
    else:
        action = next((v for k, v in VACCINES.items() if k in low and v), None)
        if action is None and "язв" in low and "сибир" in low:
            action = "Вакцинация против сибирской язвы"
        res = "positive" if re.search(r"положит|плюс", low) else ("negative" if re.search(r"отриц|минус", low) else None)
        result["fields"] = {"action": action, "result": res}
        if action:
            rec.append(f"мероприятие: {action}")
        result["missing"] = [k for k, v in (("животное", animal), ("мероприятие", action)) if not v]
    result["recognized"] = rec
    return result


__all__ = ["parse", "words_to_numbers", "drug_catalogue"]
