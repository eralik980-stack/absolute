"""Herd-wide views are aggregates over the whole history; they only change when
someone enters data or re-imports. The data version is read from the database
(last audit event + last import), so the cache stays correct with several
server processes and costs one indexed query per request."""

from __future__ import annotations

import threading
from collections.abc import Callable
from typing import Any

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from .. import models as m

_lock = threading.Lock()
_store: dict[tuple, Any] = {}


def data_version(s: Session) -> tuple[int, int]:
    return (s.scalar(select(func.max(m.AuditEvent.id))) or 0, s.scalar(select(func.max(m.ImportRun.id))) or 0)


def cached(s: Session, key: tuple, build: Callable[[], Any]) -> Any:
    full = (key, data_version(s))
    with _lock:
        if full in _store:
            return _store[full]
    value = build()
    with _lock:
        for k in [k for k in _store if k[0] == key]:  # drop stale versions of this view
            del _store[k]
        _store[full] = value
    return value
