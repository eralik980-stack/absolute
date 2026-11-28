import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fmtDate } from "../api";
import { AnimalLink, ErrorBox, Loading, Tag, useApi } from "../components/ui";
import { EntryActions } from "../components/EntryForms";
import MilkChart from "../components/MilkChart";
import { AuditLog } from "./DataQuality";

type Src = { sheet: string; row: number | null; method: string; by?: string } | null;
type Brief = { id: number; inv_no: number | null; inzh: string | null; name: string | null; birth_date: string | null; status: string; status_label: string; group: string | null; sex: string | null; breed?: string | null; sire?: string | null };
export type PassportData = {
  as_of: string;
  animal: Brief & { age: string | null; origin: string | null; origin_country_id: string | null; arrival_date: string | null; group_code: string | null; exit_date: string | null; note: string | null; record_source: string; register_row: number | null; inzh_raw: string | null };
  inv_history: { inv_no: number; from: string | null; to: string | null }[];
  pedigree: { mother: Brief | null; sire: { code: string; name: string } | null; sire_ref: string | null; maternal_grandmother: Brief | null; maternal_grandsire: { code: string; name: string } | null };
  offspring: Brief[];
  reproduction: {
    state: string | null; label: string | null; since?: string; bull?: string; expected_calving?: string; dry_off?: string; days_pregnant?: number; days_open?: number | null; check_from?: string; services_since_calving?: number;
    inseminations: { id: number; date: string; bull: string; sexed: boolean; technician: string; heat: string; check_date: string | null; result: string | null; inbreeding: string | null; source: Src }[];
    calvings: { id: number; date: string; lactation: number; ease: string; calf_sex: string; calf_weight: number | null; calf_inv: number | null; calf_id: number | null; twins: boolean; calf_died: boolean; retained_placenta: boolean; source: Src }[];
  };
  lactations: { no: number; calving_date: string | null; tests: number; avg_milk: number | null; peak_milk: number | null; high_scc: number }[];
  milk: { date: string; milk: number | null; fat: number | null; protein: number | null; scc: number | null; dim: number | null; lactation: number | null; suspicious: boolean; source: Src }[];
  health: {
    treatments: { id: number; date: string; diagnosis: string; detail: string | null; drug: string | null; dose: string | null; route: string | null; course_days: number | null; withdrawal_days: number | null; milk_release: string | null; vet: string | null; source: Src }[];
    vet_actions: { id: number; date: string; kind: string; action: string; method: string | null; batch: string | null; result: string | null; source: Src }[];
    schedule: { action: string; last_date: string | null; last_result: string | null; next_due: string | null; campaign: string | null; state: string }[];
  };
  movements: { date: string; from: string | null; to: string | null; reason: string | null; source: Src }[];
  disposal: { date: string; kind: string; reason: string | null; weight: number | null; act_no: string | null }[];
  flags: { level: string; code: string; text: string; refs?: string[] }[];
  sale_check: { ok: boolean; text: string; ref: string } | null;
  completeness: { score: number; checks: { key: string; label: string; ok: boolean }[] };
  timeline: { date: string; kind: string; title: string; detail: string | null; source: Src }[];
  issues: { id: number; code: string; severity: string; message: string; status: string; sheet: string; row: number | null }[];
};

const TABS = ["История", "Родословная", "Воспроизводство", "Удои", "Здоровье", "Происхождение данных"] as const;

