import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { api, ApiError, type User } from "../api";

// ---------- session ----------
export type Meta = {
  as_of: string;
  groups: { code: string; name: string; category: string }[];
  bulls: { code: string; name: string; breed: string }[];
  users: User[];
  has_data: boolean;
};

type Session = {
  user: User | null;
  meta: Meta | null;
  signIn: (u: User) => void;
  signOut: () => void;
  can: (perm: string) => boolean;
  toast: (msg: string, err?: boolean) => void;
  reloadMeta: () => void;
};
export const SessionCtx = createContext<Session>(null as unknown as Session);
export const useSession = () => useContext(SessionCtx);

// ---------- data loading ----------
export function useApi<T>(url: string | null, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!url) return;
    let alive = true;
    setLoading(true);
    setError(null);
    api
      .get<T>(url)
      .then((d) => alive && setData(d))
      .catch((e: ApiError) => alive && setError(e.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, tick, ...deps]);
  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { data, error, loading, reload };
}

export function Loading({ what = "Загружаем" }: { what?: string }) {
  return <div className="loading">{what}…</div>;
}

export function ErrorBox({ msg }: { msg: string }) {
  return <div className="err-box" role="alert">{msg}</div>;
}

// ---------- the ear tag ----------
export function Tag({ inv, size, gone }: { inv: number | null | undefined; size?: "sm" | "lg"; gone?: boolean }) {
  return (
    <span className={`tag ${size ?? ""} ${gone ? "gone" : ""}`} aria-label={`инв. ${inv ?? "без номера"}`}>
      <b>{inv ?? "—"}</b>
      {size !== "sm" && <small>инв. №</small>}
    </span>
  );
}

export function AnimalLink({ a }: { a: { id: number; inv_no: number | null; name?: string | null; status?: string } }) {
  return (
    <Link className="inv" to={`/animals/${a.id}`}>
      <Tag inv={a.inv_no} size="sm" gone={a.status !== undefined && a.status !== "active" && a.status !== "в стаде"} />
      <span>{a.name ?? <span className="faint">без клички</span>}</span>
    </Link>
  );
}

export function Modal({ title, onClose, children, footer }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <header>
          <h2>{title}</h2>
          <button className="x" onClick={onClose} aria-label="Закрыть">×</button>
        </header>
        <div className="body">{children}</div>
        {footer && <footer>{footer}</footer>}
      </div>
    </div>
  );
}

export function Figure({ value, label, tone, to }: { value: ReactNode; label: string; tone?: "stop" | "warn"; to?: string }) {
  const inner = (
    <>
      <b>{value}</b>
      <span>{label}</span>
    </>
  );
  return to ? (
    <Link to={to} className={`figure ${tone ?? ""}`}>{inner}</Link>
  ) : (
    <div className={`figure ${tone ?? ""}`}>{inner}</div>
  );
}

// ---------- brand ----------
export function Logo({ to = "/" }: { to?: string }) {
  // a wordmark, set in the heading face; no badge
  return (
    <Link to={to} className="brand" aria-label="BoviID — на главную">
      <span className="wm">Bovi<em>ID</em></span>
      <small>паспорт стада</small>
    </Link>
  );
}

// ---------- remark about the data: neutral panel, icon carries the level ----------
export function Remark({ level, children }: { level: string; children: ReactNode }) {
  const d = level === "critical"
    ? "M12 3l9.5 16.5h-19L12 3zm0 6v5m0 3v.01"
    : level === "warning"
      ? "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5v5m0 3v.01"
      : "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 8v5m0-8v.01";
  return (
    <div className={`flag ${level}`} role={level === "critical" ? "alert" : undefined}>
      <svg className="fi" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
      <div>{children}</div>
    </div>
  );
}

// ---------- appearance: black and white, square corners — one look, no switch ----------
export function applyLook() {
  const r = document.documentElement;
  r.dataset.palette = "mono";
  r.dataset.corners = "square";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#ffffff");
}
