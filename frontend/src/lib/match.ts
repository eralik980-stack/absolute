// Fuzzy match of a number read from an ear tag against the herd.
// OCR on a dirty yellow tag confuses 1/7, 3/8, 0/6 and drops digits, so we
// compare by edit distance and rank: inventory number first, then the 9-15
// digit official ID (ИНЖ), then its tail (tags often show only the last digits).

export type Candidate = { id: number; inv_no: number | null; inzh: string | null; name: string | null; status: string };
export type Match = Candidate & { score: number; via: "инв. №" | "ИНЖ" | "конец ИНЖ"; read: string; dist: number };

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++)
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

// Typical OCR slips on stamped digits; letters read instead of digits.
const LOOKALIKE: Record<string, string> = { O: "0", o: "0", D: "0", Q: "0", I: "1", l: "1", "|": "1", "!": "1",
  Z: "2", z: "2", S: "5", s: "5", B: "8", G: "6", b: "6", T: "7", g: "9", q: "9" };

/** Digit groups the OCR text most likely contains, longest first. */
export function digitRuns(text: string): string[] {
  const fixed = text.replace(/[OoDQIl|!ZzSsBGbTgq]/g, (c) => LOOKALIKE[c] ?? c);
  const runs = fixed.match(/\d[\d\s.-]{1,20}\d|\d{2,}/g) ?? [];
  const clean = runs.map((r) => r.replace(/\D/g, "")).filter((r) => r.length >= 3);
  return [...new Set(clean)].sort((a, b) => b.length - a.length);
}

export function bestMatches(read: string[], herd: Candidate[], top = 5): Match[] {
  const out = new Map<number, Match>();
  const keep = (m: Match) => {
    const old = out.get(m.id);
    if (!old || m.score > old.score) out.set(m.id, m);
  };
  for (const r of read) {
    for (const a of herd) {
      const tries: [string | null, Match["via"]][] = [
        [a.inv_no != null ? String(a.inv_no) : null, "инв. №"],
        [a.inzh, "ИНЖ"],
        [a.inzh && r.length <= 6 ? a.inzh.slice(-r.length) : null, "конец ИНЖ"],
      ];
      for (const [target, via] of tries) {
        if (!target) continue;
        const d = levenshtein(r, target);
        const allowed = target.length <= 4 ? 1 : target.length <= 6 ? 2 : 3;
        if (d > allowed) continue;
        // 1.0 for exact; each slip costs relative to length; active animals win ties.
        const score = 1 - d / Math.max(target.length, r.length) + (a.status === "active" ? 0.02 : 0) - (via === "конец ИНЖ" ? 0.05 : 0);
        keep({ ...a, score, via, read: r, dist: d });
      }
    }
  }
  return [...out.values()].sort((x, y) => y.score - x.score).slice(0, top);
}