export default function Passport() {
  const { id } = useParams();
  const { data: p, error, reload } = useApi<PassportData>(`/api/animals/${id}`, [id]);
  const [tab, setTab] = useState<(typeof TABS)[number]>("История");
  if (error) return <ErrorBox msg={error} />;
  if (!p) return <Loading what="Собираем историю животного" />;
  const a = p.animal;
  const active = a.status === "active";
  return (
    <div className="stack">
      <div className="panel panel-pad">
        <div className="passport-head">
          <Tag inv={a.inv_no} size="lg" gone={!active} />
          <div className="stack">
            <div>
              <h1>{a.name ?? `Инв. ${a.inv_no ?? "без номера"}`}</h1>
              <p className="muted" style={{ marginTop: 4 }}>
                ИНЖ {a.inzh ?? <span className="pill warn">не указан</span>} · {a.sex === "M" ? "бычок" : a.sex === "F" ? (p.reproduction.calvings.length ? "корова" : "тёлка") : "пол не указан"} · {a.breed ?? "порода не указана"}
                {a.age ? ` · ${a.age}` : ""}
              </p>
            </div>
            <dl className="dl">
              <dt>Статус</dt>
              <dd>{active ? <span className="pill ok">в стаде</span> : <span className="pill">{a.status_label} {fmtDate(a.exit_date)}</span>}{active && a.group ? ` · ${a.group}` : ""}</dd>
              <dt>Рождение</dt>
              <dd>{fmtDate(a.birth_date)}{a.origin ? ` · ${a.origin}` : ""}{a.origin_country_id ? ` · ${a.origin_country_id}` : ""}</dd>
              {a.arrival_date && (<><dt>Поступление</dt><dd>{fmtDate(a.arrival_date)}</dd></>)}
              {p.reproduction.label && (<><dt>Воспроизводство</dt><dd>{p.reproduction.label}{p.reproduction.expected_calving ? `, отёл ожидается ${fmtDate(p.reproduction.expected_calving)}` : ""}</dd></>)}
            </dl>
          </div>
          <div className="stack no-print">
            <Completeness c={p.completeness} />
            <Link className="btn" to={`/animals/${a.id}/certificate`}>Справка для ветконтроля и продажи</Link>
          </div>
        </div>
      </div>

      {p.flags.length > 0 && (
        <div className="stack" style={{ gap: 8 }}>
          {p.flags.map((f, i) => (
            <div key={i} className={`flag ${f.level}`} role={f.level === "critical" ? "alert" : undefined}>
              <div>{f.text}{f.refs && <div className="faint" style={{ fontWeight: 400, marginTop: 2 }}>{f.refs.join("; ")}</div>}</div>
            </div>
          ))}
        </div>
      )}

      {active && <EntryActions p={p} onDone={reload} />}

      <div>
        <div className="tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        {tab === "История" && <Timeline p={p} />}
        {tab === "Родословная" && <Pedigree p={p} />}
        {tab === "Воспроизводство" && <Repro p={p} />}
        {tab === "Удои" && <Milk p={p} />}
        {tab === "Здоровье" && <Health p={p} />}
        {tab === "Происхождение данных" && <Sources p={p} />}
      </div>
    </div>
  );
}

function Completeness({ c }: { c: PassportData["completeness"] }) {
  const missing = c.checks.filter((x) => !x.ok);
  const tone = c.score === 100 ? "var(--ok)" : c.score >= 70 ? "var(--warn)" : "var(--stop)";
  return (
    <div>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <span className="faint">Полнота истории</span>
        <b style={{ color: tone }}>{c.score}%</b>
      </div>
      <div className="bar" style={{ marginTop: 4 }}><span style={{ width: `${c.score}%`, background: tone }} /></div>
      {missing.length > 0 && (
        <ul className="faint" style={{ margin: "6px 0 0", paddingLeft: 18 }}>
          {missing.map((m) => <li key={m.key}>{m.label}</li>)}
        </ul>
      )}
    </div>
  );
}

function SrcNote({ s }: { s: Src }) {
  if (!s) return null;
  if (s.method === "entry") return <span className="src">внесено в BoviID{s.by ? `: ${s.by}` : ""}</span>;
  const how: Record<string, string> = { inv_date: "по инв. № на дату", inzh: "по ИНЖ", inv_name: "по номеру и кличке", name: "по кличке и контексту", manual: "вручную", inzh_new: "по ИНЖ" };
  return <span className="src">{s.sheet}{s.row ? `, строка ${s.row}` : ""} · связано {how[s.method] ?? s.method}</span>;
}

