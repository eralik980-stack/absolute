import { useState, type ReactNode } from "react";
import { api, ApiError, fmtDate } from "../api";
import type { PassportData } from "../pages/Passport";
import { ErrorBox, Modal, useApi, useSession } from "./ui";

const today = () => new Date().toISOString().slice(0, 10);
type Kind = "treatment" | "vet_action" | "insemination" | "check" | "calving" | "movement" | "milk_test";

const ACTIONS: { kind: Kind; perm: string; label: string }[] = [
  { kind: "treatment", perm: "treatment", label: "Лечение" },
  { kind: "vet_action", perm: "vet_action", label: "Вакцинация / исследование" },
  { kind: "insemination", perm: "insemination", label: "Осеменение" },
  { kind: "check", perm: "insemination", label: "Результат УЗИ" },
  { kind: "calving", perm: "calving", label: "Отёл" },
  { kind: "movement", perm: "movement", label: "Перевод в группу" },
  { kind: "milk_test", perm: "milk_test", label: "Контрольная дойка" },
];

export function EntryActions({ p, onDone }: { p: PassportData; onDone: () => void }) {
  const { can, user } = useSession();
  const [open, setOpen] = useState<Kind | null>(null);
  const female = p.animal.sex === "F";
  const awaiting = p.reproduction.inseminations.filter((i) => !i.result).at(-1);
  const list = ACTIONS.filter((a) => can(a.perm)).filter((a) => {
    if (a.kind === "insemination" || a.kind === "calving") return female;
    if (a.kind === "check") return female && !!awaiting;
    if (a.kind === "milk_test") return female && p.reproduction.calvings.length > 0;
    return true;
  });
  if (list.length === 0) return null;
  const close = () => setOpen(null);
  const done = () => { setOpen(null); onDone(); };
  return (
    <div className="row no-print">
      <span className="faint">Внести ({user?.role_label.toLowerCase()}):</span>
      {list.map((a) => <button key={a.kind} className="btn sm" onClick={() => setOpen(a.kind)}>{a.label}</button>)}
      {open === "treatment" && <TreatmentForm p={p} onClose={close} onDone={done} />}
      {open === "vet_action" && <VetActionForm p={p} onClose={close} onDone={done} />}
      {open === "insemination" && <InseminationForm p={p} onClose={close} onDone={done} />}
      {open === "check" && awaiting && <CheckForm insem={awaiting} onClose={close} onDone={done} />}
      {open === "calving" && <CalvingForm p={p} onClose={close} onDone={done} />}
      {open === "movement" && <MovementForm p={p} onClose={close} onDone={done} />}
      {open === "milk_test" && <MilkForm p={p} onClose={close} onDone={done} />}
    </div>
  );
}

type FormProps = { p: PassportData; onClose: () => void; onDone: () => void };

function useSubmit(onDone: () => void) {
  const { toast } = useSession();
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const submit = async (url: string, body: unknown, ok: (r: { message?: string; warnings?: string[] }) => string) => {
    setBusy(true);
    setErr(null);
    try {
      const r = await api.post<{ message?: string; warnings?: string[] }>(url, body);
      toast(ok(r));
      onDone();
      return null;
    } catch (e) {
      const ae = e as ApiError;
      setErr(ae.message);
      return ae;
    } finally {
      setBusy(false);
    }
  };
  return { err, busy, submit, setErr };
}

function Shell({ title, onClose, busy, err, children, onSubmit, submitLabel }: { title: string; onClose: () => void; busy: boolean; err: string | null; children: ReactNode; onSubmit: () => void; submitLabel: string }) {
  return (
    <Modal title={title} onClose={onClose} footer={<>
      <button className="btn" onClick={onClose}>Отмена</button>
      <button className="btn primary" disabled={busy} onClick={onSubmit}>{busy ? "Сохраняем…" : submitLabel}</button>
    </>}>
      {err && <ErrorBox msg={err} />}
      {children}
    </Modal>
  );
}

const DRUGS: { drug: string; dose: string; route: string; course: number; wd: number; for: string }[] = [
  { drug: "Мастиет форте", dose: "1 шприц в пораж. четверть", route: "интрацистернально", course: 4, wd: 5, for: "Мастит" },
  { drug: "Кобактан 2,5%", dose: "40 мл", route: "в/м", course: 3, wd: 1, for: "Мастит" },
  { drug: "Окситоцин", dose: "40 ЕД", route: "в/м", course: 1, wd: 0, for: "Задержание последа" },
  { drug: "Метромакс", dose: "1 палочка", route: "местно", course: 3, wd: 0, for: "Эндометрит" },
  { drug: "Пропиленгликоль", dose: "300 мл", route: "перорально", course: 5, wd: 0, for: "Кетоз" },
  { drug: "Флунекс + расчистка", dose: "по схеме", route: "местно/в/м", course: 3, wd: 2, for: "Ламинит" },
];

