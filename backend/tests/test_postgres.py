"""The same import and entry flow on a real PostgreSQL (embedded via pgserver).
Skipped when pgserver is not installed."""

from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker

from app import db as dbmod
from app import models as m
from app.db import make_engine
from app.etl.pipeline import import_workbook

DATA = Path(__file__).resolve().parents[2] / "data" / "Кейс 1. Набор данных.xlsx"
pgserver = pytest.importorskip("pgserver")


@pytest.fixture(scope="module")
def client(tmp_path_factory):
    if not DATA.exists():
        pytest.skip("набор данных не скачан")
    srv = pgserver.get_server(str(tmp_path_factory.mktemp("pg")), cleanup_mode="stop")
    url = srv.get_uri().replace("postgresql://", "postgresql+psycopg://")
    engine = make_engine(url)
    m.Base.metadata.drop_all(engine)
    m.Base.metadata.create_all(engine)
    Session = sessionmaker(bind=engine, expire_on_commit=False)
    with Session() as s:
        report = import_workbook(s, DATA)
    from app.main import app

    def override():
        with Session() as s:
            yield s

    app.dependency_overrides[dbmod.get_session] = override
    yield TestClient(app), report
    app.dependency_overrides.clear()
    engine.dispose()


def test_import_same_result_as_sqlite(client):
    _, report = client
    assert report["animals"]["total"] == 2604
    assert all(v["unlinked"] == 0 for k, v in report["sheets"].items() if k != "Ветжурнал")


def test_entries_after_import_get_fresh_ids(client):
    c, _ = client
    aid = c.get("/api/animals?q=1914").json()["items"][0]["id"]
    body = {"date": "2026-10-30", "diagnosis": "Мастит", "drug": "Кобактан 2,5%", "course_days": 3, "withdrawal_days": 1}
    assert c.post(f"/api/animals/{aid}/treatments", json=body, headers={"X-User": "vet"}).status_code == 200
    cow = c.get("/api/animals?group=dry&limit=1").json()["items"][0]["id"]
    r = c.post(f"/api/animals/{cow}/calvings", json={"date": "2026-10-30", "calf_sex": "F", "calf_inv": 99001},
               headers={"X-User": "zootech"})
    assert r.status_code == 200, r.text


def test_views_work_on_postgres(client):
    c, _ = client
    for url in ("/api/herd", "/api/tasks?days=7", "/api/analytics", "/api/issues/summary", "/api/withdrawal"):
        assert c.get(url).status_code == 200, url
