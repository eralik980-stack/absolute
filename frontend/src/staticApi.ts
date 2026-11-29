import { match } from "./lib/tagMatch";
/**
 * Serverless demo mode (VITE_STATIC=1): GET requests are answered from JSON exported by
 * backend/scripts/export_static.py, search runs here with the same rules as the server,
 * and writes are refused with a clear message. The real product always talks to the API.
 */
import { ApiError, storedUser } from "./api";

type Row = { id: number; inv_no: number | null; inzh: string | null; name: string | null; sex: string | null; status: string; group_code: string | null; tenure: number[] };
type Manifest = { chunk: number; urls: Record<string, string> };

const BASE = `${import.meta.env.BASE_URL}api/`;
const cache = new Map<string, Promise<unknown>>();
const load = <T,>(file: string): Promise<T> => {
  if (!cache.has(file)) {
    cache.set(file, fetch(BASE + file).then((r) => {
      if (!r.ok) throw new ApiError(r.status, "Данные демо не найдены");
      return r.json();
    }));
  }
  return cache.get(file) as Promise<T>;
};
const manifest = () => load<Manifest>("manifest.json");
const norm = (u: string) => {
  try {
    return decodeURIComponent(u);
  } catch {
    return u;
  }
};

export const DEMO_WRITE =
  "Это демо-ссылка без сервера, поэтому записи здесь не сохраняются. В полной версии запись попадёт в базу, в стоп-лист и в журнал изменений.";

export async function staticRequest<T>(method: string, url: string, body?: unknown): Promise<T> {
  const m = await manifest();
  const [path, qs = ""] = url.split("?");
  const q = new URLSearchParams(qs);

  if (method === "POST") {
    if (path === "/api/voice/parse") {
      const text = (body as { text?: string })?.text ?? "";
      const file = m.urls[`voice:${text}`];
      if (file) return load<T>(file);
      throw new ApiError(503, "В демо-ссылке без сервера распознаются только фразы-примеры. Нажмите на один из них.");
    }
    throw new ApiError(503, DEMO_WRITE);
  }

  const direct = Object.entries(m.urls).find(([k]) => norm(k) === norm(url));
  if (direct) return load<T>(direct[1]);

  if (path === "/api/animals/by-tag") return byTag(q.get("text") ?? "") as Promise<T>;
  let mm = path.match(/^\/api\/animals\/(\d+)\/bull-check$/);
  if (mm) {
    const id = +mm[1];
    const chunk = await load<Record<string, unknown>>(`b${Math.floor(id / m.chunk)}.json`).catch(() => ({}));
    return ((chunk as Record<string, unknown>)[id] ?? []) as T;
  }
  mm = path.match(/^\/api\/animals\/(\d+)$/);
  if (mm) {
    const id = +mm[1];
    const chunk = await load<Record<string, unknown>>(`p${Math.floor(id / m.chunk)}.json`).catch(() => ({}));
    const p = (chunk as Record<string, unknown>)[id];
    if (!p) throw new ApiError(404, "Животное не найдено");
    return p as T;
  }
  if (path === "/api/animals") return search(q) as Promise<T>;
  if (path === "/api/audit") return [] as T; // nothing is written in the demo
  if (path === "/api/me") return storedUser() as T;
  if (path === "/api/tasks") return load<T>(m.urls["/api/tasks?days=7"]);
  throw new ApiError(404, "В демо-ссылке этот раздел недоступен");
}

// same as backend/app/services/herd.py: tag_match()
async function byTag(text: string) {
  const { items, flags } = await load<{ items: Row[]; flags: Record<string, number[]> }>("animals.json");
  const res = match(items, text);
  return {
    ...res,
    items: res.items.map((x) => ({
      ...x,
      warnings: [
        (flags.withdrawal ?? []).includes(x.id) && "Стоп-лист: молоко не сдавать",
        (flags.positive ?? []).includes(x.id) && "Лейкоз: РИД+ без подтверждения",
        (flags.issues ?? []).includes(x.id) && "Есть вопросы к данным",
      ].filter(Boolean),
    })),
  };
}

// same rules as backend/app/services/herd.py: search()
async function search(q: URLSearchParams) {
  const { items, flags } = await load<{ items: Row[]; flags: Record<string, number[]> }>("animals.json");
  const term = (q.get("q") ?? "").trim();
  const group = q.get("group") ?? "";
  const status = q.get("status") ?? "active";
  const sex = q.get("sex") ?? "";
  const flag = q.get("flag") ?? "";
  const offset = +(q.get("offset") ?? 0);
  const limit = +(q.get("limit") ?? 50);
  const digits = term.replace(/\D/g, "");
  const n = digits && digits.length <= 5 ? +digits : null;
  const low = term.toLowerCase();
  let rows = items.filter((a) => {
    if (term) {
      const hit = (a.name ?? "").toLowerCase().includes(low)
        || (!!digits && (a.inzh ?? "").includes(digits))
        || (n !== null && (a.inv_no === n || a.tenure.includes(n)));
      if (!hit) return false;
    }
    if (group && a.group_code !== group) return false;
    if (status === "active" && a.status !== "active") return false;
    if (status === "gone" && a.status === "active") return false;
    if (sex && a.sex !== sex) return false;
    if (flag && !(flags[flag] ?? []).includes(a.id)) return false;
    return true;
  });
  const key = (a: Row) => [
    n !== null && a.inv_no === n ? 0 : 1,
    term && (a.inzh ?? "") === term.toUpperCase() ? 0 : 1,
    a.status === "active" ? 0 : 1,
    a.inv_no ?? -1,
    a.id,
  ];
  rows = rows.sort((x, y) => {
    const a = key(x), b = key(y);
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return (a[i] as number) - (b[i] as number);
    return 0;
  });
  return { total: rows.length, items: rows.slice(offset, offset + limit) };
}
