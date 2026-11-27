import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { api, ApiError, fmtDate } from "../api";
import { AnimalLink, ErrorBox, Loading, useApi, useSession } from "../components/ui";

type Report = {
  started_at: string; file: string; seconds: number;
  animals: { total: number; from_register: number; restored_from_disposal: number; active: number };
  unification: Record<string, { spellings: number; canonical: number }> & { reused_inventory_numbers: number };
  sheets: Record<string, { rows: number; linked: number; unlinked: number; by_method: Record<string, number> }>;
  fixes: Record<string, number>;
  issues: { total: number };
};
type Summary = { code: string; label: string; severity: string; open: number; resolved: number }[];
type Cand = { id: number; inv_no: number | null; name: string | null; birth_date: string | null; group: string | null; status: string };
type Issue = { id: number; code: string; label: string; severity: string; message: string; sheet: string; row: number | null; status: string; resolution: string | null; resolved_by: string | null; animal: Cand | null; candidates: Cand[] };

const UNI: Record<string, string> = { bulls: "Быки", groups: "Группы", breeds: "Породы", diagnoses: "Диагнозы" };

export default function DataQuality() {
  const rep = useApi<Report>("/api/import/report");
  const sum = useApi<Summary>("/api/issues/summary");
  const [code, setCode] = useState<string>("ambiguous_name");
  if (rep.error && !rep.data) return <Empty />;
  if (!rep.data || !sum.data) return <Loading what="Загружаем отчёт о переносе" />;
  const r = rep.data;
  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>Перенос данных и их качество</h1>
          <p className="muted">
            Девять таблиц, которые службы комплекса вели каждая по-своему, собраны в единую базу. Ничего не выброшено:
            всё, что нельзя было решить автоматически, — в очереди на проверку ниже.
          </p>
        </div>
        <Upload onDone={() => { rep.reload(); sum.reload(); }} />
      </div>

      <div className="figures">
        <div className="figure"><b>{r.animals.total.toLocaleString("ru-RU")}</b><span>животных в паспортах</span></div>
        <div className="figure"><b>{r.animals.restored_from_disposal}</b><span>восстановлено: не было в реестре</span></div>
        <div className="figure"><b>{r.unification.reused_inventory_numbers}</b><span>инв. номеров носили разные животные</span></div>
        <div className="figure"><b>{r.seconds.toLocaleString("ru-RU", { maximumFractionDigits: 1 })} с</b><span>время переноса</span></div>
      </div>

      <div className="grid g2" style={{ alignItems: "start" }}>
        <section className="panel">
          <header><h2>Было → стало</h2><span className="faint">сколько вариантов написания сведено к одному</span></header>
          <table><tbody>
            {Object.entries(UNI).map(([k, l]) => (
              <tr key={k}><td>{l}</td><td className="r"><s className="muted">{r.unification[k].spellings}</s> → <b>{r.unification[k].canonical}</b></td></tr>
            ))}
          </tbody></table>
        </section>
        <section className="panel">
          <header><h2>Привязка записей к животным</h2></header>
          <table><tbody>
            {Object.entries(r.sheets).map(([k, s]) => (
              <tr key={k}><td>{k}</td><td className="r num">{s.linked.toLocaleString("ru-RU")} из {s.rows.toLocaleString("ru-RU")}</td>
                <td className="r">{s.unlinked ? <span className="pill warn">{s.unlinked} на проверку</span> : <span className="pill ok">100%</span>}</td></tr>
            ))}
          </tbody></table>
        </section>
      </div>

      <section className="panel">
        <header><h2>Что исправлено автоматически</h2><span className="faint">файл «{r.file.split(/[\\/]/).pop()}», {fmtDate(r.started_at)}</span></header>
        <div className="scroll-x"><table><tbody>
          {Object.entries(r.fixes).map(([k, v]) => <tr key={k}><td>{k}</td><td className="r num">{v.toLocaleString("ru-RU")}</td></tr>)}
        </tbody></table></div>
      </section>

      <AuditLog />

      <section className="panel">
        <header><h2>Очередь проверки</h2><span className="faint">выберите тип вопроса</span></header>
        <div style={{ padding: 16 }} className="row">
          {sum.data.map((s) => (
            <button key={s.code} className="btn sm" aria-pressed={code === s.code} onClick={() => setCode(s.code)}
              style={code === s.code ? { background: "var(--ink)", color: "#fff", borderColor: "var(--ink)" } : undefined}>
              {s.label} <span className={`pill ${s.severity === "error" ? "stop" : s.severity === "warning" ? "warn" : "info"}`}>{s.open}</span>
            </button>
          ))}
        </div>
        <IssueQueue code={code} onChange={sum.reload} />
      </section>
    </div>
  );
}

