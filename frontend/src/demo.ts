// Serverless demo: answers API calls from a JSON snapshot exported by
// backend/scripts/export_demo.py. Reads behave like the server; writes are
// accepted and explained, but not stored.

export const DEMO = import.meta.env.VITE_DEMO === "1";
export const DEMO_NOTE = "Демо без сервера: запись не сохраняется. Полная версия с базой — в репозитории (Docker).";

type Manifest = { chunk: number; urls: Record<string, string> };
type Row = { id: number; inv_no: number | null; inzh: string | null; name: string | null; sex: string;
  group: string; group_code?: string; status: string; flags: string[] } & Record<string, unknown>;

const cache = new Map<string, Promise<unknown>>();
const load = <T,>(file: string): Promise<T> => {
  if (!cache.has(file))
    cache.set(file, fetch(`./api/${file}`).then((r) => {
      if (!r.ok) throw new Error("Данные демо не найдены");
      return r.json();
    }));
  return cache.get(file) as Promise<T>;
};

class DemoError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function demoRequest(method: string, url: string, body: unknown, userKey?: string): Promise<unknown> {
  const u = new URL(url, "http://x");
  const path = u.pathname;
  if (method !== "GET") {
    if (path === "/api/voice/parse") {
      const text = (body as { text?: string })?.text?.trim() ?? "";
      const v = await load<Record<string, unknown>>("voice.json");
      if (v[text]) return v[text];
      throw new DemoError(400, "В демо без сервера распознаются фразы-примеры. Нажмите на пример ниже.");
    }
    return { message: DEMO_NOTE, demo: true };
  }
  if (path === "/api/me") return load(`me-${userKey}.json`);
  const m = await load<Manifest>("manifest.json");
  if (m.urls[url]) return load(m.urls[url]);
  if (m.urls[path]) return load(m.urls[path]);

  let hit = path.match(/^\/api\/animals\/(\d+)(\/bull-check)?$/);
  if (hit) {
    const id = Number(hit[1]);
    const chunk = await load<Record<string, Record<string, unknown>>>(`p${Math.floor(id / m.chunk)}.json`);
    const p = chunk[id];
    if (!p) throw new DemoError(404, "Животное не найдено");
    return hit[2] ? p._bull_check : p;
  }
  if (path === "/api/animals") return searchAnimals(u.searchParams);
  if (path.startsWith("/api/issues")) return [];
  if (path.startsWith("/api/campaign")) return { action: u.searchParams.get("action"), kind: "", as_of: "", count: 0, items: [] };
  throw new DemoError(404, "Этот раздел в демо без сервера недоступен");
}

async function searchAnimals(q: URLSearchParams) {
  const all = await load<Row[]>("animals.json");
  const text = (q.get("q") ?? "").trim().toLowerCase();
  const digits = text.replace(/\D/g, "");
  const group = q.get("group") ?? "";
  const status = q.get("status") || "active";
  const flag = q.get("flag") ?? "";
  const offset = Number(q.get("offset") ?? 0);
  const limit = Number(q.get("limit") ?? 50);
  const rows = all.filter((a) => {
    if (text) {
      const byName = (a.name ?? "").toLowerCase().includes(text);
      const byInzh = !!digits && (a.inzh ?? "").includes(digits);
      const byInv = !!digits && digits.length <= 5 && a.inv_no === Number(digits);
      if (!byName && !byInzh && !byInv) return false;
    }
    if (group && a.group_code !== group && a.group !== group) return false;
    if (status === "active" && a.status !== "active") return false;
    if (status === "gone" && a.status === "active") return false;
    if (flag && !a.flags.includes(flag)) return false;
    return true;
  });
  return { total: rows.length, items: rows.slice(offset, offset + limit) };
}
