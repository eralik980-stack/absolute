"""Export everything the interface reads into JSON files, for a demo that runs without a server.

    cd backend && python -m scripts.export_static ../frontend/dist-static/api   # after an import

The output holds the farm's records: share the resulting demo privately, never commit it.
GET responses are keyed by URL in manifest.json; passports and bull checks go in chunks of 40 animals;
search runs in the browser over animals.json (same rules as services/herd.search).
"""

from __future__ import annotations

import base64
import json
import struct
import sys
from pathlib import Path
from urllib.parse import quote

from fastapi.testclient import TestClient
from sqlalchemy import select

from app import models as m
from app.db import SessionLocal
from app.main import app

CHUNK = 40
CAMPAIGNS = ["Исследование на лейкоз", "Туберкулинизация", "Исследование на бруцеллёз", "Вакцинация против ящура",
             "Вакцинация против сибирской язвы", "Вакцинация против ИРТ, ВД, ПГ-3"]
VOICE = ["Корова 1914, мастит задняя левая, кобактан три дня", "Две тысячи двести шестьдесят три, ламинит",
         "1806 исследование на лейкоз отрицательно", "Осеменили 2451 быком Тайбурыл", "1225 перевести в сухостой, запуск"]


def main(out: Path) -> None:
    out.mkdir(parents=True, exist_ok=True)
    c = TestClient(app)
    manifest: dict[str, str] = {}

    def save(url: str, data) -> None:
        name = f"r{len(manifest)}.json"
        (out / name).write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), "utf-8")
        manifest[url] = name

    def get(url: str) -> None:
        r = c.get(url)
        r.raise_for_status()
        save(url, r.json())

    for url in ["/api/meta", "/api/herd", "/api/analytics", "/api/mastitis-watch", "/api/withdrawal",
                "/api/issues/summary", "/api/import/report", "/api/herd/incomplete?limit=40", "/api/audit?limit=30"]:
        get(url)
    for d in (1, 7, 14, 30):
        get(f"/api/tasks?days={d}")
    get("/api/health-map")
    for g in c.get("/api/herd").json()["groups"]:
        if g.get("code"):
            get(f"/api/health-map?group={g['code']}")
    for a in CAMPAIGNS:
        get(f"/api/campaign?action={quote(a)}")
    codes = [""] + [x["code"] for x in c.get("/api/issues/summary").json()]
    for code in codes:
        for st in ("open", "resolved"):
            get(f"/api/issues?code={code}&status={st}&limit=30")
    for text in VOICE:
        r = c.post("/api/voice/parse", json={"text": text}, headers={"X-User": "vet"})
        if r.status_code == 200:
            manifest["voice:" + text] = f"r{len(manifest)}.json"
            (out / manifest["voice:" + text]).write_text(json.dumps(r.json(), ensure_ascii=False), "utf-8")

    # search index: the fields search() matches on, plus filter flags
    with SessionLocal() as s:
        tenure: dict[int, list[int]] = {}
        for t in s.scalars(select(m.InvTenure)):
            tenure.setdefault(t.animal_id, []).append(t.inv_no)
        ids = [a.id for a in s.scalars(select(m.Animal).order_by(m.Animal.id))]
        females_active = [a.id for a in s.scalars(select(m.Animal).where(m.Animal.status == "active", m.Animal.sex == "F"))]
    flags = {}
    for f in ("issues", "positive", "withdrawal"):
        flags[f] = [x["id"] for x in c.get(f"/api/animals?flag={f}&status=all&limit=500").json()["items"]]
    animals = []
    off = 0
    while True:
        page = c.get(f"/api/animals?status=all&limit=500&offset={off}").json()
        animals += page["items"]
        off += 500
        if off >= page["total"]:
            break
    meta = c.get("/api/meta").json()
    name_to_code = {g["name"]: g["code"] for g in meta["groups"]}
    for a in animals:
        a["tenure"] = tenure.get(a["id"], [])
        a["group_code"] = name_to_code.get(a["group"]) if a["group"] else None
    (out / "animals.json").write_text(json.dumps({"items": animals, "flags": flags}, ensure_ascii=False,
                                                 separators=(",", ":")), "utf-8")

    for start in range(0, max(ids) + 1, CHUNK):
        chunk = {i: c.get(f"/api/animals/{i}").json() for i in ids if start <= i < start + CHUNK}
        if chunk:
            (out / f"p{start // CHUNK}.json").write_text(json.dumps(chunk, ensure_ascii=False, separators=(",", ":")), "utf-8")
    for start in range(0, max(ids) + 1, CHUNK):
        chunk = {i: c.get(f"/api/animals/{i}/bull-check").json() for i in females_active if start <= i < start + CHUNK}
        if chunk:
            (out / f"b{start // CHUNK}.json").write_text(json.dumps(chunk, ensure_ascii=False, separators=(",", ":")), "utf-8")

    # The demo host serves neither .glb files nor data: URLs to fetch(). Ship the same GLB inside JSON
    # (base64), with its textures as plain image files beside it, so the browser fetches only own files.
    glb = out.parent / "models" / "cow.glb"
    if glb.exists():
        b = glb.read_bytes()
        n = struct.unpack("<I", b[12:16])[0]
        gltf = json.loads(b[20:20 + n])
        size = struct.unpack("<I", b[20 + n:24 + n])[0]
        binary = b[28 + n:28 + n + size]
        for i, img in enumerate(gltf.get("images", [])):
            if "bufferView" in img:
                view = gltf["bufferViews"][img.pop("bufferView")]
                start = view.get("byteOffset", 0)
                ext = "png" if img.get("mimeType") == "image/png" else "jpg"
                (glb.parent / f"cow-tex-{i}.{ext}").write_bytes(binary[start:start + view["byteLength"]])
                img["uri"] = f"cow-tex-{i}.{ext}"
        js = json.dumps(gltf, separators=(",", ":")).encode()
        js += b" " * (-len(js) % 4)
        packed = (struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(binary))
                  + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(binary), 0x004E4942) + binary)
        (glb.parent / "cow.model.json").write_text(json.dumps({"glb": base64.b64encode(packed).decode()}), "utf-8")
        glb.unlink()
    for d in ("models", "media"):
        (out.parent / d / "README.md").unlink(missing_ok=True)

    (out / "manifest.json").write_text(json.dumps({"chunk": CHUNK, "urls": manifest}, ensure_ascii=False), "utf-8")
    print(f"{len(manifest)} responses, {len(animals)} animals → {out}")


if __name__ == "__main__":
    main(Path(sys.argv[1] if len(sys.argv) > 1 else "../frontend/dist-static/api"))
