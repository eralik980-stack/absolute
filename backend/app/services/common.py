from __future__ import annotations

import os
from datetime import date

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from .. import models as m
from ..etl.normalize import GROUP_BY_CODE


def as_of(s: Session) -> date:
    """"Today" of the farm. The legacy data ends on 31.10.2026, so by default
    the app works on the date of the latest record; ``BOVIID_AS_OF`` overrides
    it, and a live installation sets ``BOVIID_AS_OF=today``."""
    env = os.environ.get("BOVIID_AS_OF")
    if env == "today":
        return date.today()
    if env:
        return date.fromisoformat(env)
    latest = [s.scalar(select(func.max(model.date))) for model in
              (m.Movement, m.Insemination, m.Calving, m.Treatment, m.MilkTest)]
    latest = [d for d in latest if d]
    return max(latest) if latest else date.today()


def bull_names(s: Session) -> dict[str, str]:
    return {b.code: f"{b.name} ({b.code})" for b in s.scalars(select(m.Bull))}


def group_name(code: str | None) -> str | None:
    if code is None:
        return None
    g = GROUP_BY_CODE.get(code)
    return g.name if g else code
