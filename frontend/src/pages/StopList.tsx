import { fmtDate } from "../api";
import { AnimalLink, ErrorBox, Loading, useApi } from "../components/ui";

type W = { as_of: string; count: number; items: { id: number; inv_no: number; name: string | null; group: string; diagnosis: string; drug: string; treated: string; release: string; days_left: number; vet: string }[] };

export default function StopList() {
  const { data, error } = useApi<W>("/api/withdrawal");
  if (error) return <ErrorBox msg={error} />;
  if (!data) return <Loading />;
  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>Стоп-лист танка на {fmtDate(data.as_of)}</h1>
          <p className="muted">
            Коровы после лечения антибиотиками: их молоко доят отдельно и не сливают в общий танк до конца срока ожидания.
            Один пропуск — и молокозавод бракует весь танк из-за остатков антибиотика.
          </p>
        </div>
        <button className="btn no-print" onClick={() => window.print()}>Распечатать для доярок</button>
      </div>
      {data.count === 0 ? (
        <div className="panel empty">Сегодня ограничений нет — молоко всех коров можно сдавать.</div>
      ) : (
        <section className="panel">
          <table>
            <thead><tr><th>Корова</th><th>Группа</th><th>Лечение</th><th>Ветврач</th><th className="r">Молоко можно сдавать с</th></tr></thead>
            <tbody>
              {data.items.map((w) => (
                <tr key={w.id}>
                  <td><AnimalLink a={w} /></td><td>{w.group}</td>
                  <td>{w.diagnosis}<div className="faint">{w.drug}, начато {fmtDate(w.treated)}</div></td>
                  <td>{w.vet}</td>
                  <td className="r"><b>{fmtDate(w.release)}</b><div className="faint">ещё {w.days_left} дн.</div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
      <p className="faint">Срок считается автоматически: последний день курса + «ожидание по молоку» из инструкции препарата. Ветврач вносит лечение — корова сразу попадает в список.</p>
    </div>
  );
}
