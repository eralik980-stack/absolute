// Thin API client. The demo signs in by role: the role key travels in X-User,
// the surname typed at sign-in in X-User-Name. The surname only labels the audit log —
// what may be written is decided by the role on the server.

export type User = { key: string; name: string; role: string; role_label: string; duties: string; can: string[]; surname?: string };

const KEY = "boviid.user";

// sessionStorage: a fresh visit (new tab, reopened browser) starts from the landing and sign-in
export function storedUser(): User | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function storeUser(u: User | null) {
  try {
    if (u) sessionStorage.setItem(KEY, JSON.stringify(u));
    else sessionStorage.removeItem(KEY);
  } catch {
    /* private mode: the session simply won't persist */
  }
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export const STATIC = import.meta.env.VITE_STATIC === "1";

async function request<T>(method: string, url: string, body?: unknown): Promise<T> {
  if (STATIC) {
    const { staticRequest } = await import("./staticApi");
    return staticRequest<T>(method, url, body);
  }
  const headers: Record<string, string> = {};
  const u = storedUser();
  if (u) headers["X-User"] = u.key;
  if (u?.surname) headers["X-User-Name"] = encodeURIComponent(u.surname);
  let payload: BodyInit | undefined;
  if (body instanceof FormData) payload = body;
  else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }
  const res = await fetch(url, { method, headers, body: payload });
  if (!res.ok) {
    let msg = `Ошибка ${res.status}`;
    try {
      const j = await res.json();
      if (typeof j.detail === "string") msg = j.detail;
      else if (Array.isArray(j.detail)) msg = "Проверьте поля: " + j.detail.map((d: { loc: string[] }) => d.loc.at(-1)).join(", ");
    } catch {
      /* not json */
    }
    throw new ApiError(res.status, msg);
  }
  return res.json() as Promise<T>;
}

export const api = {
  get: <T,>(url: string) => request<T>("GET", url),
  post: <T,>(url: string, body?: unknown) => request<T>("POST", url, body),
};

// ---------- formatting ----------
export const NONE = "Нет записи";

export function fmtDate(d?: string | null): string {
  if (!d) return NONE;
  const [y, m, day] = d.slice(0, 10).split("-");
  return `${day}.${m}.${y}`;
}

export function plural(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b > 1 && b < 5) return few;
  if (b === 1) return one;
  return many;
}

export const heads = (n: number) => `${n.toLocaleString("ru-RU")} ${plural(n, "голова", "головы", "голов")}`;
export const SEX: Record<string, string> = { F: "тёлка / корова", M: "бычок" };
