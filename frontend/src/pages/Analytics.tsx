import { fmtDate } from "../api";
import { AnimalLink, ErrorBox, Figure, Loading, useApi } from "../components/ui";

type Rate = { key: string | number; services: number; rate: number | null; breed?: string };
type A = {
  as_of: string;
  conception: { overall: number; services: number; by_bull: Rate[]; by_technician: Rate[]; by_semen: Rate[]; by_heat: Rate[]; by_month: Rate[]; by_year: Rate[]; by_technician_year: Record<string, Record<string, number>> };
  inbreeding: { count: number; share: number; father: number; grandfather: number; by_year: Record<string, number>; by_technician: Record<string, number>; recent: { id: number; inv_no: number; name: string | null; date: string; bull: string; relation: string; technician: string; result: string | null; status: string }[] };
  subclinical_mastitis: { count: number; threshold: number; untreated_high_all_time: number; high_all_time: number; items: { id: number; inv_no: number; name: string | null; group: string; date: string; scc: number; milk: number; dim: number; in_a_row: number }[] };
  culling: { involuntary: number; by_cause: { cause: string; count: number; share: number }[]; by_reason: { reason: string; count: number }[] };
  leukosis: { positive_animals: number; open_in_herd: number; open_overdue: number; in_milking: number; cleared: number; late_retest: number; culled: number; refs: string[]; items: { id: number; inv_no: number; name: string | null; positive_since: string; last_test: string; retest_due: string | null; retested_after_days: number | null; state: string; status: string; active: boolean; group: string | null }[] };
};

