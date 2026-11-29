import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, fmtDate, plural } from "../api";
import { Tag, useApi, useSession } from "../components/ui";
import { VoiceButton } from "../components/VoiceEntry";

type Hit = { id: number; inv_no: number | null; inzh: string | null; name: string | null; sex: string | null; group: string | null; status: string; status_label: string; exit_date: string | null; birth_date: string | null };
type Herd = { as_of: string; active: number; pregnant: number; awaiting_check: number; groups: { code: string | null; name: string; category: string; total: number }[] };

function greeting() {
  const h = new Date().getHours();
  return h < 5 ? "Доброй ночи" : h < 12 ? "Доброе утро" : h < 18 ? "Добрый день" : "Добрый вечер";
}

export default function Workspace() {
  const { user } = useSession();
  const nav = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<{ q: string; total: number; items: Hit[] } | null>(null);
  const [sel, setSel] = useState(0);

  const herd = useApi<Herd>("/api/herd");
  const tasks = useApi<{ counts?: Record<string, number>; lists: Record<string, unknown[]> }>("/api/tasks");
  const stop = useApi<{ count: number }>("/api/withdrawal");
  const issues = useApi<{ open: number }[]>("/api/issues/summary");

  // "/" focuses the search from anywhere on the page
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  useEffect(() => {
    const term = q.trim();
    if (!term) {
      setHits(null);
      return;
    }
    let alive = true;
    const t = setTimeout(() => {
      api.get<{ total: number; items: Hit[] }>(`/api/animals?q=${encodeURIComponent(term)}&status=all&limit=12`)
        .then((r) => alive && (setHits({ q: term, ...r }), setSel(0)))
        .catch(() => alive && setHits({ q: term, total: 0, items: [] }));
    }, 160);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [q]);

  // exact number matches first: a collar number is reused, so several animals can carry it
  const ordered = useMemo(() => {
    if (!hits) return [];
    const digits = /^\d{1,5}$/.test(hits.q) ? +hits.q : null;
    const low = hits.q.toLowerCase();
    const rank = (h: Hit) =>
      (digits !== null && h.inv_no === digits ? 0 : h.inzh && h.inzh.toLowerCase() === low ? 0 : h.name?.toLowerCase().startsWith(low) ? 1 : 2) * 10 + (h.status === "active" ? 0 : 1);
    return [...hits.items].sort((a, b) => rank(a) - rank(b));
  }, [hits]);
  const sameNumber = hits && /^\d{1,5}$/.test(hits.q) ? ordered.filter((h) => h.inv_no === +hits.q) : [];

  const onKey = (e: React.KeyboardEvent) => {
    if (!ordered.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(ordered.length - 1, s + 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
    if (e.key === "Enter") nav(`/animals/${ordered[sel].id}`);
    if (e.key === "Escape") setQ("");
  };

  const taskTotal = tasks.data ? Object.values(tasks.data.lists).reduce((n, l) => n + l.length, 0) : null;
  const openIssues = issues.data ? issues.data.reduce((n, i) => n + i.open, 0) : null;
  const max = herd.data ? Math.max(...herd.data.groups.map((g) => g.total)) : 1;

  return (
    <div className="main">
      <section className="ws-hero">
        <p className="muted">{greeting()}, {user?.surname ?? user?.name} · {user?.role_label}</p>
        <h1 style={{ marginTop: 6 }}>Какое животное ищем?</h1>
        <div className="finder" role="combobox" aria-expanded={!!hits} aria-haspopup="listbox" aria-owns="hits">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input ref={input} autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
            placeholder="Кличка, инвентарный номер или ИНЖ" aria-label="Кличка, инвентарный номер или ИНЖ"
            aria-autocomplete="list" aria-controls="hits" aria-activedescendant={ordered[sel] ? `hit-${ordered[sel].id}` : undefined} />
          <kbd aria-hidden>/</kbd>
        </div>

        {hits && (
          <div className="results" id="hits" role="listbox" aria-label="Найденные животные">
            {sameNumber.length > 1 && (
              <div className="note">
                Номер {hits.q} носили {sameNumber.length} {plural(sameNumber.length, "животное", "животных", "животных")}: номер ошейника передаётся после выбытия. Проверьте ИНЖ.
              </div>
            )}
            {ordered.length === 0 ? (
              <div className="empty">Никого не нашли по «{hits.q}». Проверьте номер или попробуйте ИНЖ с бирки.</div>
            ) : (
              ordered.map((h, i) => (
                <Link key={h.id} id={`hit-${h.id}`} role="option" aria-selected={i === sel} to={`/animals/${h.id}`} className="hit" onMouseEnter={() => setSel(i)}>
                  <Tag inv={h.inv_no} size="sm" gone={h.status !== "active"} />
                  <div>
                    <div className="nm">{h.name ?? <span className="none">без клички</span>}</div>
                    <div className="sub">инв. № {h.inv_no ?? "нет"} · {h.sex === "M" ? "бычок" : "тёлка / корова"}{h.birth_date ? ` · ${fmtDate(h.birth_date).slice(-4)} г. р.` : ""}</div>
                  </div>
                  <span className="inzh">{h.inzh ?? "ИНЖ нет"}</span>
                  <span>
                    {h.status === "active"
                      ? <span className="pill ok">{h.group ?? "в стаде"}</span>
                      : <span className="pill">{h.status_label} {fmtDate(h.exit_date)}</span>}
                  </span>
                </Link>
              ))
            )}
            {hits.total > ordered.length && (
              <Link to={`/animals?q=${encodeURIComponent(hits.q)}&status=all`} className="hit" style={{ display: "block", color: "var(--ink-2)" }}>
                Показать все {hits.total} →
              </Link>
            )}
          </div>
        )}
        {!hits && (
          <div className="row" style={{ marginTop: 14 }}>
            <span className="faint">Попробуйте:</span>
            {["Гроза", "1027", "KZT160114935"].map((x) => (
              <button key={x} className="btn sm ghost" onClick={() => { setQ(x); input.current?.focus(); }}>{x}</button>
            ))}
            <span className="row" style={{ marginLeft: "auto", gap: 8 }}>
              <Link to="/scan" className="btn primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>
                Скан бирки
              </Link>
              <VoiceButton />
            </span>
          </div>
        )}
      </section>

      {herd.data && (
        <section className="ov" aria-labelledby="ov-title">
          <div className="ov-head">
            <h2 id="ov-title">Обзор стада</h2>
            <span className="faint">по данным на {fmtDate(herd.data.as_of)}</span>
          </div>
          <div className="ov-figs">
            <Link className="ov-fig" to="/animals">
              <b>{herd.data.active.toLocaleString("ru-RU")}</b>
              <span>{plural(herd.data.active, "голова", "головы", "голов")} в стаде</span>
            </Link>
            <Link className="ov-fig" to="/plan">
              <b>{herd.data.awaiting_check.toLocaleString("ru-RU")}</b>
              <span>ждут УЗИ на стельность</span>
            </Link>
            <Link className={`ov-fig ${stop.data?.count ? "stop" : ""}`} to="/stoplist">
              <b>{stop.data ? stop.data.count : "…"}</b>
              <span>{stop.data && stop.data.count === 0 ? "молоко можно сдавать" : "в стоп-листе по молоку"}</span>
            </Link>
          </div>
          <div className="ov-bars" role="list" aria-label="Головы по группам">
            {herd.data.groups.filter((g) => g.code).map((g) => (
              <Link key={g.code} role="listitem" className="gbar" to={`/animals?group=${g.code}`}
                aria-label={`${g.name}: ${g.total}. Открыть реестр группы`}>
                <span className="nm">{g.name}</span>
                <span className="track"><i style={{ width: `${(g.total / max) * 100}%` }} /></span>
                <span className="n">{g.total}</span>
              </Link>
            ))}
          </div>
          <div className="ov-links">
            <Link className="btn sm ghost" to="/plan">План дня{taskTotal !== null ? ` · ${taskTotal}` : ""}</Link>
            <Link className="btn sm ghost" to="/data">Вопросы к данным{openIssues !== null ? ` · ${openIssues}` : ""}</Link>
            <Link className="btn sm ghost" to="/herd">Подробно о стаде</Link>
          </div>
        </section>
      )}
    </div>
  );
}