function Timeline({ p }: { p: PassportData }) {
  const [kind, setKind] = useState<string>("all");
  const kinds: [string, string][] = [["all", "Всё"], ["calving", "Отёлы"], ["insemination", "Осеменения"], ["treatment", "Лечение"], ["vet", "Ветмероприятия"], ["movement", "Перемещения"]];
  const items = p.timeline.filter((e) => kind === "all" || e.kind === kind);
  return (
    <div className="panel panel-pad">
      <div className="seg" role="group" aria-label="Фильтр" style={{ marginBottom: 20, flexWrap: "wrap" }}>
        {kinds.map(([k, l]) => <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>{l}</button>)}
      </div>
      <ol className="timeline">
        {items.map((e, i) => (
          <li key={i} className={`k-${e.kind}`}>
            <div className="when">{fmtDate(e.date)}</div>
            <div className="rail"><i /></div>
            <div className="what">
              <b>{e.title}</b>
              {e.detail && <div className="muted">{e.detail}</div>}
              <SrcNote s={e.source} />
            </div>
          </li>
        ))}
      </ol>
      {items.length === 0 && <div className="empty">Записей нет</div>}
    </div>
  );
}

function Person({ b, label }: { b: Brief | null; label: string }) {
  return (
    <div className="panel panel-pad">
      <div className="faint">{label}</div>
      {b ? (
        <div style={{ marginTop: 6 }}>
          <AnimalLink a={b} />
          <div className="faint" style={{ marginTop: 4 }}>{b.inzh ?? "без ИНЖ"} · {fmtDate(b.birth_date)} · {b.status_label}</div>
        </div>
      ) : (
        <p className="muted" style={{ marginTop: 6 }}>не известна</p>
      )}
    </div>
  );
}

