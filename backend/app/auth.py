"""Roles. The demo has one user per role and no passwords so the jury can switch
roles in one click; a pilot installation puts real accounts behind the same
``ROLE_PERMISSIONS`` table."""

from __future__ import annotations

from dataclasses import dataclass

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
)}

# what each role may write; everyone may read the passport and the herd
ROLE_PERMISSIONS: dict[str, set[str]] = {
    "zootech": {"insemination", "calving", "movement", "animal", "issue"},
    "vet": {"treatment", "vet_action", "issue"},
    "operator": {"calving", "movement", "milk_test"},
    "manager": {"import", "issue"},
}


def current_user(x_user: str | None = Header(default=None)) -> User:
    user = USERS.get(x_user or "")
    if user is None:
        raise HTTPException(401, "Выберите роль для входа")
    return user


def require(permission: str):
    def dep(user: User = Depends(current_user)) -> User:
        if permission not in ROLE_PERMISSIONS.get(user.role, set()):
            raise HTTPException(403, f"Роль «{user.role_label}» не вносит такие данные")
        return user
    return dep