const pct = (v: number | null | undefined) => (v == null ? "—" : `${v.toLocaleString("ru-RU")}%`);
const MONTHS = ["", "янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];

function Bars({ rows, overall, label }: { rows: Rate[]; overall?: number; label: (r: Rate) => string }) {
  const max = Math.max(...rows.map((r) => r.rate ?? 0), overall ?? 0);
  return (
    <table>
      <tbody>
        {rows.map((r) => (
          <tr key={String(r.key)}>
            <td style={{ width: "34%" }}>{label(r)}{r.breed && r.breed !== "Голштинская" && <div className="faint">{r.breed}</div>}</td>
            <td>
              <div className="bar" style={{ height: 12, background: "transparent" }}>
                <span style={{ width: `${((r.rate ?? 0) / max) * 100}%`, background: overall && (r.rate ?? 0) < overall - 3 ? "var(--warn)" : "var(--ink-2)" }} />
              </div>
            </td>
            <td className="r num" style={{ width: 70 }}><b>{pct(r.rate)}</b></td>
            <td className="r faint num" style={{ width: 70 }}>{r.services}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Cases per year, compared fairly: the bar is the monthly rate, so a year still in progress is not under-counted. */
function YearBars({ byYear, asOf }: { byYear: Record<string, number>; asOf: string }) {
  const lastYear = asOf.slice(0, 4);
  const lastMonths = +asOf.slice(5, 7);
  const rows = Object.entries(byYear).map(([y, n]) => {
    const months = y === lastYear ? lastMonths : 12;
    return { y, n, months, perMonth: n / months, partial: months < 12 };
  });
  const max = Math.max(...rows.map((r) => r.perMonth));
  const first = rows[0], last = rows[rows.length - 1];
  const growth = first && last ? last.perMonth / first.perMonth : null;
  return (
    <figure className="yb">
      <figcaption>
        <b>Случаев в среднем за месяц</b>
        {growth && growth > 1.2 && <span>в {growth.toLocaleString("ru-RU", { maximumFractionDigits: 1 })} раза больше, чем в {first.y}</span>}
      </figcaption>
      <div className="yb-plot" style={{ ["--n" as string]: rows.length }}>
        {rows.map((r) => (
          <div key={r.y} className="yb-col">
            <span className="yb-val num">{r.perMonth.toLocaleString("ru-RU", { maximumFractionDigits: 1 })}</span>
            <i className={r.partial ? "partial" : ""} style={{ height: `${(r.perMonth / max) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="yb-axis" style={{ ["--n" as string]: rows.length }}>
        {rows.map((r) => (
          <div key={r.y}>
            <b>{r.y}</b>
            <span className="num">{r.n}</span>
            <span>{r.partial ? `за ${r.months} мес.` : "за год"}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

export default function Analytics() {
  const { data, error } = useApi<A>("/api/analytics");
  if (error) return <ErrorBox msg={error} />;
  if (!data) return <Loading what="Сводим журналы" />;
  const c = data.conception, ib = data.inbreeding, sm = data.subclinical_mastitis, lk = data.leukosis;
  const best = c.by_bull[0], worst = c.by_bull[c.by_bull.length - 1];
  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>Что видно, когда журналы сведены вместе</h1>
          <p className="muted">Выводы по данным комплекса за 2022–2026 годы. Каждая цифра раскрывается до конкретных животных.</p>
        </div>
      </div>

      <div className="figures">
        <Figure value={ib.count} label={`близкородственных осеменений (${pct(ib.share)})`} tone="warn" />
        <Figure value={sm.count} label="коров со скрытым маститом без лечения" tone={sm.count ? "stop" : undefined} />
        <Figure value={lk.open_in_herd} label="положительных на лейкоз без подтверждения" tone={lk.open_in_herd ? "stop" : undefined} />
        <Figure value={pct(c.overall)} label="оплодотворяемость от осеменения" />
      </div>

      <section className="panel">
        <header><h2>Близкородственные осеменения растут каждый год</h2></header>
        <div className="panel-pad stack" style={{ paddingTop: 16 }}>
          <p style={{ maxWidth: "72ch" }}>
            В {ib.father} случаях корову осеменили семенем её собственного отца, в {ib.grandfather} — деда по матери.
            Причина системная: тёлки собственного воспроизводства дорастают до случки, а семя закупают от тех же быков,
            и техник не видит родословную в момент осеменения. Близкородственные телята чаще слабые, хуже растут и дают меньше молока.
          </p>
          <YearBars byYear={ib.by_year} asOf={data.as_of} />
          <p className="faint">Как BoviID это закрывает: при вводе осеменения система показывает родство каждого быка с коровой и не даёт сохранить близкородственное без явного подтверждения.</p>
        </div>
        <details style={{ padding: "0 20px 16px" }}>
          <summary style={{ cursor: "pointer", fontWeight: 600 }}>Последние случаи</summary>
          <table style={{ marginTop: 8 }}><tbody>
            {ib.recent.slice(0, 15).map((x, i) => (
              <tr key={i}><td><AnimalLink a={x} /></td><td>{fmtDate(x.date)}</td><td>{x.bull}</td><td><span className="pill warn">{x.relation}</span></td><td className="faint">{x.technician}</td></tr>
            ))}
          </tbody></table>
        </details>
      </section>

      <div className="grid g2" style={{ alignItems: "start" }}>
        <section className="panel">
          <header><h2>Скрытый мастит</h2><span className="faint">соматика ≥ {sm.threshold} тыс./мл, не лечили</span></header>
          <div className="panel-pad" style={{ paddingBottom: 8 }}>
            <p className="muted">
              За всё время {sm.untreated_high_all_time} из {sm.high_all_time} доек с соматикой выше 700 тыс./мл не сопровождались лечением.
              Мастит и вымя — {pct(data.culling.by_cause.find((x) => x.cause === "Мастит и вымя")?.share)} вынужденной выбраковки.
            </p>
          </div>
          <table><tbody>
            {sm.items.slice(0, 12).map((x) => (
              <tr key={x.id}>
                <td><AnimalLink a={x} /><div className="faint">{x.group}</div></td>
                <td className="r num"><b style={{ color: x.scc >= 700 ? "var(--stop)" : undefined }}>{Math.round(x.scc)}</b><div className="faint">тыс./мл</div></td>
                <td>{x.in_a_row > 1 ? <span className="pill stop">{x.in_a_row} дойки подряд</span> : <span className="pill warn">впервые</span>}<div className="faint">{fmtDate(x.date)}, {x.milk} кг</div></td>
              </tr>
            ))}
          </tbody></table>
        </section>

        <section className="panel">
          <header><h2>Лейкоз и Ветеринарные правила РК</h2><span className="faint">{lk.in_milking} в дойке</span></header>
          <div className="panel-pad stack" style={{ paddingBottom: 8, gap: 8 }}>
            <p className="muted">
              Положительный РИД был у {lk.positive_animals} животных. У {lk.open_in_herd} в стаде он ничем не закрыт: нет ни подтверждения ИФА,
              ни повторного исследования, хотя срок по правилам прошёл ({lk.open_overdue}). Ещё у {lk.late_retest} повторное
              исследование сделали через год, а не через 6 месяцев.
            </p>
            <p className="faint">{lk.refs.join("; ")}: положительный РИД уточняют ИФА и гематологией; подтверждённых — изоляция и санубой не позднее 15 дней; при отрицательной гематологии — повтор через 6 месяцев.</p>
          </div>
          <table><tbody>
            {lk.items.filter((x) => x.active && x.state === "open").map((x) => (
              <tr key={x.id}><td><AnimalLink a={x} /><div className="faint">{x.group}</div></td><td>РИД+ {fmtDate(x.positive_since)}</td><td className="r"><span className="pill stop">повтор до {fmtDate(x.retest_due)}</span></td></tr>
            ))}
          </tbody></table>
        </section>
      </div>

      <section className="panel">
        <header><h2>Оплодотворяемость по быкам</h2><span className="faint">доля стельных по УЗИ · средняя {pct(c.overall)}</span></header>
        <div className="panel-pad" style={{ paddingBottom: 0 }}>
          <p className="muted">Лучший бык — {best.key} ({pct(best.rate)}), худший — {worst.key} ({pct(worst.rate)}). На каждые 100 осеменений разница — {Math.round((best.rate ?? 0) - (worst.rate ?? 0))} стельностей, то есть доз семени, гормонов и дней без молока.</p>
        </div>
        <Bars rows={c.by_bull} overall={c.overall} label={(r) => String(r.key)} />
      </section>

      <div className="grid g2" style={{ alignItems: "start" }}>
        <section className="panel">
          <header><h2>По техникам</h2></header>
          <Bars rows={c.by_technician} overall={c.overall} label={(r) => String(r.key)} />
          <table><thead><tr><th>Техник</th>{c.by_year.map((y) => <th key={y.key} className="r">{y.key}</th>)}</tr></thead>
            <tbody>{Object.entries(c.by_technician_year).map(([t, ys]) => (
              <tr key={t}><td>{t}</td>{c.by_year.map((y) => <td key={y.key} className="r num">{ys[String(y.key)] ?? "—"}</td>)}</tr>
            ))}</tbody></table>
        </section>
        <section className="panel">
          <header><h2>По семени и сезону</h2></header>
          <Bars rows={[...c.by_semen, ...c.by_heat]} overall={c.overall} label={(r) => String(r.key)} />
          <Bars rows={c.by_month} overall={c.overall} label={(r) => MONTHS[+r.key]} />
        </section>
      </div>

      <section className="panel">
        <header><h2>Почему коровы уходят из стада</h2><span className="faint">{data.culling.involuntary} случаев вынужденного выбытия</span></header>
        <table><tbody>
          {data.culling.by_cause.map((x) => (
            <tr key={x.cause}><td style={{ width: "34%" }}>{x.cause}</td><td><div className="bar" style={{ height: 12, background: "transparent" }}><span style={{ width: `${x.share}%`, background: "var(--ink-2)" }} /></div></td><td className="r num" style={{ width: 70 }}><b>{pct(x.share)}</b></td><td className="r faint num" style={{ width: 70 }}>{x.count}</td></tr>
          ))}
        </tbody></table>
      </section>
    </div>
  );
}
