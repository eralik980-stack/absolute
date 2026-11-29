import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fmtDate, NONE } from "../api";
import CowStage from "../components/CowStage";
import { AnimalLink, ErrorBox, Loading, Remark, Tag, useApi } from "../components/ui";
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
    treatments: { id: number; date: string; diagnosis: string; detail: string | null; category?: string; drug: string | null; dose: string | null; route: string | null; course_days: number | null; withdrawal_days: number | null; milk_release: string | null; vet: string | null; source: Src }[];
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

const TABS = ["История", "Родословная", "Воспроизводство", "Удои", "Здоровье", "Источники"] as const;

// the four states a zootechnician asks about, plus "no data"
const REPRO: Record<string, { label: string; tone: string }> = {
  pregnant: { label: "стельная", tone: "ok" },
  open: { label: "яловая", tone: "warn" },
  awaiting_check: { label: "ожидает УЗИ", tone: "info" },
  heifer: { label: "не осеменялась", tone: "" },
};
export const reproOf = (state: string | null | undefined) => (state && REPRO[state]) || { label: "нет данных", tone: "" };

export default function Passport() {
  const { id } = useParams();
  const { data: p, error, reload } = useApi<PassportData>(`/api/animals/${id}`, [id]);
  const [tab, setTab] = useState<(typeof TABS)[number]>("История");
  useEffect(() => {
    if (p) document.title = `${p.animal.name ?? `Инв. ${p.animal.inv_no ?? ""}`} — BoviID`;
    return () => { document.title = "BoviID — паспорт стада"; };
  }, [p]);
  if (error) return <div className="main"><ErrorBox msg={error} /></div>;
  if (!p) return <div className="main"><Loading what="Собираем историю животного" /></div>;
  const a = p.animal;
  const active = a.status === "active";
  const sex = a.sex === "M" ? "бычок" : a.sex === "F" ? (p.reproduction.calvings.length ? "корова" : "тёлка") : null;
  const repro = reproOf(p.reproduction.state);
  const latest = p.timeline.reduce<PassportData["timeline"][number] | null>((m, e) => (!m || e.date > m.date ? e : m), null);
  return (
    <div className="pp">
      <section className="pp-stage" aria-label="3D-вид животного">
        <CowStage word={a.name ?? (a.inv_no != null ? String(a.inv_no) : null)} inv={a.inv_no} inzh={a.inzh} latest={latest} breed={a.breed} birth={a.birth_date} asOf={p.as_of} treatments={p.health.treatments} />
      </section>

      <div className="pp-body">
        <Link to="/" className="pp-back no-print">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M15 18l-6-6 6-6" /></svg>
          К поиску
        </Link>
        <h1 className="pp-name">{a.name ?? "Без клички"}{a.inv_no != null && <span className="pp-no"> · № {a.inv_no}</span>}</h1>
        <div className="pp-ids">
          <Tag inv={a.inv_no} size="sm" gone={!active} />
          <span className="faint">инв. № {a.inv_no ?? NONE}</span>
          <span className="inzh" title="ИНЖ — индивидуальный номер животного">{a.inzh ?? "ИНЖ: нет записи"}</span>
          {active ? <span className="pill ok">в стаде</span> : <span className="pill">{a.status_label} {fmtDate(a.exit_date)}</span>}
        </div>

        <dl className="pp-facts">
          <div><dt>Порода</dt><dd>{a.breed ?? <span className="none">{NONE}</span>}</dd></div>
          <div><dt>Группа</dt><dd>{active ? a.group ?? <span className="none">{NONE}</span> : <span className="none">выбыла</span>}</dd></div>
          <div><dt>Дата рождения</dt><dd>{a.birth_date ? fmtDate(a.birth_date) : <span className="none">{NONE}</span>}{a.age ? <span className="faint"> · {a.age}</span> : null}</dd></div>
          <div><dt>Пол</dt><dd>{sex ?? <span className="none">{NONE}</span>}</dd></div>
          <div><dt>Воспроизводство</dt><dd>{a.sex === "M" || !active ? <span className="none">{active ? "—" : "не ведётся"}</span> : <span className={`pill ${repro.tone}`}>{repro.label}</span>}</dd></div>
          <div><dt>Происхождение</dt><dd>{a.origin ?? <span className="none">{NONE}</span>}</dd></div>
        </dl>
        {p.reproduction.expected_calving && (
          <p className="faint" style={{ marginTop: 10 }}>Отёл ожидается {fmtDate(p.reproduction.expected_calving)}{p.reproduction.bull ? `, бык ${p.reproduction.bull}` : ""}</p>
        )}

        <div className="pp-actions no-print">
          {active && <EntryActions p={p} onDone={reload} />}
          <Link className="btn ghost" to={`/animals/${a.id}/certificate`}>Справка для ветконтроля и продажи</Link>
        </div>

        {p.flags.length > 0 && (
          <div className="stack pp-section" style={{ gap: 8 }}>
            {p.flags.map((f, i) => (
              <Remark key={i} level={f.level}>
                {f.text}{f.refs && <div className="faint" style={{ fontWeight: 400, marginTop: 2 }}>{f.refs.join("; ")}</div>}
              </Remark>
            ))}
          </div>
        )}

        <div className="pp-section">
          <Completeness c={p.completeness} />
        </div>

        <div className="pp-section">
          <div className="tabs" role="tablist" aria-label="Разделы паспорта">
            {TABS.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>
          <div role="tabpanel" key={tab} className="fade-in">
            {tab === "История" && <Timeline p={p} />}
            {tab === "Родословная" && <Pedigree p={p} />}
            {tab === "Воспроизводство" && <Repro p={p} />}
            {tab === "Удои" && <Milk p={p} />}
            {tab === "Здоровье" && <Health p={p} />}
            {tab === "Источники" && <Sources p={p} />}
          </div>
        </div>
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
        <p className="none" style={{ marginTop: 6 }}>{NONE}</p>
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
          <p style={{ marginTop: 6 }}><b>{ped.sire?.name ?? NONE}</b></p>
          {ped.sire_ref && ped.sire_ref !== ped.sire?.code && <p className="faint">в реестре записан как «{ped.sire_ref}»</p>}
        </div>
        <Person b={ped.maternal_grandmother} label="Бабушка по матери" />
        <div className="panel panel-pad">
          <div className="faint">Дед по матери</div>
          <p style={{ marginTop: 6 }}><b>{ped.maternal_grandsire?.name ?? NONE}</b></p>
        </div>
      </div>
      <section className="panel">
        <header><h2>Потомство <span className="faint">{p.offspring.length}</span></h2></header>
        {p.offspring.length === 0 ? <div className="empty">Телят нет</div> : (
          <table>
            <thead><tr><th>Телёнок</th><th>Пол</th><th>Родился</th><th>Отец</th><th>Статус</th></tr></thead>
            <tbody>
              {p.offspring.map((c) => (
                <tr key={c.id}><td><AnimalLink a={c} /></td><td>{c.sex === "F" ? "тёлочка" : c.sex === "M" ? "бычок" : "—"}</td><td>{fmtDate(c.birth_date)}</td><td>{c.sire ?? <span className="none">{NONE}</span>}</td><td>{c.status_label}</td></tr>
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
  const st = reproOf(r.state);
  return (
    <div className="stack">
      {p.animal.sex !== "M" && p.animal.status !== "active" && (
        <section className="panel panel-pad">
          <div className="faint">Состояние</div>
          <div style={{ fontSize: 20, fontWeight: 600, marginTop: 2 }}>{p.animal.status_label} {fmtDate(p.animal.exit_date)}</div>
          <p className="faint" style={{ marginTop: 6 }}>Животное выбыло — ниже история осеменений и отёлов до выбытия.</p>
        </section>
      )}
      {p.animal.sex !== "M" && p.animal.status === "active" && (
        <section className="panel panel-pad">
          <div className="faint">Состояние на {fmtDate(p.as_of)}</div>
          <div style={{ marginTop: 6 }}><span className={`pill ${st.tone}`} style={{ fontSize: 16.5, padding: "3px 12px" }}>{st.label}</span></div>
          <dl className="dl" style={{ marginTop: 14 }}>
            {r.since && (<><dt>{r.state === "pregnant" ? "Осеменение" : "С даты"}</dt><dd>{fmtDate(r.since)}{r.bull ? ` · ${r.bull}` : ""}</dd></>)}
            {r.days_pregnant != null && (<><dt>Дней стельности</dt><dd>{r.days_pregnant}</dd></>)}
            {r.expected_calving && (<><dt>Ожидаемый отёл</dt><dd>{fmtDate(r.expected_calving)}</dd></>)}
            {r.dry_off && (<><dt>Запуск</dt><dd>{fmtDate(r.dry_off)}</dd></>)}
            {r.check_from && (<><dt>УЗИ с</dt><dd>{fmtDate(r.check_from)}</dd></>)}
            {r.days_open != null && (<><dt>Дней без стельности</dt><dd>{r.days_open}</dd></>)}
            {r.services_since_calving != null && (<><dt>Осеменений после отёла</dt><dd>{r.services_since_calving}</dd></>)}
          </dl>
          {!r.state && <p className="faint" style={{ marginTop: 8 }}>Нет записей об осеменении и УЗИ.</p>}
        </section>
      )}
      <section className="panel">
        <header><h2>Отёлы <span className="faint">{r.calvings.length}</span></h2></header>
        {r.calvings.length === 0 ? <div className="empty">Отёлов не было</div> : (
          <div className="scroll-x"><table>
            <thead><tr><th>Дата</th><th>Лактация</th><th>Ход</th><th>Телёнок</th><th>Особенности</th></tr></thead>
            <tbody>
              {r.calvings.map((c) => (
                <tr key={c.id}>
                  <td>{fmtDate(c.date)}</td><td>{c.lactation}</td><td>{EASE[c.ease] ?? <span className="none">{NONE}</span>}</td>
                  <td>{c.calf_id ? <Link to={`/animals/${c.calf_id}`}>инв. {c.calf_inv}</Link> : c.calf_inv ? `инв. ${c.calf_inv}` : NONE} {c.calf_sex === "F" ? "тёлочка" : "бычок"}{c.calf_weight ? `, ${c.calf_weight} кг` : ""}</td>
                  <td>{[c.twins && "двойня", c.calf_died && "телёнок не выжил", c.retained_placenta && "задержание последа"].filter(Boolean).join(", ") || "без особенностей"}</td>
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
  if (p.milk.length === 0) return <div className="panel empty">Нет данных по удоям</div>;
  return (
    <div className="stack">
      <div className="panel panel-pad"><MilkChart points={p.milk} /></div>
      <section className="panel">
        <header><h2>Лактации</h2><span className="faint">удой за сутки по контрольным дойкам</span></header>
        <table>
          <thead><tr><th>Лактация</th><th>Отёл</th><th className="r">Доек</th><th className="r">Средний, кг</th><th className="r">Пик, кг</th><th className="r">Соматика ≥ 400 тыс.</th></tr></thead>
          <tbody>
            {p.lactations.map((l) => (
              <tr key={l.no}><td>{l.no || "—"}</td><td>{fmtDate(l.calving_date)}</td><td className="r">{l.tests}</td><td className="r">{l.avg_milk ?? <span className="none">{NONE}</span>}</td><td className="r">{l.peak_milk ?? <span className="none">{NONE}</span>}</td><td className="r">{l.high_scc ? <span className="pill warn">{l.high_scc}</span> : 0}</td></tr>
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
                  <td>{s.last_result === "positive" ? <span className="pill stop">положительно</span> : s.last_result === "negative" ? <span className="pill ok">отрицательно</span> : <span className="none">{NONE}</span>}</td>
                  <td>{s.state === "overdue" ? <span className="pill stop">пропущена: {s.campaign}</span> : s.state === "due" ? <span className="pill warn">{s.campaign}</span> : s.campaign ?? <span className="none">{NONE}</span>}</td>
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
              <tr key={v.id}><td>{fmtDate(v.date)}</td><td>{v.action}</td><td>{v.method}</td><td>{v.batch}</td><td>{v.result === "positive" ? <span className="pill stop">положительно</span> : v.result === "negative" ? "отрицательно" : <span className="none">{NONE}</span>}</td></tr>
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