function TreatmentForm({ p, onClose, onDone }: FormProps) {
  const [f, setF] = useState({ date: today(), diagnosis: "Мастит", drug: DRUGS[0].drug, dose: DRUGS[0].dose, route: DRUGS[0].route, course_days: DRUGS[0].course, withdrawal_days: DRUGS[0].wd });
  const { err, busy, submit } = useSubmit(onDone);
  const pick = (drug: string) => {
    const d = DRUGS.find((x) => x.drug === drug);
    setF(d ? { ...f, drug, dose: d.dose, route: d.route, course_days: d.course, withdrawal_days: d.wd } : { ...f, drug });
  };
  const release = f.withdrawal_days > 0 ? new Date(new Date(f.date).getTime() + (f.course_days + f.withdrawal_days) * 864e5).toISOString().slice(0, 10) : null;
  return (
    <Shell title={`Лечение — инв. ${p.animal.inv_no}`} onClose={onClose} busy={busy} err={err} submitLabel="Внести лечение"
      onSubmit={() => submit(`/api/animals/${p.animal.id}/treatments`, f, (r) => r.message ?? "Лечение внесено")}>
      <div className="grid g2">
        <label className="field">Дата<input className="input" type="date" value={f.date} max={today()} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
        <label className="field">Диагноз<input className="input" list="diag" value={f.diagnosis} onChange={(e) => setF({ ...f, diagnosis: e.target.value })} /></label>
      </div>
      <datalist id="diag">{["Мастит", "Эндометрит", "Задержание последа", "Кетоз", "Ламинит", "Пододерматит", "Язва подошвы", "Болезнь Мортелларо", "Гипокальциемия", "Хромота"].map((d) => <option key={d} value={d} />)}</datalist>
      <label className="field">Препарат<input className="input" list="drugs" value={f.drug} onChange={(e) => pick(e.target.value)} /></label>
      <datalist id="drugs">{DRUGS.map((d) => <option key={d.drug} value={d.drug}>{d.for}</option>)}</datalist>
      <div className="grid g2">
        <label className="field">Доза<input className="input" value={f.dose} onChange={(e) => setF({ ...f, dose: e.target.value })} /></label>
        <label className="field">Способ<input className="input" value={f.route} onChange={(e) => setF({ ...f, route: e.target.value })} /></label>
        <label className="field">Курс, дней<input className="input" type="number" min={1} value={f.course_days} onChange={(e) => setF({ ...f, course_days: +e.target.value })} /></label>
        <label className="field">Ожидание по молоку, дней<input className="input" type="number" min={0} value={f.withdrawal_days} onChange={(e) => setF({ ...f, withdrawal_days: +e.target.value })} /></label>
      </div>
      {release ? <div className="flag critical">Молоко попадёт в стоп-лист танка до {fmtDate(release)}</div> : <p className="faint">Препарат без ожидания по молоку</p>}
    </Shell>
  );
}

const VET_ACTIONS = ["Вакцинация против ящура", "Исследование на бруцеллёз", "Туберкулинизация", "Исследование на лейкоз", "Вакцинация против сибирской язвы", "Вакцинация против ИРТ, ВД, ПГ-3"];

function VetActionForm({ p, onClose, onDone }: FormProps) {
  const [f, setF] = useState({ date: today(), action: VET_ACTIONS[0], method: "", batch: "", result: "negative" });
  const { err, busy, submit } = useSubmit(onDone);
  const isTest = !f.action.startsWith("Вакцин");
  return (
    <Shell title={`Ветмероприятие — инв. ${p.animal.inv_no}`} onClose={onClose} busy={busy} err={err} submitLabel="Внести"
      onSubmit={() => submit(`/api/animals/${p.animal.id}/vet-actions`, { ...f, result: isTest ? f.result : null }, () => "Ветмероприятие внесено")}>
      <label className="field">Мероприятие<select className="input" value={f.action} onChange={(e) => setF({ ...f, action: e.target.value })}>{VET_ACTIONS.map((a) => <option key={a}>{a}</option>)}</select></label>
      <div className="grid g2">
        <label className="field">Дата<input className="input" type="date" value={f.date} max={today()} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
        <label className="field">Серия препарата<input className="input" value={f.batch} onChange={(e) => setF({ ...f, batch: e.target.value })} placeholder="напр. 68-26" /></label>
      </div>
      {isTest && (
        <label className="field">Результат<select className="input" value={f.result} onChange={(e) => setF({ ...f, result: e.target.value })}><option value="negative">отрицательно</option><option value="positive">положительно</option></select></label>
      )}
    </Shell>
  );
}

