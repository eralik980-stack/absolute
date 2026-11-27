import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { api, ApiError, fmtDate } from "../api";
import { ErrorBox, Modal, useSession } from "./ui";

type Parsed = {
  text: string; kind: "treatment" | "insemination" | "movement" | "vet_action"; date: string;
  animal: { id: number; inv_no: number; name: string | null } | null; unknown_inv: number | null;
  fields: Record<string, string | number | boolean | null>; missing: string[]; recognized: string[];
};

const KIND: Record<Parsed["kind"], { label: string; perm: string; url: string }> = {
  treatment: { label: "Лечение", perm: "treatment", url: "treatments" },
  insemination: { label: "Осеменение", perm: "insemination", url: "inseminations" },
  movement: { label: "Перевод", perm: "movement", url: "movements" },
  vet_action: { label: "Ветмероприятие", perm: "vet_action", url: "vet-actions" },
};

const EXAMPLES: Record<string, string[]> = {
  vet: ["Корова 1914, мастит задняя левая, кобактан три дня", "Две тысячи двести шестьдесят три, ламинит", "1806 исследование на лейкоз отрицательно"],
  zootech: ["Осеменили 2451 быком Тайбурыл", "1225 перевести в сухостой, запуск"],
  operator: ["1225 перевести в сухостой, запуск"],
  manager: ["Корова 1914, мастит задняя левая, кобактан три дня"],
};

// Browser speech recognition (Chrome, Edge, Safari). Typed text works everywhere.
type SR = { lang: string; interimResults: boolean; continuous: boolean; start: () => void; stop: () => void;
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onend: () => void; onerror: (e: { error: string }) => void };
const SpeechRecognition = (window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR })
  .SpeechRecognition ?? (window as unknown as { webkitSpeechRecognition?: new () => SR }).webkitSpeechRecognition;

export function VoiceButton({ onSaved }: { onSaved?: () => void }) {
  const { user } = useSession();
  const [open, setOpen] = useState(false);
  if (!user || user.role === "manager") return null;
  return (
    <>
      <button className="btn primary" onClick={() => setOpen(true)} aria-label="Внести голосом">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
        Внести голосом
      </button>
      {open && <VoiceModal onClose={() => setOpen(false)} onSaved={() => { setOpen(false); onSaved?.(); }} />}
    </>
  );
}

function VoiceModal({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const { user, can, toast } = useSession();
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [parsed, setParsed] = useState<Parsed | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmInbreeding, setConfirmInbreeding] = useState(false);
  const rec = useRef<SR | null>(null);

  useEffect(() => () => rec.current?.stop(), []);

  const listen = () => {
    if (!SpeechRecognition) return;
    const r = new SpeechRecognition();
    r.lang = "ru-RU";
    r.interimResults = true;
    r.continuous = false;
    r.onresult = (e) => setText(Array.from(e.results).map((x) => x[0].transcript).join(" "));
    r.onend = () => setListening(false);
    r.onerror = (e) => { setListening(false); setErr(e.error === "not-allowed" ? "Нет доступа к микрофону — разрешите его в браузере или напечатайте фразу" : "Не расслышали — повторите или напечатайте"); };
    rec.current = r;
    setErr(null);
    setParsed(null);
    setListening(true);
    r.start();
  };

  const doParse = async (t = text) => {
    if (t.trim().length < 3) return;
    setErr(null);
    try {
      setParsed(await api.post<Parsed>("/api/voice/parse", { text: t }));
    } catch (e) {
      setErr((e as ApiError).message);
    }
  };

  useEffect(() => {
    if (!listening && text) void doParse();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listening]);

  const save = async () => {
    if (!parsed?.animal) return;
    const k = KIND[parsed.kind];
    setBusy(true);
    setErr(null);
    try {
      const body = { date: parsed.date, ...parsed.fields, ...(parsed.kind === "insemination" ? { confirm_inbreeding: confirmInbreeding } : {}) };
      const r = await api.post<{ message?: string }>(`/api/animals/${parsed.animal.id}/${k.url}`, body);
      toast(r.message ?? `${k.label} внесено: инв. ${parsed.animal.inv_no}`);
      onSaved();
    } catch (e) {
      const ae = e as ApiError;
      if (ae.status === 409) setConfirmInbreeding(true);
      setErr(ae.message);
    } finally {
      setBusy(false);
    }
  };

  const kind = parsed ? KIND[parsed.kind] : null;
  const allowed = kind ? can(kind.perm) : false;
  const ready = parsed && parsed.missing.length === 0 && allowed;
  return (
    <Modal title="Внести голосом" onClose={onClose} footer={<>
      <button className="btn" onClick={onClose}>Отмена</button>
      <button className="btn primary" disabled={!ready || busy} onClick={save}>
        {busy ? "Сохраняем…" : confirmInbreeding ? "Всё равно внести" : kind ? `Внести: ${kind.label.toLowerCase()}` : "Внести"}
      </button>
    </>}>
      <p className="muted">Скажите одной фразой: номер животного, что случилось и чем лечили. Можно напечатать.</p>
      <div className="row" style={{ alignItems: "stretch" }}>
        <textarea className="input" rows={2} style={{ flex: "1 1 200px", minWidth: 0, resize: "vertical" }} value={text}
          placeholder="Корова 1914, мастит задняя левая, кобактан три дня"
          onChange={(e) => { setText(e.target.value); setParsed(null); setConfirmInbreeding(false); }}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void doParse(); } }} />
        {SpeechRecognition && (
          <button className={`btn ${listening ? "danger" : ""}`} onClick={listening ? () => rec.current?.stop() : listen}
            aria-pressed={listening} aria-label={listening ? "Остановить запись" : "Говорить"} style={{ minWidth: 64 }}>
            {listening ? "■ Стоп" : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>}
          </button>
        )}
      </div>
      {listening && <p className="faint" role="status">Слушаю…</p>}
      <div className="row">
        <button className="btn sm" onClick={() => doParse()} disabled={text.trim().length < 3}>Разобрать</button>
        {(EXAMPLES[user!.role] ?? []).map((ex) => (
          <button key={ex} className="btn sm" style={{ fontWeight: 400 }} onClick={() => { setText(ex); void doParse(ex); }}>«{ex}»</button>
        ))}
      </div>
      {err && <ErrorBox msg={err} />}
      {parsed && (
        <div className="panel panel-pad stack" style={{ gap: 10, background: "#f8faf8" }}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <b>{kind?.label}{parsed.animal ? <> — <Link to={`/animals/${parsed.animal.id}`}>инв. {parsed.animal.inv_no}{parsed.animal.name ? ` ${parsed.animal.name}` : ""}</Link></> : ""}</b>
            <span className="faint">дата {fmtDate(parsed.date)}</span>
          </div>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {parsed.recognized.map((r) => <li key={r}>{r}</li>)}
          </ul>
          {parsed.unknown_inv && <div className="flag warning">Животного инв. {parsed.unknown_inv} в стаде нет — проверьте номер.</div>}
          {parsed.missing.length > 0 && <div className="flag warning">Не хватает: {parsed.missing.join(", ")}. Добавьте в фразу и разберите снова.</div>}
          {!allowed && <div className="flag info">Роль «{user?.role_label}» не вносит {kind?.label.toLowerCase()}.</div>}
        </div>
      )}
    </Modal>
  );
}
