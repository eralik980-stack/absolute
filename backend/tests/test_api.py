"""API: roles, data entry rules, review queue. Runs on a private copy of the imported data."""

from pathlib import Path
from urllib.parse import quote

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker

from app import db as dbmod
from app import models as m
from app.db import make_engine
from app.etl.pipeline import import_workbook

DATA = Path(__file__).resolve().parents[2] / "data" / "Кейс 1. Набор данных.xlsx"
pytestmark = pytest.mark.skipif(not DATA.exists(), reason="набор данных не скачан в data/")


@pytest.fixture(scope="module")
def client(tmp_path_factory):
    engine = make_engine(f"sqlite:///{tmp_path_factory.mktemp('db') / 't.db'}")
    m.Base.metadata.create_all(engine)
    Session = sessionmaker(bind=engine, expire_on_commit=False)
    with Session() as s:
        import_workbook(s, DATA)
    from app.main import app

    def override():
        with Session() as s:
            yield s

    app.dependency_overrides[dbmod.get_session] = override
    yield TestClient(app)
    app.dependency_overrides.clear()


VET = {"X-User": "vet"}
ZOO = {"X-User": "zootech"}


def find(client, inv):
    return client.get(f"/api/animals?q={inv}").json()["items"][0]["id"]


def test_roles_enforced(client):
    aid = find(client, 1914)
    body = {"date": "2026-10-30", "diagnosis": "Мастит", "drug": "Кобактан 2,5%", "course_days": 3, "withdrawal_days": 1}
    assert client.post(f"/api/animals/{aid}/treatments", json=body).status_code == 401
    assert client.post(f"/api/animals/{aid}/treatments", json=body, headers=ZOO).status_code == 403
    r = client.post(f"/api/animals/{aid}/treatments", json=body, headers=VET)
    assert r.status_code == 200 and r.json()["milk_release"] == "2026-11-03"


def test_treatment_puts_cow_on_stop_list(client):
    stop = client.get("/api/withdrawal").json()
    assert any(x["inv_no"] == 1914 for x in stop["items"])


def test_inbreeding_is_blocked_until_confirmed(client):
    # a heifer whose sire is known
    heifers = client.get("/api/animals?group=heifers_breeding&limit=200").json()["items"]
    h = next(x for x in heifers if x["sire"])
    bulls = client.get(f"/api/animals/{h['id']}/bull-check").json()["bulls"]
    father = next(b for b in bulls if b["relation"] == "бык — отец коровы")
    body = {"date": "2026-10-30", "bull_code": father["code"]}
    assert client.post(f"/api/animals/{h['id']}/inseminations", json=body, headers=ZOO).status_code == 409
    body["confirm_inbreeding"] = True
    assert client.post(f"/api/animals/{h['id']}/inseminations", json=body, headers=ZOO).status_code == 200


def test_future_dates_and_retired_animals_rejected(client):
    aid = find(client, 1914)
    r = client.post(f"/api/animals/{aid}/movements", json={"date": "2999-01-01", "to_group": "dry"}, headers=ZOO)
    assert r.status_code == 422
    gone = client.get("/api/animals?status=gone&limit=1").json()["items"][0]["id"]
    r = client.post(f"/api/animals/{gone}/movements", json={"date": "2026-10-30", "to_group": "dry"}, headers=ZOO)
    assert r.status_code == 422


def test_review_queue_links_treatment_by_name(client):
    issue = client.get("/api/issues?code=ambiguous_name&limit=1").json()["items"][0]
    pick = issue["candidates"][0]["id"]
    r = client.post(f"/api/issues/{issue['id']}/resolve", json={"animal_id": pick}, headers=VET)
    assert r.status_code == 200
    p = client.get(f"/api/animals/{pick}").json()
    assert any(t["source"]["method"] == "manual" for t in p["health"]["treatments"])


def test_audit_log_records_entries(client):
    log = client.get("/api/audit").json()
    actions = {e["action"] for e in log}
    assert {"лечение", "осеменение", "проверка данных"} <= actions
    assert all(e["user"] for e in log)


def test_reimport_refused_when_app_has_entries(client):
    with open(DATA, "rb") as f:
        r = client.post("/api/import", files={"file": ("farm.xlsx", f)}, headers={"X-User": "manager"})
    assert r.status_code == 409


def test_campaign_batch_entry(client):
    lst = client.get("/api/campaign", params={"action": "Исследование на лейкоз"}).json()
    assert lst["count"] > 0 and all(x["inzh"] for x in lst["items"])
    items = [{"animal_id": x["id"]} for x in lst["items"][:5]]
    items[0]["result"] = "positive"
    body = {"date": "2026-10-31", "action": "Исследование на лейкоз", "batch": "12-26", "items": items}
    assert client.post("/api/campaign", json=body, headers=ZOO).status_code == 403
    r = client.post("/api/campaign", json=body, headers=VET).json()
    assert r["saved"] == 5 and len(r["positive"]) == 1
    again = client.post("/api/campaign", json=body, headers=VET).json()
    assert again["saved"] == 0 and again["skipped_already_recorded"] == 5
    left = client.get("/api/campaign", params={"action": "Исследование на лейкоз"}).json()["count"]
    assert left == lst["count"] - 5


def test_surname_is_a_label_not_a_permission(client):
    # an operator with a surname still cannot write treatments
    r = client.post("/api/animals/1/treatments", json={}, headers={"X-User": "operator", "X-User-Name": quote("Иванов")})
    assert r.status_code in (403, 422)
    me = client.get("/api/me", headers={"X-User": "vet", "X-User-Name": quote("Иванова")}).json()
    assert me["name"] == "Иванова" and me["role"] == "vet"


def test_tag_scan_finds_the_cow_despite_a_misread_digit(client):
    from app.services.tagmatch import tokens
    a = client.get("/api/animals?q=KZT160114935&status=all").json()["items"][0]
    assert a["inzh"] == "KZT160114935"
    # exact read, the way a tag is printed: country prefix, big last digits, full number below
    r = client.get("/api/animals/by-tag", params={"text": "KZ\n14935\nKZT160114935"}).json()
    assert r["sure"] and r["items"][0]["id"] == a["id"]
    # one digit worn off and one read as a letter: still the same cow, marked as misread
    r = client.get("/api/animals/by-tag", params={"text": "KZT 16O1 4935"}).json()
    assert r["items"][0]["id"] == a["id"] and r["items"][0]["match"]["misread"] >= 1
    # noise finds nothing rather than a wrong cow
    assert client.get("/api/animals/by-tag", params={"text": "ABC"}).json()["items"] == []
    assert tokens("KZT 160 114 935") == ["160114935"]  # a number printed in groups reads as one


def test_health_map_lays_cases_on_body(client):
    d = client.get("/api/health-map", headers={"X-User": "vet"}).json()
    sites = {x["code"]: x for x in d["sites"]}
    assert sites["udder_rl"]["cases"] > 0 and sites["udder_fr"]["cases"] > 0
    assert d["udder_total"] == sum(x["cases"] for x in d["sites"] if x["group"] == "udder")
    assert all(r["count"] >= 2 for r in d["repeats"]) and d["repeat_count"] == len(d["repeats"])
    assert client.get("/api/health-map?group=dry", headers={"X-User": "vet"}).status_code == 200
