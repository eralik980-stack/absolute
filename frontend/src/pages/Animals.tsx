import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { fmtDate } from "../api";
import { ErrorBox, Loading, Tag, useApi, useSession } from "../components/ui";

type Row = { id: number; inv_no: number | null; inzh: string | null; name: string | null; sex: string | null; breed: string | null; birth_date: string | null; group: string | null; status: string; status_label: string; sire: string | null; exit_date: string | null };

const PAGE = 50;

export default function Animals() {
  const [params, setParams] = useSearchParams();
  const { meta } = useSession();
  const nav = useNavigate();
  const [q, setQ] = useState(params.get("q") ?? "");
  const group = params.get("group") ?? "";
  const status = params.get("status") ?? "active";
  const flag = params.get("flag") ?? "";
  const page = +(params.get("page") ?? 0);
  useEffect(() => {
    const t = setTimeout(() => {
      if ((params.get("q") ?? "") !== q) set({ q, page: "" });
    }, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);
  const set = (patch: Record<string, string>) => {
    const n = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v ? n.set(k, v) : n.delete(k)));
    setParams(n, { replace: true });
  };
  const url = `/api/animals?q=${encodeURIComponent(params.get("q") ?? "")}&group=${group}&status=${status}&flag=${flag}&offset=${page * PAGE}&limit=${PAGE}`;
  const { data, error, loading } = useApi<{ total: number; items: Row[] }>(url);
  return (
    <div className="stack">
      <div className="page-head"><div><h1>Животные</h1><p className="muted">Поиск по инвентарному номеру, ИНЖ или кличке. Находит и тех, кто носил номер раньше.</p></div></div>
      <input className="input search" autoFocus placeholder="Например: 1027, KZT146509510 или Ромашка" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Поиск" />
      <div className="row">
        <select className="input" value={status} onChange={(e) => set({ status: e.target.value, page: "" })} aria-label="Статус">
          <option value="active">В стаде</option><option value="gone">Выбывшие</option><option value="all">Все</option>
        </select>
        <select className="input" value={group} onChange={(e) => set({ group: e.target.value, page: "" })} aria-label="Группа">
          <option value="">Все группы</option>{meta?.groups.map((g) => <option key={g.code} value={g.code}>{g.name}</option>)}
        </select>
        <select className="input" value={flag} onChange={(e) => set({ flag: e.target.value, page: "" })} aria-label="Отметки">
          <option value="">Без отбора</option><option value="withdrawal">Молоко в стоп-листе</option><option value="positive">Лейкоз: РИД+ без подтверждения</option><option value="issues">Есть вопросы к данным</option>
        </select>
        {data && <span className="faint">Найдено: {data.total}</span>}
      </div>
      {error && <ErrorBox msg={error} />}
      {!data && loading && <Loading />}
      {data && (
        <section className="panel scroll-x">
          {data.items.length === 0 ? <div className="empty">Никого не нашли. Проверьте номер или снимите отбор.</div> : (
            <table>
              <thead><tr><th>Инв. №</th><th>Кличка</th><th>ИНЖ</th><th>Рождение</th><th>Порода</th><th>Отец</th><th>Группа / статус</th></tr></thead>
              <tbody>
                {data.items.map((a) => (
                  <tr key={a.id} className="click" onClick={() => nav(`/animals/${a.id}`)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && nav(`/animals/${a.id}`)}>
                    <td><Tag inv={a.inv_no} size="sm" gone={a.status !== "active"} /></td>
                    <td>{a.name ?? <span className="faint">—</span>}<div className="faint">{a.sex === "F" ? "тёлка/корова" : a.sex === "M" ? "бычок" : ""}</div></td>
                    <td>{a.inzh ?? <span className="pill warn">нет</span>}</td>
                    <td>{fmtDate(a.birth_date)}</td><td>{a.breed ?? "—"}</td><td className="muted">{a.sire ?? "—"}</td>
                    <td>{a.status === "active" ? a.group ?? <span className="pill warn">не указана</span> : <span className="pill">{a.status_label} {fmtDate(a.exit_date)}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}
      {data && data.total > PAGE && (
        <div className="row">
          <button className="btn sm" disabled={page === 0} onClick={() => set({ page: String(page - 1) })}>Назад</button>
          <span className="faint">{page * PAGE + 1}–{Math.min((page + 1) * PAGE, data.total)} из {data.total}</span>
          <button className="btn sm" disabled={(page + 1) * PAGE >= data.total} onClick={() => set({ page: String(page + 1) })}>Дальше</button>
        </div>
      )}
    </div>
  );
}
