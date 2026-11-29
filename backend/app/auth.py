"""Roles. The demo has one user per role and no passwords so the jury can switch
roles in one click; a pilot installation puts real accounts behind the same
``ROLE_PERMISSIONS`` table."""

from __future__ import annotations

import re
from urllib.parse import unquote
from dataclasses import dataclass, replace

from fastapi import Depends, Header, HTTPException


@dataclass(frozen=True)
class User:
    key: str
    name: str
    role: str
    role_label: str
    duties: str


USERS: dict[str, User] = {u.key: u for u in (
    User("zootech", "Ахметова А.", "zootech", "Зоотехник",
         "реестр, осеменения, отёлы, перемещения, план случки"),
    User("vet", "Нурланова Д.", "vet", "Ветврач", "лечение, ветмероприятия, ограничения по молоку"),
    User("operator", "Оператор смены", "operator", "Оператор", "отёлы, перемещения, контрольные дойки"),
    User("manager", "Руководитель", "manager", "Руководитель", "картина стада, отчёты, перенос данных"),
    User("vet_tech", "Ветфельдшер смены", "vet_tech", "Ветфельдшер",
         "лечение по назначению, прививки, взятие проб"),
    User("ai_tech", "Техник-осеменатор", "ai_tech", "Техник-осеменатор", "осеменения, ректальные и УЗИ-проверки"),
    User("calf_keeper", "Телятница", "calf_keeper", "Телятница", "отёлы, приём и мечение телят, перевод групп"),
    User("milk_recorder", "Учётчик", "milk_recorder", "Учётчик / оператор ПК", "контрольные дойки, перемещения"),
)}

# what each role may write; everyone may read the passport and the herd
ROLE_PERMISSIONS: dict[str, set[str]] = {
    "zootech": {"insemination", "calving", "movement", "animal", "issue"},
    "vet": {"treatment", "vet_action", "issue"},
    "operator": {"calving", "movement", "milk_test"},
    "manager": {"import", "issue"},
    "vet_tech": {"treatment", "vet_action"},
    "ai_tech": {"insemination"},
    "calf_keeper": {"calving", "movement"},
    "milk_recorder": {"milk_test", "movement"},
}

_NAME = re.compile(r"[^A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі .\-]")


def _display_name(raw: str | None) -> str | None:
    """The surname typed at the demo sign-in. It is a label for the audit log only:
    what the person may write is still decided by the role on the server."""
    if not raw:
        return None
    raw = unquote(raw)  # browsers send header values percent-encoded
    name = " ".join(_NAME.sub("", raw).split())[:40]
    return name or None


def current_user(x_user: str | None = Header(default=None),
                 x_user_name: str | None = Header(default=None)) -> User:
    user = USERS.get(x_user or "")
    if user is None:
        raise HTTPException(401, "Выберите роль для входа")
    name = _display_name(x_user_name)
    return replace(user, name=name) if name else user


def require(permission: str):
    def dep(user: User = Depends(current_user)) -> User:
        if permission not in ROLE_PERMISSIONS.get(user.role, set()):
            raise HTTPException(403, f"Роль «{user.role_label}» не вносит такие данные")
        return user
    return dep
