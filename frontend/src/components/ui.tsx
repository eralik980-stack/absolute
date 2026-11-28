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
export function Mark({ size = 28 }: { size?: number }) {
  // an ear tag seen from the front: the product's one recognisable object
  return (
    <svg width={size} height={size * 1.12} viewBox="0 0 100 112" aria-hidden>
      <defs>
        <linearGradient id="mk" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#f3d25e" />
          <stop offset="1" stopColor="#d9ae2c" />
        </linearGradient>
      </defs>
      <path d="M50 0C78 0 100 18 100 46v54a12 12 0 0 1-12 12H12A12 12 0 0 1 0 100V46C0 18 22 0 50 0z" fill="url(#mk)" />
      <circle cx="50" cy="20" r="8" fill="#0e0f10" />
      <text x="50" y="88" textAnchor="middle" fontFamily="Golos Text, system-ui" fontWeight="700" fontSize="34" fill="#1b1707">ID</text>
    </svg>
  );
}

export function Logo({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="brand" aria-label="BoviID — на главную">
      <Mark />
      <span>BoviID<small>паспорт стада</small></span>
    </Link>
  );
}
