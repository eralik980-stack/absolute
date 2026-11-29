import { useEffect, useMemo, useRef, useState } from "react";
import { fmtDate } from "../api";
import type { Stage, StageState } from "../stage/createStage";
import { coatFor } from "../stage/coat";
import { buildMedcard, SITES, type Treat } from "../lib/medcard";

type Rec = { date: string; title: string; detail: string | null; source: { sheet: string; row: number | null; method: string; by?: string } | null };

type Props = {
  hero?: boolean;
  /** the big word in the fog behind the cow (the animal's name, or the product name on the landing) */
  word?: string | null;
  inv: number | null;
  inzh: string | null;
  latest: Rec | null;
  /** passport data that shapes the illustration: coat by breed and ИНЖ, size by age */
  breed?: string | null;
  birth?: string | null;
  asOf?: string | null;
  /** passport treatments: shown as the health record on the body */
  treatments?: Treat[];
};

// the serverless demo ships the same model as glTF JSON (see backend/scripts/export_static.py)
const MODEL = `${import.meta.env.BASE_URL}models/${import.meta.env.VITE_STATIC === "1" ? "cow.model.json" : "cow.glb"}`;
const CONFIG = `${import.meta.env.BASE_URL}models/cow.json`;
const POSTER = `${import.meta.env.BASE_URL}models/cow-poster.jpg`;