function InseminationForm({ p, onClose, onDone }: FormProps) {
  const check = useApi<{ bulls: { code: string; name: string; breed: string; relation: string | null; safe: boolean }[] }>(`/api/animals/${p.animal.id}/bull-check`);
  const [f, setF] = useState({ date: today(), bull_code: "", sexed_semen: false, heat_detection: "наблюдение", confirm_inbreeding: false });
  const { err, busy, submit, setErr } = useSubmit(onDone);
  const [needConfirm, setNeedConfirm] = useState(false);
  const chosen = check.data?.bulls.find((b) => b.code === f.bull_code);
  return (
    <Shell title={`Осеменение — инв. ${p.animal.inv_no}`} onClose={onClose} busy={busy} err={err}
      submitLabel={needConfirm ? "Всё равно осеменить" : "Внести осеменение"}
      onSubmit={async () => {
        if (!f.bull_code) return setErr("Выберите быка");
        const e = await submit(`/api/animals/${p.animal.id}/inseminations`, { ...f, confirm_inbreeding: needConfirm }, (r) => r.message ?? "Осеменение внесено");
        if (e?.status === 409) setNeedConfirm(true);
      }}>
      <div className="grid g2">
        <label className="field">Дата<input className="input" type="date" value={f.date} max={today()} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
        <label className="field">Как выявили охоту<select className="input" value={f.heat_detection} onChange={(e) => setF({ ...f, heat_detection: e.target.value })}><option>наблюдение</option><option>синхронизация</option></select></label>
      </div>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="faint" style={{ marginBottom: 6 }}>Бык — проверка на родство с коровой по родословной</legend>
        <div className="stack" style={{ gap: 6 }}>
          {check.data?.bulls.map((b) => (
            <label key={b.code} className="check" style={{ padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 8, background: f.bull_code === b.code ? "var(--paper-3)" : undefined }}>
              <input type="radio" name="bull" checked={f.bull_code === b.code} onChange={() => { setF({ ...f, bull_code: b.code }); setNeedConfirm(false); setErr(null); }} />
              <span style={{ flex: 1 }}>{b.name} <span className="faint">{b.code} · {b.breed}</span></span>
              {b.relation ? <span className="pill warn">{b.relation}</span> : <span className="pill ok">не родственник</span>}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="check"><input type="checkbox" checked={f.sexed_semen} onChange={(e) => setF({ ...f, sexed_semen: e.target.checked })} /> Сексированное семя</label>
      {chosen?.relation && <div className="flag warning">Близкородственное спаривание: {chosen.relation}. Риск слабых телят и снижения удоя.</div>}
    </Shell>
  );
}

function CheckForm({ insem, onClose, onDone }: { insem: PassportData["reproduction"]["inseminations"][number]; onClose: () => void; onDone: () => void }) {
  const [f, setF] = useState({ date: today(), result: "pregnant" });
  const { err, busy, submit } = useSubmit(onDone);
  return (
    <Shell title={`УЗИ после осеменения ${fmtDate(insem.date)}`} onClose={onClose} busy={busy} err={err} submitLabel="Внести результат"
      onSubmit={() => submit(`/api/inseminations/${insem.id}/check`, f, () => "Результат УЗИ внесён")}>
      <p className="muted">Бык: {insem.bull}</p>
      <div className="grid g2">
        <label className="field">Дата УЗИ<input className="input" type="date" value={f.date} max={today()} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
        <label className="field">Результат<select className="input" value={f.result} onChange={(e) => setF({ ...f, result: e.target.value })}><option value="pregnant">стельная</option><option value="open">яловая</option></select></label>
      </div>
    </Shell>
  );
}

function CalvingForm({ p, onClose, onDone }: FormProps) {
  const [f, setF] = useState({ date: today(), ease: "easy", calf_sex: "F", calf_weight_kg: "" as string | number, calf_inv: "" as string | number, calf_inzh: "", calf_died: false, retained_placenta: false });
  const { err, busy, submit } = useSubmit(onDone);
  return (
    <Shell title={`Отёл — инв. ${p.animal.inv_no}`} onClose={onClose} busy={busy} err={err} submitLabel="Внести отёл"
      onSubmit={() => submit(`/api/animals/${p.animal.id}/calvings`, {
        ...f, calf_weight_kg: f.calf_weight_kg === "" ? null : +f.calf_weight_kg, calf_inv: f.calf_inv === "" ? null : +f.calf_inv, calf_inzh: f.calf_inzh || null,
      }, (r) => ["Отёл внесён, корова переведена в новотельные", ...(r.warnings ?? [])].join(". "))}>
      <div className="grid g2">
        <label className="field">Дата отёла<input className="input" type="date" value={f.date} max={today()} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
        <label className="field">Ход отёла<select className="input" value={f.ease} onChange={(e) => setF({ ...f, ease: e.target.value })}><option value="easy">лёгкий</option><option value="assisted">с помощью</option><option value="difficult">тяжёлый</option></select></label>
        <label className="field">Пол телёнка<select className="input" value={f.calf_sex} onChange={(e) => setF({ ...f, calf_sex: e.target.value })}><option value="F">тёлочка</option><option value="M">бычок</option></select></label>
        <label className="field">Вес телёнка, кг<input className="input" type="number" value={f.calf_weight_kg} onChange={(e) => setF({ ...f, calf_weight_kg: e.target.value })} /></label>
        <label className="field">Инв. № телёнка<input className="input" type="number" value={f.calf_inv} onChange={(e) => setF({ ...f, calf_inv: e.target.value })} /></label>
        <label className="field">ИНЖ телёнка (бирка)<input className="input" value={f.calf_inzh} placeholder="KZT#########" onChange={(e) => setF({ ...f, calf_inzh: e.target.value })} /></label>
      </div>
      <label className="check"><input type="checkbox" checked={f.calf_died} onChange={(e) => setF({ ...f, calf_died: e.target.checked })} /> Телёнок не выжил</label>
      <label className="check"><input type="checkbox" checked={f.retained_placenta} onChange={(e) => setF({ ...f, retained_placenta: e.target.checked })} /> Задержание последа</label>
      <p className="faint">Телёнок сразу получит свой паспорт с матерью и отцом (по последнему осеменению).</p>
    </Shell>
  );
}

function MovementForm({ p, onClose, onDone }: FormProps) {
  const { meta } = useSession();
  const [f, setF] = useState({ date: today(), to_group: "", reason: "" });
  const { err, busy, submit } = useSubmit(onDone);
  return (
    <Shell title={`Перевод — инв. ${p.animal.inv_no}`} onClose={onClose} busy={busy} err={err} submitLabel="Перевести"
      onSubmit={() => submit(`/api/animals/${p.animal.id}/movements`, { ...f, reason: f.reason || null }, () => "Перевод внесён")}>
      <p className="muted">Сейчас: {p.animal.group ?? "группа не указана"}</p>
      <div className="grid g2">
        <label className="field">Дата<input className="input" type="date" value={f.date} max={today()} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
        <label className="field">В группу<select className="input" value={f.to_group} onChange={(e) => setF({ ...f, to_group: e.target.value })}>
          <option value="">выберите</option>{meta?.groups.filter((g) => g.code !== p.animal.group_code).map((g) => <option key={g.code} value={g.code}>{g.name}</option>)}
        </select></label>
      </div>
      <label className="field">Основание<input className="input" list="reasons" value={f.reason} onChange={(e) => setF({ ...f, reason: e.target.value })} /></label>
      <datalist id="reasons">{["по удою", "запуск", "перед отёлом", "лечение", "после лечения", "стельность"].map((r) => <option key={r} value={r} />)}</datalist>
    </Shell>
  );
}

function MilkForm({ p, onClose, onDone }: FormProps) {
  const [f, setF] = useState({ date: today(), milk_kg: "", fat_pct: "", protein_pct: "", scc_k: "" });
  const { err, busy, submit } = useSubmit(onDone);
  const num = (v: string) => (v === "" ? null : +v.replace(",", "."));
  return (
    <Shell title={`Контрольная дойка — инв. ${p.animal.inv_no}`} onClose={onClose} busy={busy} err={err} submitLabel="Внести"
      onSubmit={() => submit(`/api/animals/${p.animal.id}/milk-tests`, { date: f.date, milk_kg: num(f.milk_kg), fat_pct: num(f.fat_pct), protein_pct: num(f.protein_pct), scc_k: num(f.scc_k) }, () => "Дойка внесена")}>
      <div className="grid g2">
        <label className="field">Дата<input className="input" type="date" value={f.date} max={today()} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
        <label className="field">Удой за сутки, кг<input className="input" inputMode="decimal" value={f.milk_kg} onChange={(e) => setF({ ...f, milk_kg: e.target.value })} /></label>
        <label className="field">Жир, %<input className="input" inputMode="decimal" value={f.fat_pct} onChange={(e) => setF({ ...f, fat_pct: e.target.value })} /></label>
        <label className="field">Белок, %<input className="input" inputMode="decimal" value={f.protein_pct} onChange={(e) => setF({ ...f, protein_pct: e.target.value })} /></label>
        <label className="field">Соматика, тыс./мл<input className="input" inputMode="decimal" value={f.scc_k} onChange={(e) => setF({ ...f, scc_k: e.target.value })} /></label>
      </div>
    </Shell>
  );
}
