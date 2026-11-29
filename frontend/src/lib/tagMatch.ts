/** Mirror of backend/app/services/tagmatch.py for the serverless demo — keep the two in step. */

const CONF: Record<string, string> = { O: "0", Q: "0", D: "0", I: "1", L: "1", "|": "1", "!": "1", S: "5", B: "8", G: "6" };

export function tokens(text: string): string[] {
  const out: string[] = [];
  for (let line of (text || "").toUpperCase().split(/\r?\n/)) {
    line = line.replace(/\bKZT?/g, " ");
    line = [...line].map((c) => CONF[c] ?? c).join("");
    const runs = (line.match(/\d[\d .\-]*\d|\d/g) ?? []).map((r) => r.replace(/\D/g, "")).filter((r) => r.length >= 3);
    const joined = runs.join("");
    for (const t of runs.length > 1 ? [...runs, joined] : runs) if (!out.includes(t)) out.push(t);
  }
  return out.slice(0, 10);
}

function semiglobal(t: string, d: string): [number, number] {
  let prev = new Array(d.length + 1).fill(0);
  for (let i = 1; i <= t.length; i++) {
    const cur = [i];
    for (let j = 1; j <= d.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (t[i - 1] !== d[j - 1] ? 1 : 0));
    prev = cur;
  }
  let bj = 0;
  for (let k = 0; k <= d.length; k++) if (prev[k] < prev[bj] || (prev[k] === prev[bj] && k > bj)) bj = k;
  return [prev[bj], bj];
}

function lev(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] !== b[j - 1] ? 1 : 0));
    prev = cur;
  }
  return prev[b.length];
}

export type TagHit = { score: number; field: "inzh" | "inv"; read: string; misread: number; span: [number, number]; inv?: number; agree?: number };

export function score(toks: string[], inzh: string | null, invs: number[]): TagHit | null {
  let best: TagHit | null = null;
  let hits = 0;
  const d = (inzh ?? "").replace(/\D/g, "");
  for (const t of toks) {
    if (d && t.length >= 5) {
      let dist: number, span: [number, number];
      if (t.length <= d.length) {
        const [ds, end] = semiglobal(t, d);
        dist = ds;
        span = [Math.max(0, end - t.length), end];
      } else {
        dist = lev(t, d);
        span = [0, d.length];
      }
      if (dist <= Math.min(2, Math.max(1, Math.floor(t.length / 3)))) {
        let sc = Math.min(t.length, d.length) - 1.5 * dist;
        if (dist === 0 && span[1] === d.length && t.length < d.length) sc += 1; // the big number on a tag is the end of the ИНЖ
        if (sc >= 3) hits++;
        if (!best || sc > best.score) best = { score: sc, field: "inzh", read: t, misread: dist, span };
      }
    }
    for (const v of invs) {
      const sv = String(v);
      if (t.length === sv.length && sv.length >= 3) {
        const dist = lev(t, sv);
        if (dist === 0 || (dist === 1 && sv.length >= 4)) {
          const sc = sv.length + (dist === 0 && sv.length >= 4 ? 1 : 0) - 2 * dist;
          if (sc >= 3) hits++;
          if (!best || sc > best.score) best = { score: sc, field: "inv", read: t, misread: dist, span: [0, sv.length], inv: v };
        }
      }
    }
  }
  if (best && hits >= 2) {
    best.score += 1; // two separate reads on the tag point at the same animal
    best.agree = hits;
  }
  return best && best.score >= 4 ? best : null;
}

export function match<T extends { id: number; inzh: string | null; inv_no: number | null; tenure?: number[]; status: string }>(rows: T[], text: string, limit = 5) {
  const toks = tokens(text);
  const found: (T & { match: TagHit })[] = [];
  for (const a of rows) {
    const hit = score(toks, a.inzh, a.tenure?.length ? a.tenure : a.inv_no ? [a.inv_no] : []);
    if (hit) {
      hit.score += a.status === "active" ? 0.5 : 0;
      found.push({ ...a, match: hit });
    }
  }
  found.sort((x, y) => y.match.score - x.match.score || (x.inv_no ?? 0) - (y.inv_no ?? 0) || x.id - y.id);
  const top = found.slice(0, limit);
  const sure = top.length > 0 && top[0].match.score >= 6 && (top.length === 1 || top[0].match.score - top[1].match.score >= 1.5);
  return { tokens: toks, sure, items: top };
}
