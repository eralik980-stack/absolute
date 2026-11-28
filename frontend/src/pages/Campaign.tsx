import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api, ApiError, fmtDate, heads } from "../api";
import { ErrorBox, Loading, Tag, useApi, useSession } from "../components/ui";

type Row = { id: number; inv_no: number; inzh: string; name: string | null; group: string; last: string | null; state: string; campaign: string };
type List = { action: string; kind: string; as_of: string; count: number; items: Row[] };

const ACTIONS = ["Исследование на лейкоз", "Туберкулинизация", "Исследование на бруцеллёз", "Вакцинация против ящура",
  "Вакцинация против сибирской язвы", "Вакцинация против ИРТ, ВД, ПГ-3"];

/** One act for a whole campaign: everyone due is ticked, the vet unticks who was not done
 *  and marks the few positives. Saving files every record at once. */
export default function Campaign() {
  const { can, toast } = useSession();
  const [params, setParams] = useSearchParams();
  const action = params.get("action") ?? ACTIONS[0];
  const { data, error, reload } = useApi<List>(`/api/campaign?action=${encodeURIComponent(action)}`);
  const [skip, setSkip] = useState<Set<number>>(new Set());
  const [pos, setPos] = useState<Set<number>>(new Set());
  const [group, setGroup] = useState("");
  const [form, setForm] = useState({ date: new Date().toISOString().slice(0, 10), batch: "", method: "" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const groups = useMemo(() => [...new Set(data?.items.map((x) => x.group) ?? [])], [data]);
  const shown = (data?.items ?? []).filter((x) => !group || x.group === group);
  const chosen = shown.filter((x) => !skip.has(x.id));
  const isTest = data?.kind === "test";
  const toggle = (set: Set<number>, id: number) => { const n = new Set(set); n.has(id) ? n.delete(id) : n.add(id); return n; };

  const save = async () => {
    if (!chosen.length) return;
    const posNote = isTest && pos.size ? ` Положительных: ${[...pos].filter((id) => !skip.has(id)).length}.` : "";
    if (!confirm(`Внести «${action}» для ${heads(chosen.length)} от ${fmtDate(form.date)}?${posNote}`)) return;
    setBusy(true);
    setErr(null);
    try {
      const r = await api.post<{ message: string }>("/api/campaign", {
        date: form.date, action, batch: form.batch || null, method: form.method || null,
        items: chosen.map((x) => ({ animal_id: x.id, result: isTest ? (pos.has(x.id) ? "positive" : "negative") : null })),
      });
      toast(r.message);
      setSkip(new Set());
      setPos(new Set());
      reload();
    } catch (e) {
      setErr((e as ApiError).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>Ветеринарная кампания</h1>
          <p className="muted">Список тех, кому положено мероприятие по графику комплекса. Снимите отметку с тех, кого не обработали, отметьте положительных — и внесите всех одним актом.</p>
        </div>
      </div>
      <div className="row">
        <select className="input" value={action} onChange={(e) => { setParams({ action: e.target.value }); setSkip(new Set()); setPos(new Set()); setGroup(""); }} aria-label="Мероприятие">
          {ACTIONS.map((a) => <option key={a}>{a}</option>)}
        </select>
        <select className="input" value={group} onChange={(e) => setGroup(e.target.value)} aria-label="Группа">
          <option value="">Все группы</option>{groups.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>
      {error && <ErrorBox msg={error} />}
      {!data ? <Loading what="Собираем список" /> : data.count === 0 ? (
        <div className="panel empty">По этому мероприятию сейчас все обработаны по графику.</div>
      ) : (
        <>
          <section className="panel panel-pad">
            <div className="grid g3">
              <label className="field">Дата<input className="input" type="date" value={form.date} max={new Date().toISOString().slice(0, 10)} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
              <label className="field">Серия препарата<input className="input" value={form.batch} placeholder="напр. 12-26" onChange={(e) => setForm({ ...form, batch: e.target.value })} /></label>
              <label className="field">Препарат / метод<input className="input" value={form.method} placeholder={isTest ? "РИД" : "вакцина"} onChange={(e) => setForm({ ...form, method: e.target.value })} /></label>
            </div>
            <div className="row" style={{ marginTop: 16, justifyContent: "space-between" }}>
              <span><b>{heads(chosen.length)}</b> <span className="faint">из {shown.length} в списке{isTest && pos.size ? `, положительных: ${[...pos].filter((id) => !skip.has(id)).length}` : ""}</span></span>
              {can("vet_action") ? (
                <button className="btn primary" disabled={busy || !chosen.length} onClick={save}>{busy ? "Вносим…" : `Внести ${heads(chosen.length)}`}</button>
              ) : <span className="faint">Вносит ветврач</span>}
            </div>
            {err && <div style={{ marginTop: 12 }}><ErrorBox msg={err} /></div>}
          </section>
          <section className="panel scroll-x">
            <table>
              <thead><tr>
                <th><input type="checkbox" aria-label="Все" checked={chosen.length === shown.length} onChange={(e) => setSkip(e.target.checked ? new Set() : new Set(shown.map((x) => x.id)))} /></th>
                <th>Животное</th><th>Группа</th><th>Последний раз</th>{isTest && <th>Результат</th>}
              </tr></thead>
              <tbody>
                {shown.map((x) => (
                  <tr key={x.id} style={skip.has(x.id) ? { opacity: 0.45 } : undefined}>
                    <td><input type="checkbox" aria-label={`инв. ${x.inv_no}`} checked={!skip.has(x.id)} onChange={() => setSkip(toggle(skip, x.id))} /></td>
                    <td><span className="inv"><Tag inv={x.inv_no} size="sm" /> {x.name ?? <span className="faint">{x.inzh}</span>}</span></td>
                    <td>{x.group}</td>
                    <td>{x.last ? fmtDate(x.last) : <span className="faint">ни разу</span>}{x.state === "overdue" && <span className="pill warn" style={{ marginLeft: 6 }}>пропущена кампания</span>}</td>
                    {isTest && (
                      <td>
                        <button className={`btn sm ${pos.has(x.id) ? "danger" : ""}`} disabled={skip.has(x.id)} aria-pressed={pos.has(x.id)} onClick={() => setPos(toggle(pos, x.id))}>
                          {pos.has(x.id) ? "положительно" : "отрицательно"}
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  );
}
