"""Scale test: the farm's workbook copied N times (a herd N times larger),
imported and queried. Usage: python -m scripts.scale_test data.xlsx 10"""

from __future__ import annotations

import re
import sys
import tempfile
import time
from pathlib import Path

from fastapi.testclient import TestClient
from sqlalchemy import func, select
from sqlalchemy.orm import sessionmaker

from app import db as dbmod
from app import models as m
from app.db import make_engine
from app.etl import pipeline
from app.etl.source import Row, read_workbook

INV_FIELDS = {"Реестр": ["inv", "mother"], "Осеменения": ["inv"], "Отёлы": ["inv", "calf_inv"],
              "Контрольные дойки": ["inv"], "Перемещения": ["inv"], "Выбытие": ["inv"], "Ветжурнал": ["animal"]}
INZH_FIELDS = {"Реестр": ["inzh", "mother"], "Ветмероприятия": ["inzh"], "Выбытие": ["inzh"]}


def shift_inv(v, k):
    if isinstance(v, (int, float)) and v == v:
        return int(v) + 100000 * k
    if isinstance(v, str) and re.match(r"^\d{3,5}( |$)", v.strip()):
        num, _, rest = v.strip().partition(" ")
        return f"{int(num) + 100000 * k} {rest}".strip()
    return v


def shift_inzh(v, k):
    if isinstance(v, str):
        digits = re.sub(r"\D", "", v)
        if len(digits) == 9:
            return v.replace(digits, f"{(int(digits) + 7919 * k * 1000) % 10**9:09d}")
    return v


def multiply(sheets: dict[str, list[Row]], n: int) -> dict[str, list[Row]]:
    out: dict[str, list[Row]] = {}
    for name, rows in sheets.items():
        if name == "Быки":
            out[name] = rows
            continue
        new = []
        for k in range(n):
            for r in rows:
                vals = dict(r.values)
                for f in INV_FIELDS.get(name, []):
                    vals[f] = shift_inv(vals.get(f), k)
                for f in INZH_FIELDS.get(name, []):
                    vals[f] = shift_inzh(vals.get(f), k)
                new.append(Row(row=r.row, values=vals))
        out[name] = new
    return out


def main(path: str, n: int) -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    base = read_workbook(path)
    sheets = multiply(base, n)
    rows = sum(len(v) for v in sheets.values())
    tmp = Path(tempfile.mkdtemp()) / "scale.db"
    engine = make_engine(f"sqlite:///{tmp.as_posix()}")
    m.Base.metadata.create_all(engine)
    Session = sessionmaker(bind=engine, expire_on_commit=False)
    t0 = time.perf_counter()
    imp = pipeline.Importer(sheets).run()
    t1 = time.perf_counter()
    with Session() as s:
        pipeline.write(s, imp)
        s.add(m.ImportRun(file_name="scale", report=pipeline.build_report(imp, t1 - t0, "scale")))
        s.commit()
        animals = s.scalar(select(func.count()).select_from(m.Animal))
    t2 = time.perf_counter()
    print(f"x{n}: {rows:,} source rows, {animals:,} animals; link {t1 - t0:.1f}s, write {t2 - t1:.1f}s")

    from app.main import app

    def override():
        with Session() as s:
            yield s

    app.dependency_overrides[dbmod.get_session] = override
    c = TestClient(app)
    some = c.get("/api/animals?q=1914").json()["items"][0]["id"]
    for url in ("/api/animals?q=1914", f"/api/animals/{some}", "/api/withdrawal", "/api/herd", "/api/tasks?days=7",
                "/api/analytics", "/api/issues/summary"):
        best = min(_timed(c, url) for _ in range(3))
        print(f"  {url:<28} {best * 1000:7.0f} ms")


def _timed(c, url):
    t = time.perf_counter()
    r = c.get(url)
    assert r.status_code == 200, (url, r.text[:200])
    return time.perf_counter() - t


if __name__ == "__main__":
    main(sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 10)
