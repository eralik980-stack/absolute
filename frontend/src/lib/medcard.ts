// Health record on the body: the passport's treatments laid onto points of the 3D cow.
// Sites match backend/app/services/health_map.py. Positions are bounding-box fractions
// of the model (head towards +x, right side towards +z, as in models/cow.json).

export type Treat = { id: number; date: string; diagnosis: string; detail: string | null; category?: string; drug: string | null; vet: string | null };
export type Site = { code: string; label: string; f: number[]; count: number; last: string; items: Treat[] };
export type Medcard = { total: number; sites: Site[]; warnings: { site: string; text: string }[] };

const SIDES: [string, string][] = [["передняя левая", "fl"], ["передняя правая", "fr"], ["задняя левая", "rl"], ["задняя правая", "rr"]];

export const SITES: Record<string, { label: string; f: number[] }> = {
  udder_fl: { label: "Вымя: передняя левая", f: [0.36, 0.27, 0.42] },
  udder_fr: { label: "Вымя: передняя правая", f: [0.36, 0.27, 0.58] },
  udder_rl: { label: "Вымя: задняя левая", f: [0.27, 0.29, 0.42] },
  udder_rr: { label: "Вымя: задняя правая", f: [0.27, 0.29, 0.58] },
  udder: { label: "Вымя (четверть не записана)", f: [0.31, 0.24, 0.5] },
  hoof_fl: { label: "Копыто: передняя левая", f: [0.74, 0.03, 0.36] },
  hoof_fr: { label: "Копыто: передняя правая", f: [0.74, 0.03, 0.64] },
  hoof_rl: { label: "Копыто: задняя левая", f: [0.16, 0.03, 0.36] },
  hoof_rr: { label: "Копыто: задняя правая", f: [0.16, 0.03, 0.64] },
  hoof: { label: "Копыта (нога не записана)", f: [0.45, 0.02, 0.5] },
  uterus: { label: "Матка, послед, стельность", f: [0.12, 0.6, 0.5] },
  metabolic: { label: "Обмен веществ (кетоз, кальций)", f: [0.5, 0.52, 0.32] },
  other: { label: "Другое", f: [0.55, 0.75, 0.5] },
};

export function siteOf(t: Treat): string {
  const d = (t.detail ?? "").toLowerCase();
  const side = SIDES.find(([k]) => d.includes(k))?.[1];
  switch (t.category) {
    case "mastitis": return side ? `udder_${side}` : "udder";
    case "hoof": return side ? `hoof_${side}` : "hoof";
    case "reproductive": return "uterus";
    case "metabolic": return "metabolic";
    default: return "other";
  }
}

export function buildMedcard(treatments: Treat[]): Medcard {
  const by = new Map<string, Treat[]>();
  for (const t of treatments) {
    const k = siteOf(t);
    by.set(k, [...(by.get(k) ?? []), t]);
  }
  const sites = [...by.entries()].map(([code, items]) => {
    items.sort((a, b) => b.date.localeCompare(a.date));
    return { code, label: SITES[code].label, f: SITES[code].f, count: items.length, last: items[0].date, items };
  }).sort((a, b) => b.count - a.count);
  const warnings = sites
    .filter((s) => s.code.startsWith("udder_") && s.count >= 2)
    .map((s) => ({ site: s.code, text: `Мастит в этой четверти ${s.count} раза — риск атрофии четверти. Осмотреть, решить вопрос о выбраковке.` }));
  return { total: treatments.length, sites, warnings };
}
