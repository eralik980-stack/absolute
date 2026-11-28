import { useState } from "react";
import { fmtDate } from "../api";

type P = { date: string; milk: number | null; scc: number | null; lactation: number | null; suspicious: boolean };

const COLORS = ["#edece8", "#93b1d3", "#86bf94", "#dcae5c", "#a7a8a3", "#7fa8a0"];

/** Daily yield at each control milking, one line per lactation; red dots mark somatic cells ≥ 400k. */
export default function MilkChart({ points }: { points: P[] }) {
  const [hover, setHover] = useState<P | null>(null);
  const data = points.filter((p) => p.milk != null && !p.suspicious);
  if (data.length === 0) return <p className="muted">Нет достоверных замеров</p>;
  const W = 860, H = 260, L = 40, R = 12, T = 14, B = 30;
  const t = (d: string) => new Date(d).getTime();
  const x0 = t(data[0].date), x1 = Math.max(t(data[data.length - 1].date), x0 + 1);
  const yMax = Math.ceil(Math.max(...data.map((p) => p.milk!)) / 10) * 10;
  const X = (d: string) => L + ((t(d) - x0) / (x1 - x0)) * (W - L - R);
  const Y = (v: number) => T + (1 - v / yMax) * (H - T - B);
  const byLact = new Map<number, P[]>();
  data.forEach((p) => byLact.set(p.lactation ?? 0, [...(byLact.get(p.lactation ?? 0) ?? []), p]));
  const years: number[] = [];
  for (let y = new Date(x0).getFullYear() + 1; y <= new Date(x1).getFullYear(); y++) years.push(y);
  return (
    <figure style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Удой по контрольным дойкам">
        {Array.from({ length: yMax / 10 + 1 }, (_, i) => i * 10).map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} stroke="var(--line)" />
            <text x={L - 6} y={Y(v) + 4} fontSize="11" textAnchor="end" fill="var(--ink-3)">{v}</text>
          </g>
        ))}
        {years.map((y) => {
          const xx = X(`${y}-01-01`);
          return <g key={y}><line x1={xx} x2={xx} y1={T} y2={H - B} stroke="var(--line)" /><text x={xx} y={H - 10} fontSize="11" textAnchor="middle" fill="var(--ink-3)">{y}</text></g>;
        })}
        {[...byLact.entries()].map(([no, pts], i) => (
          <g key={no}>
            <polyline fill="none" stroke={COLORS[i % COLORS.length]} strokeWidth="2.2" strokeLinejoin="round"
              points={pts.map((p) => `${X(p.date)},${Y(p.milk!)}`).join(" ")} />
            {pts.map((p) => (
              <circle key={p.date} cx={X(p.date)} cy={Y(p.milk!)} r={(p.scc ?? 0) >= 400 ? 5 : 3.2}
                fill={(p.scc ?? 0) >= 400 ? "var(--stop)" : COLORS[i % COLORS.length]} stroke="var(--paper)" strokeWidth="1.2"
                onMouseEnter={() => setHover(p)} onMouseLeave={() => setHover(null)} />
            ))}
          </g>
        ))}
        <text x={L} y={T - 2} fontSize="11" fill="var(--ink-3)">кг/сут</text>
      </svg>
      <figcaption className="faint" style={{ minHeight: 20 }}>
        {hover
          ? `${fmtDate(hover.date)}: ${hover.milk} кг, лактация ${hover.lactation ?? "—"}${hover.scc != null ? `, соматика ${hover.scc} тыс./мл` : ""}`
          : "Линия — одна лактация. Красная точка — соматические клетки ≥ 400 тыс./мл (признак скрытого мастита)."}
      </figcaption>
    </figure>
  );
}
