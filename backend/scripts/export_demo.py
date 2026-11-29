"""Export a read-only snapshot of the API for the serverless demo build.

Usage (from backend/):  python -m scripts.export_demo ../frontend/dist-demo/api

The demo frontend (VITE_DEMO=1) reads these JSON files instead of calling the
server, so the jury link works with no backend at all. Every file is produced
by the real API from the real database, so the demo never drifts from the code.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path
from urllib.parse import quote

from fastapi.testclient import TestClient

from app.auth import USERS
from app.main import app

ACTIONS = ["Исследование на лейкоз", "Туберкулинизация", "Исследование на бруцеллёз", "Вакцинация против ящура",
           "Вакцинация против сибирской язвы", "Вакцинация против ИРТ, ВД, ПГ-3"]
VOICE = ["Корова 1914, мастит задняя левая, кобактан три дня", "Две тысячи двести шестьдесят три, ламинит",
         "1806 исследование на лейкоз отрицательно", "Осеменили 2451 быком Тайбурыл", "1225 перевести в сухостой, запуск"]
CHUNK = 100  # passports per file


def main(out: Path) -> None:
    out.mkdir(parents=True, exist_ok=True)
    c = TestClient(app)
    hdr = {"X-User": next(iter(USERS))}

    def get(url: str):
        r = c.get(url, headers=hdr)
        r.raise_for_status()
        return r.json()

    def dump(name: str, data) -> None:
        (out / name).write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    urls = ["/api/meta", "/api/herd", "/api/analytics", "/api/mastitis-watch", "/api/withdrawal",
            "/api/issues/summary", "/api/import/report", "/api/herd/incomplete?limit=40", "/api/audit?limit=30"]
    urls += [f"/api/tasks?days={d}" for d in (1, 7, 14, 30)]
    urls += [f"/api/campaign?action={quote(a)}" for a in ACTIONS]
    codes = [""] + [x["code"] for x in get("/api/issues/summary")]
    for code in codes:
        for st in ("open", "resolved"):
            urls.append(f"/api/issues?code={code}&status={st}&limit=30")

    fixed: dict[str, str] = {}
    for i, u in enumerate(dict.fromkeys(urls)):
        name = f"r{i}.json"
        dump(name, get(u))
        fixed[u] = name
    for key in USERS:
        r = c.get("/api/me", headers={"X-User": key})
        dump(f"me-{key}.json", r.json())

    # Herd list with the extra fields the browser needs to filter like the server does.
    flags = {f: {a["id"] for a in get(f"/api/animals?status=all&flag={f}&limit=500&offset=0")["items"]}
             for f in ("issues", "positive", "withdrawal")}
    animals, off = [], 0
    while True:
        page = get(f"/api/animals?status=all&limit=500&offset={off}")
        animals += page["items"]
        off += 500
        if off >= page["total"]:
            break
    group_of = {}
    for g in get("/api/meta")["groups"]:
        for x in get(f"/api/animals?status=all&group={g['code']}&limit=500&offset=0")["items"]:
            group_of[x["id"]] = g["code"]
    for a in animals:
        a["flags"] = [f for f, ids in flags.items() if a["id"] in ids]
        a["group_code"] = group_of.get(a["id"])
    dump("animals.json", animals)

    chunks: dict[int, dict] = {}
    for a in animals:
        p = get(f"/api/animals/{a['id']}")
        p["_bull_check"] = get(f"/api/animals/{a['id']}/bull-check")
        chunks.setdefault(a["id"] // CHUNK, {})[a["id"]] = p
    for k, v in chunks.items():
        dump(f"p{k}.json", v)

    voice = {}
    for t in VOICE:
        r = c.post("/api/voice/parse", json={"text": t}, headers={"X-User": "vet"})
        if r.ok:
            voice[t] = r.json()
    dump("voice.json", voice)
    dump("manifest.json", {"chunk": CHUNK, "urls": fixed, "users": list(USERS)})
    print(f"demo snapshot: {len(fixed)} views, {len(animals)} animals, {len(chunks)} passport files -> {out}")


if __name__ == "__main__":
    main(Path(sys.argv[1] if len(sys.argv) > 1 else "../frontend/dist-demo/api"))
