import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fmtDate, SEX } from "../api";
import { ErrorBox, Loading, Tag, useApi } from "../components/ui";
import type { PassportData } from "./Passport";

/** One printable page: origin and health of the animal, for vet control and sale. */
export default function Certificate() {
  const { id } = useParams();
  const { data: p, error } = useApi<PassportData>(`/api/animals/${id}`, [id]);
  const [qr, setQr] = useState<string>("");
  useEffect(() => {
    QRCode.toDataURL(`${location.origin}/animals/${id}`, { margin: 1, width: 220, color: { dark: "#1f3a2e" } }).then(setQr);
  }, [id]);
  if (error) return <ErrorBox msg={error} />;
  if (!p) return <Loading />;
  const a = p.animal;
  const tests = p.health.vet_actions.filter((v) => v.kind === "test");
  const latest = (action: string) => [...p.health.vet_actions].reverse().find((v) => v.action === action);
  const positives = tests.filter((t) => t.result === "positive");
  const lastTreat = p.health.treatments.slice(-5).reverse();
  const actions = ["Исследование на бруцеллёз", "Туберкулинизация", "Исследование на лейкоз", "Вакцинация против ящура", "Вакцинация против сибирской язвы", "Вакцинация против ИРТ, ВД, ПГ-3"];
  return (
    <div style={{ background: "#fff", minHeight: "100%" }}>
      <div className="no-print row" style={{ padding: 16, justifyContent: "space-between", background: "var(--ground)" }}>
        <Link to={`/animals/${id}`} className="btn">Назад к паспорту</Link>
        <button className="btn primary" onClick={() => window.print()}>Распечатать / сохранить в PDF</button>
      </div>
      <article style={{ maxWidth: 800, margin: "0 auto", padding: "32px 28px" }} className="stack">
        <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p className="faint">Выписка из цифрового паспорта BoviID · сформирована {fmtDate(new Date().toISOString())}</p>
            <h1 style={{ marginTop: 6 }}>Паспорт животного {a.inzh ?? `инв. ${a.inv_no}`}</h1>
            <p className="muted">Происхождение и ветеринарное благополучие</p>
          </div>
          {qr && <img src={qr} alt="QR-код: открыть паспорт" width={110} height={110} />}
        </div>
        <div className="row" style={{ gap: 20, alignItems: "flex-start" }}>
          <Tag inv={a.inv_no} />
          <dl className="dl" style={{ flex: 1 }}>
            <dt>ИНЖ</dt><dd><b>{a.inzh ?? "не присвоен"}</b></dd>
            <dt>Кличка</dt><dd>{a.name ?? "—"}</dd>
            <dt>Пол, порода</dt><dd>{SEX[a.sex ?? ""] ?? "—"}, {a.breed ?? "—"}</dd>
            <dt>Дата рождения</dt><dd>{fmtDate(a.birth_date)}{a.age ? ` (${a.age})` : ""}</dd>
            <dt>Происхождение</dt><dd>{a.origin ?? "—"}{a.origin_country_id ? `, № ${a.origin_country_id}` : ""}</dd>
            <dt>Мать</dt><dd>{p.pedigree.mother ? `${p.pedigree.mother.inzh ?? "инв. " + p.pedigree.mother.inv_no}${p.pedigree.mother.name ? ", " + p.pedigree.mother.name : ""}` : "—"}</dd>
            <dt>Отец</dt><dd>{p.pedigree.sire?.name ?? "—"}</dd>
            <dt>Статус</dt><dd>{a.status === "active" ? `в стаде, ${a.group ?? ""}` : `${a.status_label} ${fmtDate(a.exit_date)}`}</dd>
          </dl>
        </div>
        {p.sale_check && (
          <div className={`flag ${p.sale_check.ok ? "info" : "critical"}`}>
            <div>Продажа: {p.sale_check.text}<div className="faint" style={{ fontWeight: 400 }}>{p.sale_check.ref}</div></div>
          </div>
        )}
        {p.flags.filter((f) => f.code.startsWith("leukosis") || f.code === "milk_withdrawal").map((f) => (
          <div key={f.code} className={`flag ${f.level}`}>{f.text}</div>
        ))}
        {positives.length === 0 && <div className="flag info">Положительных результатов диагностических исследований за весь период учёта нет.</div>}
        <section>
          <h2 style={{ marginBottom: 8 }}>Исследования и вакцинации (последние)</h2>
          <table><thead><tr><th>Мероприятие</th><th>Дата</th><th>Препарат / метод, серия</th><th>Результат</th></tr></thead>
            <tbody>{actions.map((act) => { const v = latest(act); return (
              <tr key={act}><td>{act}</td><td>{fmtDate(v?.date)}</td><td>{v ? `${v.method ?? ""}${v.batch ? ", серия " + v.batch : ""}` : "нет записи"}</td><td>{v?.result === "positive" ? "ПОЛОЖИТЕЛЬНО" : v?.result === "negative" ? "отрицательно" : v ? "проведено" : "—"}</td></tr>
            ); })}</tbody></table>
        </section>
        <section>
          <h2 style={{ marginBottom: 8 }}>Последние случаи лечения</h2>
          {lastTreat.length === 0 ? <p className="muted">Не болело.</p> : (
            <table><thead><tr><th>Дата</th><th>Диагноз</th><th>Препарат</th><th>Ожидание по молоку до</th></tr></thead>
              <tbody>{lastTreat.map((t) => <tr key={t.id}><td>{fmtDate(t.date)}</td><td>{t.diagnosis}</td><td>{t.drug}</td><td>{t.milk_release ? fmtDate(t.milk_release) : "—"}</td></tr>)}</tbody></table>
          )}
        </section>
        <p className="faint">Сведения собраны из журналов комплекса; источник каждой записи виден в электронном паспорте по QR-коду. Выписка не заменяет ветеринарное свидетельство (форма № 1), но содержит все данные для его оформления.</p>
        <div className="row" style={{ justifyContent: "space-between", marginTop: 32 }}>
          <span>Зоотехник ____________________</span><span>Ветврач ____________________</span>
        </div>
      </article>
    </div>
  );
}
