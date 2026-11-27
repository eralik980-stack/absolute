"""Reading the legacy workbook into plain row dictionaries.

Column names are matched loosely (case, ё/е, punctuation) so a re-exported
file with slightly different headers still loads. Each row keeps the Excel
row number so every imported fact can point back to its origin.
"""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import BinaryIO

import pandas as pd

from .normalize import _key

# sheet -> {field: header as written by the farm}
SHEETS: dict[str, dict[str, str]] = {
    "Реестр": {
        "inv": "Инв. №", "inzh": "ИНЖ", "name": "Кличка", "sex": "Пол", "breed": "Порода",
        "birth": "Дата рождения", "mother": "Мать", "sire": "Отец", "origin": "Происхождение",
        "country_id": "Номер страны происхождения", "arrival": "Дата поступления",
        "group": "Группа", "status": "Статус", "note": "Примечание",
    },
    "Осеменения": {
        "date": "Дата", "inv": "Инв. №", "bull": "Бык", "sexed": "Семя с заданным полом",
        "technician": "Техник", "heat": "Как выявили готовность", "us_date": "Дата УЗИ",
        "us_result": "Результат УЗИ",
    },
    "Отёлы": {
        "date": "Дата отёла", "inv": "Инв. № коровы", "lactation": "№ лактации", "ease": "Ход отёла",
        "calf_sex": "Пол телёнка", "calf_weight": "Вес телёнка, кг", "calf_inv": "Инв. № телёнка",
        "note": "Примечание",
    },
    "Контрольные дойки": {
        "inv": "Animal ID", "date": "Test date", "milk": "Milk (kg)", "fat": "Fat (%)",
        "protein": "Protein (%)", "scc": "SCC (x1000/ml)", "dim": "DIM",
    },
    "Ветжурнал": {
        "date": "Дата", "animal": "Животное", "diagnosis": "Диагноз", "drug": "Препарат",
        "dose": "Доза", "route": "Способ введения", "course": "Курс, дн.",
        "withdrawal": "Ожидание по молоку, дн.", "vet": "Ветврач",
    },
    "Ветмероприятия": {
        "date": "Дата", "inzh": "ИНЖ", "action": "Мероприятие", "method": "Препарат / метод",
        "batch": "Серия", "result": "Результат",
    },
    "Перемещения": {
        "date": "Дата", "inv": "Инв. №", "from": "Откуда", "to": "Куда", "reason": "Основание",
    },
    "Выбытие": {
        "date": "Дата", "inzh": "ИНЖ", "inv": "Инв. №", "kind": "Вид выбытия", "reason": "Причина",
        "weight": "Живой вес, кг", "act": "Акт №",
    },
    "Быки": {
        "code": "Код", "name": "Кличка", "breed": "Порода", "supplier": "Поставщик", "country": "Страна",
    },
}


class SourceError(ValueError):
    """The workbook is missing a sheet or a column the importer needs."""


@dataclass
class Row:
    row: int  # Excel row number (header is row 1)
    values: dict[str, object]

    def __getitem__(self, field: str) -> object:
        return self.values.get(field)


def read_workbook(src: str | Path | BinaryIO) -> dict[str, list[Row]]:
    frames = pd.read_excel(src, sheet_name=None, dtype=object)
    by_key = {_key(name): frame for name, frame in frames.items()}
    out: dict[str, list[Row]] = {}
    for sheet, fields in SHEETS.items():
        frame = by_key.get(_key(sheet))
        if frame is None:
            raise SourceError(f"В файле нет листа «{sheet}»")
        headers = {_key(str(c)): c for c in frame.columns}
        mapping: dict[str, str] = {}
        missing = []
        for field, header in fields.items():
            col = headers.get(_key(header))
            if col is None:
                missing.append(header)
            else:
                mapping[field] = col
        if missing:
            raise SourceError(f"На листе «{sheet}» нет столбцов: {', '.join(missing)}")
        rows: list[Row] = []
        for idx, record in enumerate(frame.to_dict("records")):
            values = {field: record[col] for field, col in mapping.items()}
            if all(v is None or (isinstance(v, float) and v != v) for v in values.values()):
                continue
            rows.append(Row(row=idx + 2, values=values))
        out[sheet] = rows
    return out
