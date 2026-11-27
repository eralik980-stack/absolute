from pathlib import Path

import pytest
from sqlalchemy.orm import Session

from app import models as m
from app.db import make_engine
from app.etl.pipeline import import_workbook
from app.services.voice import parse, words_to_numbers

DATA = Path(__file__).resolve().parents[2] / "data" / "Кейс 1. Набор данных.xlsx"


def test_number_words():
    assert words_to_numbers("корова тысяча девятьсот четырнадцать") == "корова 1914"
    assert words_to_numbers("две тысячи сто восемьдесят три") == "2183"
    assert words_to_numbers("кобактан три дня") == "кобактан 3 дня"


@pytest.fixture(scope="module")
def s():
    if not DATA.exists():
        pytest.skip("набор данных не скачан")
    engine = make_engine("sqlite://")
    m.Base.metadata.create_all(engine)
    with Session(engine) as session:
        import_workbook(session, DATA)
        yield session


def test_treatment_phrase(s):
    r = parse(s, "Корова 1914, мастит задняя левая, кобактан три дня")
    assert r["kind"] == "treatment" and r["animal"]["inv_no"] == 1914
    f = r["fields"]
    assert f["diagnosis"] == "Мастит (з/л четв.)" and f["drug"] == "Кобактан 2,5%"
    assert f["course_days"] == 3 and f["dose"] == "40 мл" and f["withdrawal_days"] == 1
    assert r["missing"] == []


def test_spoken_number_and_usual_drug(s):
    r = parse(s, "тысяча девятьсот четырнадцать задержание последа")
    assert r["animal"]["inv_no"] == 1914
    assert r["fields"]["drug"] == "Окситоцин"  # the farm's usual drug for this diagnosis


def test_insemination_and_movement(s):
    r = parse(s, "осеменили 1914 быком Тайбурыл")
    assert r["kind"] == "insemination" and r["fields"]["bull_code"] == "KZ-HO-0433"
    r = parse(s, "1914 перевести в сухостой, запуск")
    assert r["kind"] == "movement" and r["fields"]["to_group"] == "dry"


def test_unknown_animal_reported(s):
    r = parse(s, "корова 99999 мастит")
    assert r["animal"] is None and "животное" in r["missing"]
