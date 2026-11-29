import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { Tag } from "../components/ui";
import type { OcrStage } from "../lib/ocr";

type Hit = {
  id: number; inv_no: number | null; inzh: string | null; name: string | null; group: string | null;
  status: string; status_label: string; warnings: string[];
  match: { score: number; field: "inzh" | "inv"; read: string; misread: number; span: [number, number]; inv?: number; agree?: number };
};
type Result = { tokens: string[]; sure: boolean; items: Hit[] };

const BASE = import.meta.env.BASE_URL;
const EXAMPLES = [
  { src: `${BASE}scan/tag-groza.jpg`, label: "Чистая бирка" },
  { src: `${BASE}scan/tag-1914.jpg`, label: "Стёртые цифры" },
  { src: `${BASE}scan/tag-3d.jpg`, label: "Бирка с 3D-модели" },
];

type Phase = { kind: "idle" } | { kind: "reading"; stage: OcrStage | null } | { kind: "done" } | { kind: "failed"; why: string };

/** Ear-tag scan: photo → digits read on the phone → the animal, even with worn digits. */
export default function Scan() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [text, setText] = useState("");
  const [res, setRes] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [manual, setManual] = useState(false);
  const run = useRef(0);

  // the digits box drives the search, so a misread can be fixed by hand
  useEffect(() => {
    if (!text.trim()) {
      setRes(null);
      return;
    }
    const id = ++run.current;
    setBusy(true);
    const t = setTimeout(async () => {
      try {
        const r = await api.get<Result>(`/api/animals/by-tag?text=${encodeURIComponent(text)}`);
        if (id === run.current) setRes(r);
      } finally {
        if (id === run.current) setBusy(false);
      }
    }, 250);
    return () => clearTimeout(t);
  }, [text]);

  async function scan(file: Blob) {
    setPhoto((old) => {
      if (old?.startsWith("blob:")) URL.revokeObjectURL(old);
      return URL.createObjectURL(file);
    });
    setRes(null);
    setText("");
    setPhase({ kind: "reading", stage: null });
    try {
      const { readTag } = await import("../lib/ocr");
      const raw = await readTag(file, (stage) => setPhase({ kind: "reading", stage }));
      const lines = raw.split("\n").map((l) => l.trim()).filter((l) => /\d{3}/.test(l));
      setText([...new Set(lines)].join("\n"));
      setPhase(lines.length ? { kind: "done" } : { kind: "failed", why: "На фото не нашлось цифр. Снимите ближе, чтобы бирка заняла большую часть кадра, или введите цифры ниже." });
    } catch {
      setPhase({ kind: "failed", why: "Распознавание не запустилось на этом устройстве. Введите цифры с бирки — животное найдётся так же." });
    }
  }

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (f) scan(f);
  };
  const example = async (src: string) => scan(await (await fetch(src)).blob());

  const reading = phase.kind === "reading";
  const out = useRef<HTMLElement>(null);
  // on a phone the answer is below the photo: bring it into view once it is there
  useEffect(() => {
    if (res && phase.kind === "done" && matchMedia("(max-width: 860px)").matches) out.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [res, phase.kind]);
  const top = res?.items[0];

  return (
    <div className="scan">
      <header className="scan-head">
        <h1>Скан бирки</h1>
        <p>Сфотографируйте ушную бирку. Номер читается прямо на телефоне, а животное находится, даже если пара цифр стёрлась.</p>
      </header>

      <div className="scan-grid">
        <section className="scan-shot" aria-label="Снимок бирки">
          {photo ? (
            <div className={`scan-photo ${reading ? "reading" : ""}`}>
              <img src={photo} alt="Снимок бирки" />
              {reading && <i className="scan-line" aria-hidden />}
            </div>
          ) : (
            <div className="scan-empty" aria-hidden>
              <svg viewBox="0 0 120 140" width="120" height="140"><path d="M44 8h32a14 14 0 0 1 14 14v12h10a10 10 0 0 1 10 10v84a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V44a10 10 0 0 1 10-10h10V22A14 14 0 0 1 44 8z" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="60" cy="24" r="6" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M30 78h60M36 100h48" stroke="currentColor" strokeWidth="6" /></svg>
            </div>
          )}
          <div className="scan-actions">
            <label className="btn primary lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>
              {photo ? "Переснять" : "Сфотографировать бирку"}
              <input type="file" accept="image/*" capture="environment" onChange={onFile} hidden disabled={reading} />
            </label>
            <label className="btn lg">
              Выбрать фото
              <input type="file" accept="image/*" onChange={onFile} hidden disabled={reading} />
            </label>
          </div>
        </section>

        <section className="scan-out" aria-live="polite" ref={out}>
          {reading && <Steps stage={phase.stage} />}
          {phase.kind === "failed" && <p className="scan-msg">{phase.why}</p>}

          {(phase.kind === "done" || phase.kind === "failed" || manual || text) && (
            <label className="field scan-digits">
              {phase.kind === "done" ? "Прочитано с бирки — можно поправить" : "Цифры с бирки"}
              <textarea className="input" rows={Math.min(4, Math.max(2, text.split("\n").length))} value={text}
                onChange={(e) => setText(e.target.value)} placeholder="Например, 14935 или KZT160114935" autoFocus={manual} />
            </label>
          )}
          {phase.kind === "idle" && !text && !manual && (
            <div className="scan-how">
              <ol>
                <li><b>Снимите бирку</b> так, чтобы номер было видно целиком.</li>
                <li><b>Цифры прочитаются</b> на телефоне — фото никуда не отправляется.</li>
                <li><b>Животное найдётся</b> по ИНЖ или инвентарному номеру, даже если одна-две цифры стёрлись, — с предупреждениями: стоп-лист по молоку, лейкоз, вопросы к данным.</li>
              </ol>
              <button type="button" className="btn ghost" onClick={() => setManual(true)}>Ввести цифры вручную</button>
            </div>
          )}

          {res && text.trim() && (
            res.items.length === 0 ? (
              <p className="scan-msg">{busy ? "Ищем…" : "В стаде нет животного с такими цифрами. Проверьте цифры или переснимите ближе."}</p>
            ) : (
              <>
                {res.sure && top ? (
                  <Found h={top} />
                ) : (
                  <p className="scan-note">Похожие номера — сверьте с биркой:</p>
                )}
                <ul className="scan-list">
                  {res.items.slice(res.sure ? 1 : 0).map((h) => (
                    <li key={h.id}>
                      <Link to={`/animals/${h.id}`} className="scan-row">
                        <Tag inv={h.inv_no} size="sm" gone={h.status !== "active"} />
                        <span><b>{h.name ?? "без клички"}</b> <Inzh h={h} /></span>
                        <span className="faint">{h.status === "active" ? h.group : h.status_label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )
          )}
        </section>

        <section className="scan-examples" aria-label="Примеры снимков">
          <span>Нет бирки под рукой? Примеры:</span>
          <div>
            {EXAMPLES.map((x) => (
              <button key={x.src} type="button" onClick={() => example(x.src)} disabled={reading}>
                <img src={x.src} alt="" />
                {x.label}
              </button>
            ))}
          </div>
          <small>Снимки подготовлены для демонстрации. Можно навести телефон и на бирку 3D-коровы в паспорте на экране ноутбука.</small>
        </section>
      </div>
    </div>
  );
}

function Steps({ stage }: { stage: OcrStage | null }) {
  const engine = !stage || stage.step === "engine";
  return (
    <ol className="scan-steps">
      <li className={engine ? "now" : "done"}>
        Готовим распознавание {engine && stage ? `· ${Math.round(stage.progress * 100)}%` : ""}
        <small>в первый раз загружается около 8 МБ, дальше — мгновенно</small>
      </li>
      <li className={stage?.step === "read" ? "now" : ""}>Читаем цифры {stage?.step === "read" ? `· ${Math.round(stage.progress * 100)}%` : ""}</li>
      <li>Ищем в стаде</li>
    </ol>
  );
}

function Found({ h }: { h: Hit }) {
  const m = h.match;
  return (
    <article className="scan-found">
      <span className="scan-kicker">Это</span>
      <h2>{h.name ?? "Без клички"} · № {h.inv_no ?? "—"}</h2>
      <p className="scan-id"><Inzh h={h} /></p>
      <p className="faint">
        {h.status === "active" ? h.group ?? "в стаде" : h.status_label}
        {" · "}
        {m.field === "inzh"
          ? m.misread ? `${m.misread} ${m.misread === 1 ? "цифра стёрта или прочитана" : "цифры стёрты или прочитаны"} иначе — остальное совпало` : "совпало без ошибок"
          : "совпал инвентарный номер"}
        {m.agree && m.agree > 1 ? " · номер подтверждён дважды" : ""}
      </p>
      {h.warnings.length > 0 && (
        <ul className="scan-warn">
          {h.warnings.map((w) => <li key={w}>{w}</li>)}
        </ul>
      )}
      <Link to={`/animals/${h.id}`} className="btn primary lg">Открыть паспорт</Link>
    </article>
  );
}

/** ИНЖ with the digits that matched the photo marked. */
function Inzh({ h }: { h: Hit }) {
  if (!h.inzh) return <span className="faint">ИНЖ нет</span>;
  if (h.match.field !== "inzh") return <span className="inzh">{h.inzh}</span>;
  const pre = h.inzh.length - h.inzh.replace(/\D/g, "").length;
  const [a, b] = h.match.span;
  return (
    <span className="inzh">
      {h.inzh.slice(0, pre + a)}<mark>{h.inzh.slice(pre + a, pre + b)}</mark>{h.inzh.slice(pre + b)}
    </span>
  );
}
