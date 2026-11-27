"""Data model of the digital cattle passport.

Design rules
------------
* An animal is identified by its ИНЖ (state ear tag id), never by the
  inventory number: inventory numbers are handed to new calves once the
  previous holder has left the herd. Which animal held a number when is
  kept in ``inv_tenure``.
* Every history record (insemination, calving, milk test, treatment, vet
  action, movement, disposal) is its own table keyed by ``animal_id`` and
  date, and remembers where it came from (``source_sheet`` + ``source_row``)
  and how it was linked to the animal (``match_method``). The passport can
  therefore show the origin of every fact.
* Records that could not be linked keep ``animal_id = NULL`` and get a
  ``DataIssue`` so a person can resolve them; nothing from the legacy files
  is silently dropped.
"""

from __future__ import annotations

from datetime import date, datetime

from sqlalchemy import (
    JSON,
    Boolean,
    Date,
    DateTime,
    Float,
    ForeignKey,
    Index,
    Integer,
    String,
    Text,
    func,
)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class SourceMixin:
    """Where a record came from and how it was tied to an animal."""

    source_sheet: Mapped[str | None] = mapped_column(String(40))
    source_row: Mapped[int | None] = mapped_column(Integer)
    match_method: Mapped[str | None] = mapped_column(String(20))  # inzh | inv_date | inv_name | name | manual | entry
    created_by: Mapped[str | None] = mapped_column(String(80))  # who entered it (new records)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())


class Group(Base):
    __tablename__ = "herd_group"

    code: Mapped[str] = mapped_column(String(30), primary_key=True)
    name: Mapped[str] = mapped_column(String(60))
    category: Mapped[str] = mapped_column(String(20))
    sort_order: Mapped[int] = mapped_column(Integer)


class Bull(Base):
    __tablename__ = "bull"

    code: Mapped[str] = mapped_column(String(20), primary_key=True)
    name: Mapped[str] = mapped_column(String(60))
    breed: Mapped[str | None] = mapped_column(String(60))
    supplier: Mapped[str | None] = mapped_column(String(80))
    country: Mapped[str | None] = mapped_column(String(60))


class Animal(Base):
    __tablename__ = "animal"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    inzh: Mapped[str | None] = mapped_column(String(12), unique=True, index=True)
    inzh_raw: Mapped[str | None] = mapped_column(String(40))
    inv_no: Mapped[int | None] = mapped_column(Integer, index=True)  # current (or last) number
    name: Mapped[str | None] = mapped_column(String(60))
    sex: Mapped[str | None] = mapped_column(String(1))
    breed: Mapped[str | None] = mapped_column(String(60))
    birth_date: Mapped[date | None] = mapped_column(Date)
    mother_id: Mapped[int | None] = mapped_column(ForeignKey("animal.id"), index=True)
    mother_ref: Mapped[str | None] = mapped_column(String(40))  # as written in the register
    sire_code: Mapped[str | None] = mapped_column(ForeignKey("bull.code"), index=True)
    sire_ref: Mapped[str | None] = mapped_column(String(60))
    origin: Mapped[str | None] = mapped_column(String(60))
    origin_country_id: Mapped[str | None] = mapped_column(String(40))
    arrival_date: Mapped[date | None] = mapped_column(Date)
    group_code: Mapped[str | None] = mapped_column(ForeignKey("herd_group.code"), index=True)
    status: Mapped[str] = mapped_column(String(10), index=True)  # active | sold | culled | died | left
    exit_date: Mapped[date | None] = mapped_column(Date)
    note: Mapped[str | None] = mapped_column(Text)
    record_source: Mapped[str] = mapped_column(String(20))  # register | disposal | calving | entry
    source_row: Mapped[int | None] = mapped_column(Integer)

    mother: Mapped[Animal | None] = relationship(remote_side=[id], foreign_keys=[mother_id])
    sire: Mapped[Bull | None] = relationship()
    group: Mapped[Group | None] = relationship()


