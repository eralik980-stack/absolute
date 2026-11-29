"""Tag scan: find the animal from what was read off its ear tag.

A tag photo gives digits, often with one worn or misread. We do not need an exact hit: the digits are
aligned against every ИНЖ in the herd (anywhere inside it, a misread digit costs a little) and against
collar / inventory numbers. The frontend mirror is frontend/src/lib/tagMatch.ts — keep them in step.
"""
from __future__ import annotations

import re

# letters OCR typically returns for digits on worn plastic
_CONF = str.maketrans({"O": "0", "Q": "0", "D": "0", "I": "1", "L": "1", "|": "1", "!": "1",
                       "S": "5", "B": "8", "G": "6"})


def tokens(text: str) -> list[str]:
    out: list[str] = []
    for line in (text or "").upper().splitlines():
        line = re.sub(r"\bKZT?", " ", line)          # the country prefix, not part of the number
        line = line.translate(_CONF)
        runs = ["".join(ch for ch in r if ch.isdigit()) for r in re.findall(r"\d[\d .\-]*\d|\d", line)]
        runs = [r for r in runs if len(r) >= 3]
        joined = "".join(runs)
        for t in runs + ([joined] if len(runs) > 1 else []):
            if t not in out:
                out.append(t)
    return out[:10]


def _semiglobal(t: str, d: str) -> tuple[int, int]:
    """Edits needed to find t anywhere inside d; returns (distance, end index in d)."""
    prev = [0] * (len(d) + 1)
    for i in range(1, len(t) + 1):
        cur = [i] + [0] * len(d)
        for j in range(1, len(d) + 1):
            cur[j] = min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (t[i - 1] != d[j - 1]))
        prev = cur
    j = min(range(len(d) + 1), key=lambda k: (prev[k], -k))
    return prev[j], j


def _lev(a: str, b: str) -> int:
    prev = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        cur = [i] + [0] * len(b)
        for j in range(1, len(b) + 1):
            cur[j] = min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] != b[j - 1]))
        prev = cur
    return prev[-1]


def score(toks: list[str], inzh: str | None, invs: list[int]) -> dict | None:
    best = None
    hits = 0
    d = "".join(ch for ch in (inzh or "") if ch.isdigit())
    for t in toks:
        if d and len(t) >= 5:
            if len(t) <= len(d):
                dist, end = _semiglobal(t, d)
                span = [max(0, end - len(t)), end]
            else:
                dist, span = _lev(t, d), [0, len(d)]
            if dist <= min(2, max(1, len(t) // 3)):
                sc = min(len(t), len(d)) - 1.5 * dist
                if dist == 0 and span[1] == len(d) and len(t) < len(d):
                    sc += 1  # the big number on a tag is the end of the ИНЖ
                cand = {"score": sc, "field": "inzh", "read": t, "misread": dist, "span": span}
                hits += sc >= 3
                if best is None or sc > best["score"]:
                    best = cand
        for v in invs:
            sv = str(v)
            if len(t) == len(sv) and len(sv) >= 3:
                dist = _lev(t, sv)
                if dist == 0 or (dist == 1 and len(sv) >= 4):
                    sc = len(sv) + (1 if dist == 0 and len(sv) >= 4 else 0) - 2 * dist
                    cand = {"score": sc, "field": "inv", "read": t, "misread": dist, "span": [0, len(sv)], "inv": v}
                    hits += sc >= 3
                    if best is None or sc > best["score"]:
                        best = cand
    if best and hits >= 2:
        best["score"] += 1  # two separate reads on the tag point at the same animal
        best["agree"] = hits
    return best if best and best["score"] >= 4 else None


def match(rows: list[dict], text: str, limit: int = 5) -> dict:
    """rows: id, inzh, inv_no, tenure (all collar numbers it has had), status, plus anything to return."""
    toks = tokens(text)
    found = []
    for a in rows:
        hit = score(toks, a.get("inzh"), a.get("tenure") or ([a["inv_no"]] if a.get("inv_no") else []))
        if hit:
            hit["score"] += 0.5 if a.get("status") == "active" else 0
            found.append({**a, "match": hit})
    found.sort(key=lambda x: (-x["match"]["score"], x.get("inv_no") or 0, x["id"]))
    top = found[:limit]
    sure = bool(top) and top[0]["match"]["score"] >= 6 and (len(top) == 1 or top[0]["match"]["score"] - top[1]["match"]["score"] >= 1.5)
    return {"tokens": toks, "sure": sure, "items": top}
