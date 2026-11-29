import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import TagScan from "./TagScan";

type Hit = { id: number; inv_no: number | null; inzh: string | null; name: string | null; status_label: string; group: string; status: string };

/** Always-visible search: nickname, inventory no. or official ID. "/" focuses it. */
export default function QuickFind() {
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const [scan, setScan] = useState(false);
  const box = useRef<HTMLInputElement>(null);
  const nav = useNavigate();

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) {
        e.preventDefault();
        box.current?.focus();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  useEffect(() => {
    const text = q.trim();
    if (!text) return setHits([]);
    const t = setTimeout(() => {
      api.get<{ items: Hit[] }>(`/api/animals?q=${encodeURIComponent(text)}&status=all&limit=8`)
        .then((r) => { setHits(r.items); setSel(0); })
        .catch(() => setHits([]));
    }, 160);
    return () => clearTimeout(t);
  }, [q]);

  const go = (id: number) => {
    setOpen(false);
    setQ("");
    nav(`/animals/${id}`);
  };

  return (
    <div className="qf">
      <div className="qf-box">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5" />
        </svg>
        <input ref={box} value={q} placeholder="Кличка, инв. № или ИНЖ" aria-label="Найти животное"
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, hits.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
            if (e.key === "Enter" && hits[sel]) go(hits[sel].id);
            if (e.key === "Escape") box.current?.blur();
          }} />
        <kbd aria-hidden>/</kbd>
        <button className="qf-scan" onClick={() => setScan(true)} title="Сфотографировать бирку">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M8 12h8" />
          </svg>
          Скан бирки
        </button>
      </div>
      {open && q.trim() && (
        <ul className="qf-list" role="listbox">
          {hits.length === 0 && <li className="faint qf-none">Не нашли «{q}». Попробуйте последние цифры ИНЖ.</li>}
          {hits.map((h, i) => (
            <li key={h.id} role="option" aria-selected={i === sel} className={i === sel ? "on" : ""}
              onMouseDown={() => go(h.id)} onMouseEnter={() => setSel(i)}>
              <span className={`tag sm ${h.status !== "active" ? "gone" : ""}`}><b>{h.inv_no ?? "—"}</b></span>
              <span><b>{h.name ?? "без клички"}</b><small>ИНЖ {h.inzh ?? "—"} · {h.group || h.status_label}</small></span>
            </li>
          ))}
        </ul>
      )}
      {scan && <TagScan onClose={() => setScan(false)} onPick={(id) => { setScan(false); go(id); }} />}
    </div>
  );
}
