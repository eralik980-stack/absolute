import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, fmtDate, heads, plural } from "../api";
import { Tag, useApi, useSession } from "../components/ui";
import { VoiceButton } from "../components/VoiceEntry";

type Hit = { id: number; inv_no: number | null; inzh: string | null; name: string | null; sex: string | null; group: string | null; status: string; status_label: string; exit_date: string | null; birth_date: string | null };
type Herd = { as_of: string; active: number; pregnant: number; groups: { code: string | null; name: string; category: string; total: number }[] };

// barns on the conditional scheme: a reading aid, not the farm's real floor plan
const BARNS: { title: string; cats: string[] }[] = [
  { title: "Телятник", cats: ["calves"] },
  { title: "Молодняк", cats: ["heifers", "in_calf"] },
  { title: "Дойный корпус", cats: ["milking"] },
  { title: "Сухостой, родильное, госпиталь", cats: ["dry", "maternity", "hospital"] },
];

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
            <span style={{ marginLeft: "auto" }}><VoiceButton /></span>
          </div>
        )}
      </section>

      <nav className="quick" aria-label="Быстрый доступ">
        <QuickLink to="/plan" title="План дня" sub={taskTotal === null ? "…" : <><em>{taskTotal}</em> {plural(taskTotal, "задача", "задачи", "задач")} на неделю</>} />
        <QuickLink to="/herd" title="Стадо" sub={herd.data ? <><em>{heads(herd.data.active)}</em>, стельных {herd.data.pregnant}</> : "…"} />
        <QuickLink to="/stoplist" title="Стоп-лист" sub={stop.data ? (stop.data.count ? <><em className="stop">{stop.data.count}</em> — молоко не сдавать</> : "молоко можно сдавать") : "…"} />
        <QuickLink to="/data" title="Данные" sub={openIssues === null ? "…" : <><em>{openIssues}</em> {plural(openIssues, "вопрос", "вопроса", "вопросов")} к записям</>} />
      </nav>

      {herd.data && (
        <section className="scheme" aria-label="Условная схема комплекса">
          <div className="scheme-head">
            <h2>Где сейчас стадо</h2>
            <span className="faint">Условная схема по группам, не план помещений · на {fmtDate(herd.data.as_of)}</span>
          </div>
          <div className="barns">
            {BARNS.map((b) => {
              const gs = herd.data!.groups.filter((g) => b.cats.includes(g.category) && g.code);
              if (!gs.length) return null;
              return (
                <div className="barn" key={b.title}>
                  <h3>{b.title}</h3>
                  {gs.map((g) => (
                    <Link key={g.code} className="pen" to={`/animals?group=${g.code}`}>
                      <span className="fill" style={{ width: `${(g.total / max) * 100}%` }} />
                      <b>{g.name}</b>
                      <span>{g.total}</span>
                    </Link>
                  ))}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

function QuickLink({ to, title, sub }: { to: string; title: string; sub: React.ReactNode }) {
  return (
    <Link to={to}>
      <span className="q-t">{title}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
      <span className="q-s">{sub}</span>
    </Link>
  );
}