/** Left half of the passport: the animal in a dark room under one light, with the ear tag you can zoom to. */
export default function CowStage({ hero = false, word, inv, inzh, latest, breed = null, birth = null, asOf = null, treatments }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const [state, setState] = useState<StageState>("loading");
  const [focused, setFocused] = useState(false);
  const [calib, setCalib] = useState<number[] | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [med, setMed] = useState(false);
  const [site, setSite] = useState<string | null>(null);
  const card = useMemo(() => (treatments ? buildMedcard(treatments) : null), [treatments]);
  const reduced = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const calibrate = new URLSearchParams(location.search).has("calib") || location.hash.includes("calib");

  useEffect(() => {
    let cancelled = false;
    const el = box.current;
    if (!el) return;
    import("../stage/createStage").then(({ createStage }) => {
      if (cancelled) return;
      stage.current = createStage(el, {
        modelUrl: MODEL,
        configUrl: CONFIG,
        tagLines: { inv: inv ? String(inv) : "—", inzh: inzh ?? "без ИНЖ" },
        reducedMotion: reduced,
        calibrate,
        hero,
        coat: coatFor({ inzh, breed, birth_date: birth, as_of: asOf }),
        bg: getComputedStyle(el).getPropertyValue("--stage").trim(),
        onState: setState,
        onTag: setFocused,
        onCalib: setCalib,
      });
      if (!stage.current) setState("no-webgl");
    });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && stage.current?.reset();
    window.addEventListener("keydown", esc);
    return () => {
      cancelled = true;
      window.removeEventListener("keydown", esc);
      stage.current?.destroy();
      stage.current = null;
    };
    // the stage is rebuilt only when the animal changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inv, inzh, breed, birth, attempt]);

  useEffect(() => {
    const st = stage.current;
    if (!st || state !== "model") return;
    if (!med || !card) return st.setMarks(null);
    const warn = new Set(card.warnings.map((w) => w.site));
    st.setMarks(card.sites.map((x) => ({ code: x.code, f: x.f, label: x.label, count: x.count, on: x.code === site, warn: warn.has(x.code) })), setSite);
  }, [med, card, site, state]);
  const cur = card?.sites.find((x) => x.code === site) ?? null;
  const pl = (n: number) => (n === 1 ? "лечение" : n < 5 ? "лечения" : "лечений");

  return (
    <>
      {/* a still of the same scene shows at once; the live 3D fades in over it */}
      <img className={`stage-poster ${state === "model" ? "gone" : ""}`} src={POSTER} alt="" aria-hidden
        onError={(e) => ((e.target as HTMLImageElement).style.display = "none")} />
      {word && (
        // the name stands behind the cow in the fog; it steps back during the close-up of the tag
        <div className={`stage-word ${focused ? "away" : ""} ${state === "model" ? "on" : ""}`} aria-hidden style={{ ["--n" as string]: Math.max(word.length, 4) }}>
          {word}
        </div>
      )}
      <div className="stage-fog" aria-hidden><i /><i /></div>
      <div ref={box} className={`stage ${state === "model" ? "ready" : ""}`} />
      {state === "loading" && <div className="stage-load" role="status"><span />Загружаем 3D-модель</div>}
      {state === "error" && (
        <div className="stage-msg">
          3D-модель не загрузилась — проверьте соединение.{" "}
          <button className="btn sm" onClick={() => setAttempt((x) => x + 1)}>Повторить</button>
        </div>
      )}
      {state === "no-webgl" && <p className="stage-msg">Браузер не показывает 3D. Данные паспорта справа доступны полностью.</p>}
      {calibrate && <div className="calib">{calib ? `tag: [${calib.join(", ")}] — сохранено, вставьте в cow.json` : "Разметка: кликните по уху с биркой"}</div>}

      {!hero && focused && (
        <div className="tagcard" role="dialog" aria-label="Ушная бирка">
          <div className="k">ИНЖ — индивидуальный номер животного</div>
          <div className="v">{inzh ?? "Нет записи"}</div>
          <div className="row" style={{ marginTop: 8, gap: 16 }}>
            <span><span className="k">Инв. № </span>{inv ?? "Нет записи"}</span>
          </div>
          {latest && (
            <div className="rec">
              <div className="k">Последняя запись в журнале · {fmtDate(latest.date)}</div>
              <div style={{ marginTop: 2 }}>{latest.title}</div>
              {latest.detail && <div className="faint">{latest.detail}</div>}
              {latest.source && (
                <div className="src" style={{ marginTop: 4 }}>
                  {latest.source.method === "entry"
                    ? `внесено в BoviID${latest.source.by ? `: ${latest.source.by}` : ""}`
                    : `${latest.source.sheet}${latest.source.row ? `, строка ${latest.source.row}` : ""}`}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {!hero && med && card && (
        <div className="medcard" role="dialog" aria-label="Медкарта на теле">
          {cur ? (
            <>
              <button className="linkbtn k" onClick={() => setSite(null)}>← вся медкарта</button>
              <h3>{cur.label}</h3>
              <div className="k">{cur.count} {pl(cur.count)} · последнее {fmtDate(cur.last)}</div>
              {card.warnings.filter((w) => w.site === cur.code).map((w) => <div key={w.text} className="warnbox">{w.text}</div>)}
              <ul>
                {cur.items.slice(0, 8).map((t) => (
                  <li key={t.id}><b>{fmtDate(t.date)}</b> · {t.diagnosis}{t.drug ? `, ${t.drug}` : ""}{t.vet && <div className="k">{t.vet}</div>}</li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <h3>Медкарта на теле</h3>
              <div className="k">{card.total ? `${card.total} ${pl(card.total)} за всю историю. Нажмите на точку на корове.` : "Лечений не было."}</div>
              {card.warnings.map((w) => <div key={w.text} className="warnbox">{SITES[w.site].label}: {w.text}</div>)}
              <ul>
                {card.sites.map((x) => (
                  <li key={x.code}><button className="linkbtn" onClick={() => setSite(x.code)}>{x.label}</button> — {x.count}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      {hero ? (
        state === "model" && <p className="stage-hint">Потяните, чтобы повернуть</p>
      ) : (
      <div className="stage-ui">
          <p className="stage-note">
            {state === "model" && "Иллюстрация по данным паспорта: окрас — по породе и ИНЖ, размер — по возрасту, номера на бирке — этого животного."}
          </p>
          {state === "model" && (
            <div className="stage-ctl">
              {card && !focused && (
                <button className="btn sm" aria-pressed={med} onClick={() => { if (med) stage.current?.reset(); setMed(!med); setSite(null); }}>
                  Медкарта{card.total ? ` · ${card.total}` : ""}
                </button>
              )}
              {focused ? (
                <button className="btn sm" onClick={() => stage.current?.reset()}>Общий вид</button>
              ) : (
                <button className="btn sm" onClick={() => stage.current?.focusTag()}>Бирка</button>
              )}
              {!focused && (
                <button className="btn sm" aria-label="Сбросить вид" title="Сбросить вид" onClick={() => stage.current?.reset()}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" /></svg>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}
