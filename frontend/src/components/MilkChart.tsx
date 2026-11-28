import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { fmtDate } from "../api";

type P = { date: string; milk: number | null; fat?: number | null; protein?: number | null; scc: number | null; dim?: number | null; lactation: number | null; suspicious: boolean };

const MONTHS = ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
const kg = (v: number) => v.toLocaleString("ru-RU", { maximumFractionDigits: 1 });

/**
 * Control milkings by date: daily yield in kg, one lactation at a time (switcher when there are several).
 * Hover or tap shows the date and value; dots ringed in red had somatic cells ≥ 400 thousand/ml.
 * Suspicious records (flagged by the import) stay out of the line.
 */
export default function MilkChart({ points }: { points: P[] }) {
  const data = useMemo(() => points.filter((p) => p.milk != null && !p.suspicious), [points]);
  const lacts = useMemo(() => [...new Set(data.map((p) => p.lactation ?? 0))].sort((a, b) => a - b), [data]);
  const [lact, setLact] = useState<number | "all">(lacts.at(-1) ?? "all");
  const [hover, setHover] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [W, setW] = useState(720);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(Math.max(280, el.clientWidth)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const shown = data.filter((p) => lact === "all" || (p.lactation ?? 0) === lact);
  const narrow = W < 520;
  const H = narrow ? 220 : 280, L = 44, R = 14, T = 28, B = 30;
  const t = (d: string) => new Date(d).getTime();
  const x0 = shown.length ? t(shown[0].date) : 0;
  const x1 = shown.length ? Math.max(t(shown[shown.length - 1].date), x0 + 864e5) : 1;
  const top = shown.length ? Math.max(...shown.map((p) => p.milk!)) : 10;
  const step = top > 60 ? 20 : top > 24 ? 10 : 5; // round ticks: 0, 10, 20…
  const yMax = Math.max(step, Math.ceil(top / step) * step);
  const X = (d: string) => L + ((t(d) - x0) / (x1 - x0)) * (W - L - R);
  const Y = (v: number) => T + (1 - v / yMax) * (H - T - B);
  const line = shown.map((p, i) => `${i ? "L" : "M"}${X(p.date).toFixed(1)},${Y(p.milk!).toFixed(1)}`).join("");
  const area = shown.length ? `${line}L${X(shown[shown.length - 1].date).toFixed(1)},${Y(0)}L${X(shown[0].date).toFixed(1)},${Y(0)}Z` : "";
  const yTicks = Array.from({ length: yMax / step + 1 }, (_, i) => i * step);
  // month ticks, thinned to fit
  const xTicks: number[] = [];
  if (shown.length) {
    const d = new Date(x0);
    d.setDate(1);
    d.setMonth(d.getMonth() + 1);
    while (d.getTime() <= x1) {
      xTicks.push(d.getTime());
      d.setMonth(d.getMonth() + 1);
    }
  }
  const every = Math.max(1, Math.ceil(xTicks.length / (narrow ? 4 : 8)));

  // redraw the line when the lactation changes
  useEffect(() => {
    const el = path.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const len = el.getTotalLength();
    el.style.transition = "none";
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len}`;
    el.getBoundingClientRect();
    el.style.transition = "stroke-dashoffset .7s cubic-bezier(.22,1,.36,1)";
    el.style.strokeDashoffset = "0";
  }, [lact, W]);

  if (data.length === 0) return <div className="empty">Нет данных по удоям</div>;

  const pick = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    const x = clientX - r.left;
    let best = 0;
    shown.forEach((p, i) => {
      if (Math.abs(X(p.date) - x) < Math.abs(X(shown[best].date) - x)) best = i;
    });
    setHover(best);
  };
  const h = hover != null ? shown[hover] : null;
  const avg = shown.reduce((s, p) => s + p.milk!, 0) / (shown.length || 1);
  const peak = shown.reduce((m, p) => (p.milk! > m.milk! ? p : m), shown[0]);

  return (
    <div className="mc">
      <div className="mc-head">
        <div>
          <div className="faint">Удой за сутки по контрольным дойкам, кг</div>
          {shown.length > 0 && (
            <div className="mc-sum">
              <span><b>{kg(avg)}</b> кг в среднем</span>
              <span><b>{kg(peak.milk!)}</b> кг пик, {fmtDate(peak.date)}</span>
              <span><b>{shown.length}</b> доек</span>
            </div>
          )}
        </div>
        {lacts.length > 1 && (
          <div className="row" style={{ gap: 8 }}>
            <span className="faint">Лактация</span>
            <div className="seg" role="group" aria-label="Лактация">
            {lacts.map((l) => (
              <button key={l} aria-pressed={lact === l} aria-label={`${l}-я лактация`} onClick={() => { setLact(l); setHover(null); }}>{l || "—"}</button>
            ))}
            <button aria-pressed={lact === "all"} onClick={() => { setLact("all"); setHover(null); }}>Все</button>
            </div>
          </div>
        )}
      </div>

      <div ref={box} className="mc-fig" style={{ height: H }}
        onMouseMove={(e) => pick(e.clientX)} onMouseLeave={() => setHover(null)}
        onTouchStart={(e) => pick(e.touches[0].clientX)} onTouchMove={(e) => pick(e.touches[0].clientX)}>
        <svg width={W} height={H} role="img" aria-label={`График удоя, ${shown.length} контрольных доек`}>
          {yTicks.map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} stroke="var(--line-2)" />
              <text x={L - 8} y={Y(v) + 4} fontSize="11" textAnchor="end" fill="var(--ink-3)">{v}</text>
            </g>
          ))}
          <text x={L - 8} y={T - 14} fontSize="11" textAnchor="end" fill="var(--ink-3)">кг</text>
          {xTicks.map((x, i) => {
            if (i % every) return null;
            const d = new Date(x);
            const px = L + ((x - x0) / (x1 - x0)) * (W - L - R);
            return (
              <text key={x} x={px} y={H - 10} fontSize="11" textAnchor="middle" fill="var(--ink-3)">
                {MONTHS[d.getMonth()]}{d.getMonth() === 0 || i === 0 ? ` ${String(d.getFullYear()).slice(2)}` : ""}
              </text>
            );
          })}
          <path d={area} fill="var(--accent)" opacity=".08" />
          <path ref={path} d={line} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          {shown.map((p, i) => (
            <circle key={i} cx={X(p.date)} cy={Y(p.milk!)} r={hover === i ? 5 : narrow ? 2.5 : 3}
              fill={hover === i ? "var(--accent)" : "var(--paper)"}
              stroke={(p.scc ?? 0) >= 400 ? "var(--stop)" : "var(--accent)"} strokeWidth={(p.scc ?? 0) >= 400 ? 2 : 1.5} />
          ))}
          {h && <line x1={X(h.date)} x2={X(h.date)} y1={T} y2={Y(0)} stroke="var(--ink-3)" strokeDasharray="3 3" />}
        </svg>
        {h && (
          <div className="mc-tip" style={{ left: Math.min(Math.max(X(h.date), 80), W - 80), top: Math.max(Y(h.milk!) - 12, 8) }}>
            <b>{kg(h.milk!)} кг</b>
            <span>{fmtDate(h.date)}{h.dim != null ? ` · ${h.dim}-й день` : ""}</span>
            {h.scc != null && <span className={h.scc >= 400 ? "hi" : ""}>соматика {h.scc} тыс./мл</span>}
          </div>
        )}
      </div>
      <p className="faint" style={{ marginTop: 8 }}>
        <svg width="10" height="10" aria-hidden><circle cx="5" cy="5" r="3.5" fill="none" stroke="var(--stop)" strokeWidth="2" /></svg> соматические клетки ≥ 400 тыс./мл
      </p>
    </div>
  );
}