function IssueQueue({ code, onChange }: { code: string; onChange: () => void }) {
  const { can, toast } = useSession();
  const [status, setStatus] = useState("open");
  const { data, reload } = useApi<{ total: number; items: Issue[] }>(`/api/issues?code=${code}&status=${status}&limit=30`);
  const resolve = async (i: Issue, animal_id?: number) => {
    try {
      await api.post(`/api/issues/${i.id}/resolve`, { animal_id: animal_id ?? null });
      toast(animal_id ? "Запись привязана к животному" : "Отмечено как проверенное");
      reload();
      onChange();
    } catch (e) {
      toast((e as ApiError).message, true);
    }
  };
  return (
    <div>
      <div className="row" style={{ padding: "0 16px 12px" }}>
        <div className="seg" role="group" aria-label="Статус">
          <button aria-pressed={status === "open"} onClick={() => setStatus("open")}>Открытые</button>
          <button aria-pressed={status === "resolved"} onClick={() => setStatus("resolved")}>Решённые</button>
        </div>
        {data && <span className="faint">{data.total}</span>}
        {!can("issue") && <span className="faint">Решать вопросы могут зоотехник, ветврач и руководитель</span>}
      </div>
      {!data ? <Loading /> : data.items.length === 0 ? <div className="empty">Вопросов этого типа нет</div> : (
        <table><tbody>
          {data.items.map((i) => (
            <tr key={i.id}>
              <td style={{ width: "55%" }}>
                {i.message}
                <div className="faint">{i.sheet}{i.row ? `, строка ${i.row}` : ""}{i.resolved_by ? ` · ${i.resolution} — ${i.resolved_by}` : ""}</div>
                {i.animal && <div style={{ marginTop: 6 }}><AnimalLink a={i.animal} /></div>}
              </td>
              <td>
                {i.status === "open" && i.candidates.length > 0 && !i.animal ? (
                  <div className="stack" style={{ gap: 6 }}>
                    {i.candidates.map((c) => (
                      <div key={c.id} className="row" style={{ justifyContent: "space-between" }}>
                        <span><AnimalLink a={c} /> <span className="faint">{fmtDate(c.birth_date)} · {c.group ?? c.status}</span></span>
                        {can("issue") && <button className="btn sm" onClick={() => resolve(i, c.id)}>Это она</button>}
                      </div>
                    ))}
                  </div>
                ) : i.status === "open" && can("issue") ? (
                  <button className="btn sm" onClick={() => resolve(i)}>Проверено</button>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody></table>
      )}
    </div>
  );
}

function Upload({ onDone }: { onDone: () => void }) {
  const { can, toast, reloadMeta } = useSession();
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  if (!can("import")) return <p className="faint" style={{ maxWidth: 260 }}>Загрузить новый файл может руководитель.</p>;
  const go = async (f: File) => {
    if (!confirm("Перенос заменит данные, загруженные из Excel ранее. Записи, внесённые в BoviID, при этом тоже будут пересобраны. Продолжить?")) return;
    setBusy(true);
    setErr(null);
    const fd = new FormData();
    fd.append("file", f);
    try {
      try {
        await api.post("/api/import", fd);
      } catch (e) {
        const ae = e as ApiError;
        if (ae.status !== 409 || !confirm(`${ae.message}

Всё равно заменить?`)) throw e;
        await api.post("/api/import?force=true", fd);
      }
      toast("Данные перенесены");
      onDone();
      reloadMeta();
    } catch (e) {
      setErr((e as ApiError).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="stack" style={{ gap: 6, alignItems: "flex-end" }}>
      <input ref={ref} type="file" accept=".xlsx" hidden onChange={(e) => e.target.files?.[0] && go(e.target.files[0])} />
      <button className="btn primary" disabled={busy} onClick={() => ref.current?.click()}>{busy ? "Переносим…" : "Загрузить Excel комплекса"}</button>
      {err && <ErrorBox msg={err} />}
    </div>
  );
}

function Empty() {
  return (
    <div className="panel panel-pad stack">
      <h1>Данных пока нет</h1>
      <p className="muted">Загрузите Excel-файл комплекса с девятью листами (Реестр, Осеменения, Отёлы, Контрольные дойки, Ветжурнал, Ветмероприятия, Перемещения, Выбытие, Быки).</p>
      <Upload onDone={() => location.reload()} />
      <p className="faint">Или из командной строки: <code>python -m app.cli import файл.xlsx</code>. <Link to="/">На главную</Link></p>
    </div>
  );
}

type Ev = { at: string; user: string; role: string; action: string; animal_id: number | null; animal: string | null; summary: string };

export function AuditLog({ animalId }: { animalId?: number }) {
  const { data } = useApi<Ev[]>(`/api/audit?limit=30${animalId ? `&animal_id=${animalId}` : ""}`);
  if (!data) return null;
  return (
    <section className="panel">
      <header><h2>Журнал изменений</h2><span className="faint">кто и что внёс в BoviID</span></header>
      {data.length === 0 ? <div className="empty">Пока ничего не вносили — данные только перенесены из Excel.</div> : (
        <div className="scroll-x"><table><tbody>
          {data.map((e, i) => (
            <tr key={i}>
              <td className="faint num">{fmtDate(e.at)} {e.at.slice(11, 16)}</td>
              <td>{e.user}<div className="faint">{e.role}</div></td>
              <td><b>{e.action}</b>{e.animal && !animalId && <> · {e.animal_id ? <Link to={`/animals/${e.animal_id}`}>{e.animal}</Link> : e.animal}</>}<div className="muted">{e.summary}</div></td>
            </tr>
          ))}
        </tbody></table></div>
      )}
    </section>
  );
}