function Pedigree({ p }: { p: PassportData }) {
  const ped = p.pedigree;
  return (
    <div className="stack">
      <div className="grid g2">
        <Person b={ped.mother} label="Мать" />
        <div className="panel panel-pad">
          <div className="faint">Отец</div>
          <p style={{ marginTop: 6 }}><b>{ped.sire?.name ?? "не известен"}</b></p>
          {ped.sire_ref && ped.sire_ref !== ped.sire?.code && <p className="faint">в реестре записан как «{ped.sire_ref}»</p>}
        </div>
        <Person b={ped.maternal_grandmother} label="Бабушка по матери" />
        <div className="panel panel-pad">
          <div className="faint">Дед по матери</div>
          <p style={{ marginTop: 6 }}><b>{ped.maternal_grandsire?.name ?? "не известен"}</b></p>
        </div>
      </div>
      <section className="panel">
        <header><h2>Потомство <span className="faint">{p.offspring.length}</span></h2></header>
        {p.offspring.length === 0 ? <div className="empty">Телят нет</div> : (
          <table>
            <thead><tr><th>Телёнок</th><th>Пол</th><th>Родился</th><th>Отец</th><th>Статус</th></tr></thead>
            <tbody>
              {p.offspring.map((c) => (
                <tr key={c.id}><td><AnimalLink a={c} /></td><td>{c.sex === "F" ? "тёлочка" : c.sex === "M" ? "бычок" : "—"}</td><td>{fmtDate(c.birth_date)}</td><td>{c.sire ?? "—"}</td><td>{c.status_label}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

const EASE: Record<string, string> = { easy: "лёгкий", assisted: "с помощью", difficult: "тяжёлый" };

function Repro({ p }: { p: PassportData }) {
  const r = p.reproduction;
  return (
    <div className="stack">
      <section className="panel">
        <header><h2>Отёлы <span className="faint">{r.calvings.length}</span></h2></header>
        {r.calvings.length === 0 ? <div className="empty">Отёлов не было</div> : (
          <div className="scroll-x"><table>
            <thead><tr><th>Дата</th><th>Лактация</th><th>Ход</th><th>Телёнок</th><th>Особенности</th></tr></thead>
            <tbody>
              {r.calvings.map((c) => (
                <tr key={c.id}>
                  <td>{fmtDate(c.date)}</td><td>{c.lactation}</td><td>{EASE[c.ease] ?? "—"}</td>
                  <td>{c.calf_id ? <Link to={`/animals/${c.calf_id}`}>инв. {c.calf_inv}</Link> : c.calf_inv ? `инв. ${c.calf_inv}` : "—"} {c.calf_sex === "F" ? "тёлочка" : "бычок"}{c.calf_weight ? `, ${c.calf_weight} кг` : ""}</td>
                  <td>{[c.twins && "двойня", c.calf_died && "телёнок не выжил", c.retained_placenta && "задержание последа"].filter(Boolean).join(", ") || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        )}
      </section>
      <section className="panel">
        <header><h2>Осеменения <span className="faint">{r.inseminations.length}</span></h2></header>
        {r.inseminations.length === 0 ? <div className="empty">Не осеменялась</div> : (
          <div className="scroll-x"><table>
            <thead><tr><th>Дата</th><th>Бык</th><th>Техник</th><th>Готовность</th><th>УЗИ</th></tr></thead>
            <tbody>
              {[...r.inseminations].reverse().map((i) => (
                <tr key={i.id}>
                  <td>{fmtDate(i.date)}</td>
                  <td>{i.bull}{i.sexed && <span className="pill info" style={{ marginLeft: 6 }}>сексированное</span>}{i.inbreeding && <div><span className="pill warn">{i.inbreeding}</span></div>}</td>
                  <td>{i.technician}</td><td>{i.heat}</td>
                  <td>{i.result === "pregnant" ? <span className="pill ok">стельная</span> : i.result === "open" ? <span className="pill">яловая</span> : <span className="faint">не внесено</span>} <span className="faint">{fmtDate(i.check_date)}</span></td>
                </tr>
              ))}
            </tbody>
          </table></div>
        )}
      </section>
    </div>
  );
}

function Milk({ p }: { p: PassportData }) {
  if (p.milk.length === 0) return <div className="panel empty">Контрольных доек нет</div>;
  return (
    <div className="stack">
      <div className="panel panel-pad"><MilkChart points={p.milk} /></div>
      <section className="panel">
        <header><h2>Лактации</h2><span className="faint">удой за сутки по контрольным дойкам</span></header>
        <table>
          <thead><tr><th>Лактация</th><th>Отёл</th><th className="r">Доек</th><th className="r">Средний, кг</th><th className="r">Пик, кг</th><th className="r">Соматика ≥ 400 тыс.</th></tr></thead>
          <tbody>
            {p.lactations.map((l) => (
              <tr key={l.no}><td>{l.no || "—"}</td><td>{fmtDate(l.calving_date)}</td><td className="r">{l.tests}</td><td className="r">{l.avg_milk ?? "—"}</td><td className="r">{l.peak_milk ?? "—"}</td><td className="r">{l.high_scc ? <span className="pill warn">{l.high_scc}</span> : 0}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

function Health({ p }: { p: PassportData }) {
  const h = p.health;
  return (
    <div className="stack">
      {h.schedule.length > 0 && (
        <section className="panel">
          <header><h2>Плановые ветмероприятия</h2><span className="faint">по графику кампаний комплекса</span></header>
          <table>
            <thead><tr><th>Мероприятие</th><th>Последний раз</th><th>Результат</th><th>Следующая кампания</th></tr></thead>
            <tbody>
              {h.schedule.map((s) => (
                <tr key={s.action}>
                  <td>{s.action}</td><td>{fmtDate(s.last_date)}</td>
                  <td>{s.last_result === "positive" ? <span className="pill stop">положительно</span> : s.last_result === "negative" ? <span className="pill ok">отрицательно</span> : "—"}</td>
                  <td>{s.state === "overdue" ? <span className="pill stop">пропущена: {s.campaign}</span> : s.state === "due" ? <span className="pill warn">{s.campaign}</span> : s.campaign ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
      <section className="panel">
        <header><h2>Лечение <span className="faint">{h.treatments.length}</span></h2></header>
        {h.treatments.length === 0 ? <div className="empty">Не болела</div> : (
          <div className="scroll-x"><table>
            <thead><tr><th>Дата</th><th>Диагноз</th><th>Препарат</th><th>Курс</th><th>Молоко</th><th>Ветврач</th></tr></thead>
            <tbody>
              {[...h.treatments].reverse().map((t) => (
                <tr key={t.id}>
                  <td>{fmtDate(t.date)}</td><td>{t.diagnosis}{t.detail && <div className="faint">{t.detail}</div>}</td>
                  <td>{t.drug}<div className="faint">{t.dose} · {t.route}</div></td><td>{t.course_days} дн.</td>
                  <td>{t.milk_release ? (t.milk_release > p.as_of ? <span className="pill stop">не сдавать до {fmtDate(t.milk_release)}</span> : <span className="faint">ограничение до {fmtDate(t.milk_release)}</span>) : "без ограничений"}</td>
                  <td>{t.vet}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        )}
      </section>
      <section className="panel">
        <header><h2>Вакцинации и исследования <span className="faint">{h.vet_actions.length}</span></h2></header>
        <div className="scroll-x"><table>
          <thead><tr><th>Дата</th><th>Мероприятие</th><th>Препарат / метод</th><th>Серия</th><th>Результат</th></tr></thead>
          <tbody>
            {[...h.vet_actions].reverse().map((v) => (
              <tr key={v.id}><td>{fmtDate(v.date)}</td><td>{v.action}</td><td>{v.method}</td><td>{v.batch}</td><td>{v.result === "positive" ? <span className="pill stop">положительно</span> : v.result === "negative" ? "отрицательно" : "—"}</td></tr>
            ))}
          </tbody>
        </table></div>
      </section>
    </div>
  );
}

function Sources({ p }: { p: PassportData }) {
  const a = p.animal;
  const counts: Record<string, number> = {};
  p.timeline.forEach((e) => { if (e.source) counts[e.source.sheet] = (counts[e.source.sheet] ?? 0) + 1; });
  return (
    <div className="stack">
      <div className="grid g2">
        <section className="panel panel-pad stack">
          <h2>Откуда собран паспорт</h2>
          <table><tbody>{Object.entries(counts).map(([k, v]) => <tr key={k}><td>{k}</td><td className="r">{v} записей</td></tr>)}</tbody></table>
          <p className="faint">
            Запись реестра: {a.record_source === "register" ? `строка ${a.register_row}` : a.record_source === "disposal" ? "животного не было в реестре — восстановлено по акту выбытия" : a.record_source === "calving" ? "животного не было в реестре — восстановлено по журналу отёлов" : "внесено в BoviID"}.
            {a.inzh_raw && a.inzh_raw !== a.inzh ? ` ИНЖ был записан как «${a.inzh_raw}».` : ""}
          </p>
        </section>
        <section className="panel panel-pad stack">
          <h2>Инвентарные номера</h2>
          <p className="faint">Номер ошейника переходит к другим животным после выбытия, поэтому история привязана к ИНЖ и датам.</p>
          <table><tbody>{p.inv_history.map((t, i) => <tr key={i}><td><Tag inv={t.inv_no} size="sm" /></td><td>с {fmtDate(t.from)}</td><td>{t.to ? `по ${fmtDate(t.to)}` : "по сей день"}</td></tr>)}</tbody></table>
        </section>
      </div>
      <AuditLog animalId={a.id} />
      <section className="panel">
        <header><h2>Вопросы к данным <span className="faint">{p.issues.length}</span></h2><Link to="/data" className="faint">все вопросы</Link></header>
        {p.issues.length === 0 ? <div className="empty">Вопросов нет</div> : (
          <table><tbody>{p.issues.map((i) => (
            <tr key={i.id}><td><span className={`pill ${i.severity === "error" ? "stop" : i.severity === "warning" ? "warn" : "info"}`}>{i.status === "resolved" ? "решено" : "открыт"}</span></td><td>{i.message}<div className="faint">{i.sheet}{i.row ? `, строка ${i.row}` : ""}</div></td></tr>
          ))}</tbody></table>
        )}
      </section>
    </div>
  );
}