class InvTenure(Base):
    """Inventory number ``inv_no`` belonged to ``animal_id`` on [valid_from, valid_to]."""

    __tablename__ = "inv_tenure"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    animal_id: Mapped[int] = mapped_column(ForeignKey("animal.id"), index=True)
    inv_no: Mapped[int] = mapped_column(Integer, index=True)
    valid_from: Mapped[date | None] = mapped_column(Date)
    valid_to: Mapped[date | None] = mapped_column(Date)


class Insemination(SourceMixin, Base):
    __tablename__ = "insemination"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    animal_id: Mapped[int | None] = mapped_column(ForeignKey("animal.id"))
    inv_ref: Mapped[int | None] = mapped_column(Integer)
    date: Mapped[date] = mapped_column(Date)
    bull_code: Mapped[str | None] = mapped_column(ForeignKey("bull.code"))
    bull_ref: Mapped[str | None] = mapped_column(String(60))
    sexed_semen: Mapped[bool] = mapped_column(Boolean, default=False)
    technician: Mapped[str | None] = mapped_column(String(60))
    heat_detection: Mapped[str | None] = mapped_column(String(30))
    preg_check_date: Mapped[date | None] = mapped_column(Date)
    preg_result: Mapped[str | None] = mapped_column(String(10))  # pregnant | open

    __table_args__ = (Index("ix_insem_animal_date", "animal_id", "date"),)


class Calving(SourceMixin, Base):
    __tablename__ = "calving"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    animal_id: Mapped[int | None] = mapped_column(ForeignKey("animal.id"))
    inv_ref: Mapped[int | None] = mapped_column(Integer)
    date: Mapped[date] = mapped_column(Date)
    lactation_no: Mapped[int | None] = mapped_column(Integer)
    lactation_no_raw: Mapped[int | None] = mapped_column(Integer)
    ease: Mapped[str | None] = mapped_column(String(10))
    calf_sex: Mapped[str | None] = mapped_column(String(1))
    calf_weight_kg: Mapped[float | None] = mapped_column(Float)
    calf_inv: Mapped[int | None] = mapped_column(Integer)
    calf_id: Mapped[int | None] = mapped_column(ForeignKey("animal.id"))
    twins: Mapped[bool] = mapped_column(Boolean, default=False)
    calf_died: Mapped[bool] = mapped_column(Boolean, default=False)
    retained_placenta: Mapped[bool] = mapped_column(Boolean, default=False)

    __table_args__ = (Index("ix_calving_animal_date", "animal_id", "date"),)


class MilkTest(SourceMixin, Base):
    __tablename__ = "milk_test"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    animal_id: Mapped[int | None] = mapped_column(ForeignKey("animal.id"))
    inv_ref: Mapped[int | None] = mapped_column(Integer)
    date: Mapped[date] = mapped_column(Date)
    milk_kg: Mapped[float | None] = mapped_column(Float)
    fat_pct: Mapped[float | None] = mapped_column(Float)
    protein_pct: Mapped[float | None] = mapped_column(Float)
    scc_k: Mapped[float | None] = mapped_column(Float)  # somatic cells, thousands / ml
    dim: Mapped[int | None] = mapped_column(Integer)  # days in milk
    lactation_no: Mapped[int | None] = mapped_column(Integer)
    suspicious: Mapped[bool] = mapped_column(Boolean, default=False)

    __table_args__ = (Index("ix_milk_animal_date", "animal_id", "date"),)


class Treatment(SourceMixin, Base):
    __tablename__ = "treatment"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    animal_id: Mapped[int | None] = mapped_column(ForeignKey("animal.id"))
    animal_ref: Mapped[str | None] = mapped_column(String(60))
    date: Mapped[date] = mapped_column(Date)
    diagnosis: Mapped[str] = mapped_column(String(60))
    diagnosis_category: Mapped[str] = mapped_column(String(20))
    diagnosis_detail: Mapped[str | None] = mapped_column(String(60))
    diagnosis_raw: Mapped[str | None] = mapped_column(String(80))
    drug: Mapped[str | None] = mapped_column(String(80))
    dose: Mapped[str | None] = mapped_column(String(60))
    route: Mapped[str | None] = mapped_column(String(40))
    course_days: Mapped[int | None] = mapped_column(Integer)
    milk_withdrawal_days: Mapped[int | None] = mapped_column(Integer)
    milk_release_date: Mapped[date | None] = mapped_column(Date)  # first day milk may go to the tank
    vet: Mapped[str | None] = mapped_column(String(60))

    __table_args__ = (Index("ix_treat_animal_date", "animal_id", "date"),)


