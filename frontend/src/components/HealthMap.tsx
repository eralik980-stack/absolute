import { useState } from "react";
import { AnimalLink, Loading, useApi } from "./ui";

type HSite = { code: string; label: string; short: string; group: string; cases: number; animals: number };
type HMap = {
  sites: HSite[];
  repeats: { id: number; inv_no: number | null; name: string | null; group: string | null; label: string; count: number }[];
  repeat_count: number; hoof_unknown: number; hoof_total: number; udder_unknown: number; udder_total: number;
};

/** Herd page: every treatment of the cows in the herd, laid out by place on the body. */
export default function HealthMap({ groups }: { groups: { code: string | null; name: string; total: number }[] }) {
  const [g, setG] = useState("");
  const { data: s } = useApi<HMap>(g ? `/api/health-map?group=${g}` : "/api/health-map", [g]);
  const at = (c: string) => s?.sites.find((x) => x.code === c);
  const quad = (codes: string[]) => {
    const max = Math.max(1, ...codes.map((c) => at(c)?.cases ?? 0));
    return (
      <div className="hm-quad">
        {codes.map((c) => {
          const x = at(c);
          return (
            <div key={c} className={`hm-cell ${x?.cases ? "" : "zero"}`}>
              <b className="num">{x?.cases ?? 0}</b>
              <span>{x?.label.split(": ")[1] ?? c}</span>
              <i style={{ width: `${((x?.cases ?? 0) / max) * 100}%` }} />
              <small>{x?.animals ?? 0} коров</small>
            </div>
          );
        })}
      </div>
    );
  };
  return (
    <section className="panel">
      <header><h2>Где болит стадо</h2><span className="faint">все лечения животных в стаде, по месту на теле</span></header>
      <div className="panel-pad stack" style={{ gap: 14 }}>
        <div className="chips">
          <button aria-pressed={!g} onClick={() => setG("")}>Всё стадо</button>
          {groups.filter((x) => x.code && x.total > 0).map((x) => (
            <button key={x.code} aria-pressed={g === x.code} onClick={() => setG(x.code ?? "")}>{x.name}</button>
          ))}
        </div>
        {!s ? <Loading what="Раскладываем лечения по телу" /> : (
          <>
            <div className="hm-grid">
              <div>
                <h3>Вымя <span className="faint">вид сзади: сверху передние четверти</span></h3>
                {quad(["udder_fl", "udder_fr", "udder_rl", "udder_rr"])}
                <p className="hm-gap"><b className="num">{s.udder_unknown}</b> из {s.udder_total} маститов записаны без четверти.</p>
              </div>
              <div>
                <h3>Копыта <span className="faint">сверху передние ноги</span></h3>
                {quad(["hoof_fl", "hoof_fr", "hoof_rl", "hoof_rr"])}
                <p className="hm-gap"><b className="num">{s.hoof_unknown}</b> из {s.hoof_total} случаев — нога не записана. С BoviID врач отмечает ногу одним касанием.</p>
              </div>
            </div>
            <div className="figures">
              <div className="ov-fig"><b className="num">{at("uterus")?.cases ?? 0}</b><span>матка, послед, стельность</span></div>
              <div className="ov-fig"><b className="num">{at("metabolic")?.cases ?? 0}</b><span>обмен веществ: кетоз, кальций</span></div>
              <div className="ov-fig stop"><b className="num">{s.repeat_count}</b><span>коров с повторным маститом в той же четверти</span></div>
            </div>
            {s.repeats.length > 0 && (
              <table>
                <thead><tr><th>Повтор в одной четверти — риск атрофии</th><th>Четверть</th><th className="r">Раз</th></tr></thead>
                <tbody>
                  {s.repeats.slice(0, 10).map((r) => (
                    <tr key={`${r.id}-${r.label}`}>
                      <td><AnimalLink a={r} /><div className="faint">{r.group}</div></td>
                      <td>{r.label}</td>
                      <td className="r num">{r.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      </div>
    </section>
  );
}
