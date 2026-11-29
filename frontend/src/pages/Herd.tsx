import { Link, useNavigate } from "react-router-dom";
import { fmtDate, heads } from "../api";
import HealthMap from "../components/HealthMap";
import { AnimalLink, ErrorBox, Figure, Loading, useApi } from "../components/ui";

type Group = { code: string | null; name: string; category: string; total: number; pregnant?: number; open?: number; awaiting_check?: number; withdrawal?: number; positive?: number; issues?: number };
type Overview = {
  as_of: string; active: number; females: number; males: number; pregnant: number; open: number; awaiting_check: number;
  milk_withdrawal: number; positive_tests: number; with_data_issues: number; incomplete_history: number;
  groups: Group[]; exits_last_year: Record<string, number>;
};
type Incomplete = { total: number; items: { id: number; inv_no: number | null; inzh: string | null; name: string | null; group: string | null; gaps: string[] }[] };

const EXIT: Record<string, string> = { sale: "продажа (бычки на откорм)", breeding_sale: "продажа на племя", cull_sale: "выбраковка с продажей", forced_cull: "вынужденная выбраковка", death: "падёж" };

export default function Herd() {
  const { data, error } = useApi<Overview>("/api/herd");
  const inc = useApi<Incomplete>("/api/herd/incomplete?limit=40");
  const nav = useNavigate();
  if (error) return <ErrorBox msg={error} />;
  if (!data) return <Loading what="Считаем стадо" />;
  const max = Math.max(...data.groups.map((g) => g.total));
  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>Стадо: {heads(data.active)}</h1>
          <p className="muted">Состояние на {fmtDate(data.as_of)} — по группам, воспроизводству, здоровью и полноте истории.</p>
        </div>
      </div>
      <div className="figures">
        <Figure value={data.pregnant} label="стельных" />
        <Figure value={data.open} label="яловых после отёла" />
        <Figure value={data.awaiting_check} label="ждут УЗИ" />
        <Figure value={data.milk_withdrawal} label="молоко в стоп-листе" tone={data.milk_withdrawal ? "stop" : undefined} to="/stoplist" />
        <Figure value={data.positive_tests} label="лейкоз: РИД+ без подтверждения" tone={data.positive_tests ? "stop" : undefined} to="/animals?flag=positive" />
        <Figure value={data.incomplete_history} label="с неполной историей" tone="warn" />
      </div>

      <section className="panel">
        <header><h2>Группы</h2><span className="faint">нажмите на группу, чтобы увидеть животных</span></header>
        <div className="scroll-x"><table>
          <thead><tr><th>Группа</th><th style={{ width: "34%" }}></th><th className="r">Голов</th><th className="r">Стельные</th><th className="r">Яловые</th><th className="r">Ждут УЗИ</th><th className="r">Вопросы к данным</th></tr></thead>
          <tbody>
            {data.groups.map((g) => (
              <tr key={g.name} className="click" onClick={() => nav(`/animals?group=${g.code ?? ""}`)}>
                <td><b>{g.name}</b></td>
                <td>
                  <div className="bar" title={`${g.pregnant ?? 0} стельных, ${g.open ?? 0} яловых`} style={{ width: `${(g.total / max) * 100}%`, minWidth: 8 }}>
                    <span style={{ width: `${((g.pregnant ?? 0) / g.total) * 100}%`, background: "var(--ok)" }} />
                    <span style={{ width: `${((g.awaiting_check ?? 0) / g.total) * 100}%`, background: "var(--info)" }} />
                    <span style={{ width: `${((g.open ?? 0) / g.total) * 100}%`, background: "var(--warn)" }} />
                    <span style={{ flex: 1, background: "#c9d3cc" }} />
                  </div>
                </td>
                <td className="r"><b>{g.total}</b></td>
                <td className="r">{g.pregnant || ""}</td><td className="r">{g.open || ""}</td><td className="r">{g.awaiting_check || ""}</td>
                <td className="r">{g.issues ? <span className="pill warn">{g.issues}</span> : ""}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
        <p className="faint" style={{ padding: "10px 20px" }}>
          <span style={{ color: "var(--ok)" }}>■</span> стельные · <span style={{ color: "var(--info)" }}>■</span> ждут УЗИ · <span style={{ color: "var(--warn)" }}>■</span> яловые · <span style={{ color: "#c9d3cc" }}>■</span> остальные (молодняк, бычки)
        </p>
      </section>

      <div className="grid g2" style={{ alignItems: "start" }}>
        <section className="panel">
          <header><h2>Неполная история <span className="faint">{inc.data?.total ?? ""}</span></h2><span className="faint">что исправить в первую очередь</span></header>
          {!inc.data ? <Loading /> : (
            <table><tbody>
              {inc.data.items.map((a) => (
                <tr key={a.id}>
                  <td><AnimalLink a={a} /><div className="faint">{a.group ?? "группа не указана"}</div></td>
                  <td>{a.gaps.map((g) => <span key={g} className={`pill ${g.startsWith("нет ИНЖ") ? "stop" : "warn"}`} style={{ margin: "0 4px 4px 0" }}>{g}</span>)}</td>
                </tr>
              ))}
            </tbody></table>
          )}
        </section>
        <section className="panel">
          <header><h2>Выбытие за 12 месяцев</h2></header>
          <table><tbody>
            {Object.entries(data.exits_last_year).sort((a, b) => b[1] - a[1]).map(([k, v]) => (
              <tr key={k}><td>{EXIT[k] ?? k}</td><td className="r"><b>{v}</b></td></tr>
            ))}
          </tbody></table>
          <p className="faint" style={{ padding: "10px 20px" }}>По актам выбытия бухгалтерии. <Link to="/animals?status=gone">Все выбывшие</Link></p>
        </section>
      </div>
      <HealthMap groups={data.groups} />
    </div>
  );
}
