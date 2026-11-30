"""Replace the farm's identifying data in a static export before it goes public.

    python -X utf8 -m scripts.anonymize_static ../frontend/dist-static/api

- ИНЖ (state ID) → a stable pseudonym KZT + 9 digits, same animal → same number in every file,
  so search, passports and tag scan keep working.
- Staff surnames → invented ones.
Cow nicknames, inventory numbers, dates and measurements stay: they carry no personal data
and the jury tour relies on them.
"""

from __future__ import annotations

import hashlib
import re
import sys
from pathlib import Path

STAFF = {
    "Ковальчук А.В.": "Петренко А.В.", "Жумабаев Е.К.": "Касымов Е.К.", "Нурланова Д.": "Бекова Д.",
    "Иванова Т.": "Смирнова Т.", "Сейткали Н.": "Оспанов Н.", "Ахметова А.": "Даулетова А.",
    "Ахметов Б.": "Даулетов Б.",
}
INZH = re.compile(r"(?i)\bkz\s?t\s?(\d(?: ?\d){8})(?!\d)|\bT(\d{9})\b")


def fake(digits: str) -> str:
    h = int(hashlib.sha256(("boviid-demo:" + digits).encode()).hexdigest(), 16)
    return f"{900000000 + h % 99999999:09d}"  # 9xxxxxxxx: never a real number range of the source


def anonymize_text(t: str) -> str:
    def sub(mt: re.Match) -> str:
        d = re.sub(r"\D", "", mt.group(1) or mt.group(2))
        return "KZT" + fake(d) if len(d) == 9 else mt.group(0)

    t = INZH.sub(sub, t)
    for real, alias in STAFF.items():
        t = t.replace(real, alias)
    return t


def main(api: Path) -> None:
    n = 0
    site = api.parent
    for f in [*api.glob("*.json"), *site.glob("assets/*.js"), site / "index.html"]:
        t = f.read_text("utf-8")
        a = anonymize_text(t)
        if a != t:
            f.write_text(a, "utf-8")
            n += 1
    print(f"anonymized {n} files")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
