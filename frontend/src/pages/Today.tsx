import { useState } from "react";
import { Link } from "react-router-dom";
import { fmtDate, heads } from "../api";
import { AnimalLink, ErrorBox, Figure, Loading, useApi, useSession } from "../components/ui";
import { VoiceButton } from "../components/VoiceEntry";

type Item = { id: number; inv_no: number | null; name: string | null; group: string | null; date: string; late: boolean; detail: string };
type Tasks = {
  as_of: string;
  lists: Record<string, Item[]> & { withdrawal: { id: number; inv_no: number; name: string | null; group: string; drug: string; release: string; days_left: number; diagnosis: string }[] };
  counts: Record<string, number>;
  campaigns: { action: string; month: string; heads: number }[];
};

const ACTION_FULL: Record<string, string> = { "Лейкоз": "Исследование на лейкоз", "Туберкулёз": "Туберкулинизация", "Бруцеллёз": "Исследование на бруцеллёз", "Ящур": "Вакцинация против ящура", "Сибирская язва": "Вакцинация против сибирской язвы", "ИРТ, ВД, ПГ-3": "Вакцинация против ИРТ, ВД, ПГ-3" };

const LISTS: { key: string; title: string; who: string[]; hint: string }[] = [
  { key: "calving", title: "Ожидаемые отёлы", who: ["zootech", "operator", "manager"], hint: "по дате стельного осеменения + 280 дней" },
  { key: "preg_check", title: "УЗИ на стельность", who: ["zootech", "vet", "manager"], hint: "30–40 дней после осеменения" },
  { key: "dry_off", title: "Запуск в сухостой", who: ["zootech", "operator", "manager"], hint: "за 60 дней до отёла" },
  { key: "service", title: "Готовы к осеменению", who: ["zootech", "manager"], hint: "50+ дней после отёла, не стельные" },
  { key: "vet", title: "Ветмероприятия: пропуски и повторы", who: ["vet", "manager", "zootech"], hint: "пропущенные кампании, повторное исследование на лейкоз" },
  { key: "identify", title: "Пробирковать и внести в ИСЖ", who: ["zootech", "vet", "operator", "manager"], hint: "срок: 7 дней + 14 рабочих дней от рождения" },
];

export default function Today() {
  const { user } = useSession();
  const [days, setDays] = useState(7);
  const { data, error, reload } = useApi<Tasks>(`/api/tasks?days=${days}`);
  if (error) return <ErrorBox msg={error} />;
  if (!data) return <Loading />;
  const mine = LISTS.filter((l) => l.who.includes(user!.role));
  const rest = LISTS.filter((l) => !l.who.includes(user!.role));
  const wd = data.lists.withdrawal;
  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>План на {fmtDate(data.as_of)}</h1>
          <p className="muted">Что нужно сделать по стаду. Списки собраны из журналов осеменений, отёлов, лечения и ветмероприятий.</p>
        </div>
        <div className="row">
        <VoiceButton onSaved={reload} />
        <div className="seg" role="group" aria-label="Горизонт">
          {[1, 7, 14, 30].map((d) => (
            <button key={d} aria-pressed={days === d} onClick={() => setDays(d)}>{d === 1 ? "Сегодня" : `${d} дн.`}</button>
          ))}
        </div>
        </div>
      </div>

      {wd.length > 0 && (
        <Link to="/stoplist" className="flag critical" style={{ textDecoration: "none" }}>
          <span style={{ fontSize: 20 }} aria-hidden>⛔</span>
          <span>
            Молоко {wd.length} {wd.length === 1 ? "коровы" : "коров"} нельзя сдавать в общий танк:{" "}
            {wd.map((w) => `инв. ${w.inv_no} (до ${fmtDate(w.release)})`).join(", ")}. Открыть стоп-лист.
          </span>
        </Link>
      )}

      <div className="figures">
        {LISTS.map((l) => (
          <Figure key={l.key} value={data.counts[l.key] ?? 0} label={l.title} tone={l.key === "vet" && data.counts.vet ? "warn" : undefined} />
        ))}
      </div>

      {data.campaigns.length > 0 && (
        <section className="panel">
          <header><h2>Ближайшие ветеринарные кампании</h2><span className="faint">по графику комплекса</span></header>
          <table>
            <tbody>
              {data.campaigns.map((c) => (
                <tr key={c.action + c.month}>
                  <td>{c.action}</td>
                  <td>{c.month}</td>
                  <td><Link className="btn sm" to={`/campaign?action=${encodeURIComponent(ACTION_FULL[c.action] ?? c.action)}`}>Список</Link></td>
                  <td className="r"><b>{heads(c.heads)}</b> {c.heads % 10 === 1 && c.heads % 100 !== 11 ? "подлежит" : "подлежат"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {["vet", "manager"].includes(user!.role) && <MastitisWatch />}

      <div className="grid g2">
        {[...mine, ...rest].map((l) => (
          <TaskList key={l.key} title={l.title} hint={l.hint} items={data.lists[l.key] ?? []} />
        ))}
      </div>
    </div>
  );
}

function TaskList({ title, hint, items }: { title: string; hint: string; items: Item[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, 8);
  return (
    <section className="panel">
      <header>
        <h2>{title} <span className="faint">{items.length}</span></h2>
        <span className="faint">{hint}</span>
      </header>
      {items.length === 0 ? (
        <div className="empty">Ничего не запланировано</div>
      ) : (
        <table>
          <tbody>
            {shown.map((it, i) => (
              <tr key={`${it.id}-${i}`}>
                <td><AnimalLink a={it} /></td>
                <td className="muted">{it.group ?? "—"}<div className="faint">{it.detail}</div></td>
                <td className="r">{it.late ? <span className="pill stop">{fmtDate(it.date)}</span> : fmtDate(it.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {items.length > 8 && (
        <div style={{ padding: 12 }}>
          <button className="btn sm" onClick={() => setAll(!all)}>{all ? "Свернуть" : `Показать все ${items.length}`}</button>
        </div>
      )}
    </section>
  );
}

type Watch = { count: number; threshold: number; items: { id: number; inv_no: number; name: string | null; group: string; date: string; scc: number; milk: number; in_a_row: number }[] };

function MastitisWatch() {
  const { data } = useApi<Watch>("/api/mastitis-watch");
  const [all, setAll] = useState(false);
  if (!data || data.count === 0) return null;
  const shown = all ? data.items : data.items.slice(0, 6);
  return (
    <section className="panel">
      <header>
        <h2>Скрытый мастит: осмотреть <span className="faint">{data.count}</span></h2>
        <span className="faint">соматика ≥ {data.threshold} тыс./мл на последней контрольной дойке, лечения не было</span>
      </header>
      <table>
        <tbody>
          {shown.map((x) => (
            <tr key={x.id}>
              <td><AnimalLink a={x} /><div className="faint">{x.group}</div></td>
              <td className="r num"><b style={{ color: x.scc >= 700 ? "var(--stop)" : undefined }}>{Math.round(x.scc)}</b> <span className="faint">тыс./мл</span></td>
              <td className="r">{x.in_a_row > 1 ? <span className="pill stop">{x.in_a_row} дойки подряд</span> : <span className="pill warn">впервые</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {data.count > 6 && <div style={{ padding: 12 }}><button className="btn sm" onClick={() => setAll(!all)}>{all ? "Свернуть" : `Показать все ${data.count}`}</button></div>}
    </section>
  );
}