class VetAction(SourceMixin, Base):
    """Planned vaccinations and diagnostic tests (acts of the vet service)."""

    __tablename__ = "vet_action"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    animal_id: Mapped[int | None] = mapped_column(ForeignKey("animal.id"))
    inzh_ref: Mapped[str | None] = mapped_column(String(40))
    date: Mapped[date] = mapped_column(Date)
    kind: Mapped[str] = mapped_column(String(15))  # vaccination | test
    action: Mapped[str] = mapped_column(String(80))
    method: Mapped[str | None] = mapped_column(String(80))
    batch: Mapped[str | None] = mapped_column(String(20))
    result: Mapped[str | None] = mapped_column(String(10))  # negative | positive | None

    __table_args__ = (Index("ix_vetaction_animal_date", "animal_id", "date"),)


class Movement(SourceMixin, Base):
    __tablename__ = "movement"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    animal_id: Mapped[int | None] = mapped_column(ForeignKey("animal.id"))
    inv_ref: Mapped[int | None] = mapped_column(Integer)
    date: Mapped[date] = mapped_column(Date)
    from_group: Mapped[str | None] = mapped_column(ForeignKey("herd_group.code"))
    to_group: Mapped[str | None] = mapped_column(ForeignKey("herd_group.code"))
    reason: Mapped[str | None] = mapped_column(String(40))

    __table_args__ = (Index("ix_move_animal_date", "animal_id", "date"),)


class Disposal(SourceMixin, Base):
    __tablename__ = "disposal"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    animal_id: Mapped[int | None] = mapped_column(ForeignKey("animal.id"), index=True)
    date: Mapped[date] = mapped_column(Date)
    kind: Mapped[str] = mapped_column(String(20))
    reason: Mapped[str | None] = mapped_column(String(120))
    live_weight_kg: Mapped[float | None] = mapped_column(Float)
    act_no: Mapped[str | None] = mapped_column(String(20))


class DataIssue(Base):
    """Something in the legacy data a person should look at."""

    __tablename__ = "data_issue"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    sheet: Mapped[str] = mapped_column(String(40))
    row: Mapped[int | None] = mapped_column(Integer)
    code: Mapped[str] = mapped_column(String(40), index=True)
    severity: Mapped[str] = mapped_column(String(10))  # info | warning | error
    message: Mapped[str] = mapped_column(Text)
    animal_id: Mapped[int | None] = mapped_column(ForeignKey("animal.id"), index=True)
    record_table: Mapped[str | None] = mapped_column(String(30))
    record_id: Mapped[int | None] = mapped_column(Integer)
    payload: Mapped[dict | None] = mapped_column(JSON)
    status: Mapped[str] = mapped_column(String(10), default="open", index=True)  # open | resolved
    resolution: Mapped[str | None] = mapped_column(Text)
    resolved_by: Mapped[str | None] = mapped_column(String(80))


class ImportRun(Base):
    __tablename__ = "import_run"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    started_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    file_name: Mapped[str] = mapped_column(String(200))
    report: Mapped[dict] = mapped_column(JSON)


class AuditEvent(Base):
    """Who entered or changed what, and when. Never deleted, not touched by re-imports."""

    __tablename__ = "audit_event"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now(), index=True)
    user_name: Mapped[str] = mapped_column(String(80))
    role: Mapped[str] = mapped_column(String(40))
    action: Mapped[str] = mapped_column(String(40))
    animal_id: Mapped[int | None] = mapped_column(Integer, index=True)  # no FK: survives re-import
    animal_label: Mapped[str | None] = mapped_column(String(80))
    summary: Mapped[str] = mapped_column(Text)
