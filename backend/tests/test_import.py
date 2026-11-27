"""End-to-end import of the farm workbook (skipped when the file is not present)."""

from pathlib import Path

import pytest
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app import models as m
from app.db import make_engine
from app.etl.pipeline import import_workbook

DATA = Path(__file__).resolve().parents[2] / "data" / "Кейс 1. Набор данных.xlsx"
pytestmark = pytest.mark.skipif(not DATA.exists(), reason="набор данных не скачан в data/")


@pytest.fixture(scope="module")
def session():
    engine = make_engine("sqlite://")
    m.Base.metadata.create_all(engine)
    with Session(engine) as s:
        s.report = import_workbook(s, DATA)
        yield s


def count(s, stmt):
    return s.scalar(select(func.count()).select_from(stmt.subquery()))


def test_every_structured_sheet_fully_linked(session):
    sheets = session.report["sheets"]
    for name in ("Реестр", "Осеменения", "Отёлы", "Контрольные дойки", "Ветмероприятия", "Перемещения", "Выбытие"):
        if name in sheets:
            assert sheets[name]["unlinked"] == 0, name


def test_reused_inventory_number_is_split_by_date(session):
    holders = session.scalars(
        select(m.Animal).join(m.InvTenure, m.InvTenure.animal_id == m.Animal.id).where(m.InvTenure.inv_no == 1027)
    ).all()
    by_name = {a.name: a for a in holders}
    heidi = by_name["Heidi"]
    young = next(a for a in holders if a.name is None)
    assert count(session, select(m.MilkTest).where(m.MilkTest.animal_id == heidi.id)) > 0
    assert count(session, select(m.MilkTest).where(m.MilkTest.animal_id == young.id)) == 0


def test_no_impossible_links(session):
    A = m.Animal
    assert count(session, select(m.MilkTest).join(A, A.id == m.MilkTest.animal_id).where(A.sex == "M")) == 0
    assert count(session, select(m.Calving).join(A, A.id == m.Calving.animal_id).where(A.sex == "M")) == 0
    for model in (m.MilkTest, m.Insemination, m.Movement, m.VetAction):
        late = select(model).join(A, A.id == model.animal_id).where(A.exit_date.is_not(None), model.date > A.exit_date)
        assert count(session, late) == 0, model.__name__


def test_unification(session):
    u = session.report["unification"]
    assert u["bulls"]["canonical"] == 11
    assert u["groups"]["canonical"] == 14


def test_reimport_is_idempotent(session):
    before = count(session, select(m.Animal))
    import_workbook(session, DATA)
    assert count(session, select(m.Animal)) == before
