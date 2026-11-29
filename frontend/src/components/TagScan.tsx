import { useEffect, useRef, useState } from "react";
import { api } from "../api";
import { bestMatches, digitRuns, type Candidate, type Match } from "../lib/match";
import { ErrorBox, Modal } from "./ui";

// OCR runs in the browser: the photo never leaves the phone, and it works on the
// serverless demo. Tesseract (~7 MB) is loaded only when someone presses "scan".
const base = import.meta.env.BASE_URL;
let workerP: Promise<{ recognize: (img: HTMLCanvasElement | File) => Promise<{ data: { text: string } }> }> | null = null;
function ocr() {
  if (!workerP)
    workerP = import("tesseract.js").then(async ({ createWorker }) => {
      const w = await createWorker("eng", 1, {
        workerPath: `${base}ocr/worker.min.js`,
        corePath: `${base}ocr/`,
        langPath: `${base}ocr/`,
        gzip: true,
      });
      await w.setParameters({ tessedit_char_whitelist: "0123456789 " });
      return w;
    });
  return workerP;
}

let herdP: Promise<Candidate[]> | null = null;
function herd() {
  if (!herdP)
    herdP = (async () => {
      const all: Candidate[] = [];
      for (let off = 0; ; off += 500) {
        const p = await api.get<{ total: number; items: Candidate[] }>(`/api/animals?status=all&limit=500&offset=${off}`);
        all.push(...p.items);
        if (off + 500 >= p.total) return all;
      }
    })();
  return herdP;
}

/** Draws a worn yellow ear tag, so the scanner can be tried without a cow nearby. */
function drawTag(num: string, smudge: boolean): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 520;
  c.height = 360;
  const g = c.getContext("2d")!;
  g.fillStyle = "#7a8a5c";
  g.fillRect(0, 0, c.width, c.height);
  g.translate(260, 185);
  g.rotate(smudge ? -0.08 : 0);
  g.fillStyle = "#f2c200";
  g.beginPath();
  g.roundRect(-190, -140, 380, 280, 46);
  g.fill();
  g.fillStyle = "#6b5a00";
  g.beginPath();
  g.arc(0, -105, 18, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#111";
  g.font = "900 150px Arial, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(num, 0, 25);
  if (smudge) {
    for (let i = 0; i < 260; i++) {
      g.fillStyle = `rgba(90,70,30,${Math.random() * 0.35})`;
      g.beginPath();
      g.arc(Math.random() * 380 - 190, Math.random() * 280 - 140, Math.random() * 6, 0, Math.PI * 2);
      g.fill();
    }
  }
  return c;
}

export default function TagScan({ onClose, onPick }: { onClose: () => void; onPick: (id: number) => void }) {
  const [stage, setStage] = useState<"idle" | "reading" | "done">("idle");
  const [preview, setPreview] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [runs, setRuns] = useState<string[]>([]);
  const [hits, setHits] = useState<Match[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const file = useRef<HTMLInputElement>(null);

  useEffect(() => { herd().catch(() => undefined); }, []);

  async function read(img: HTMLCanvasElement | File) {
    setErr(null);
    setStage("reading");
    setPreview(img instanceof File ? URL.createObjectURL(img) : img.toDataURL("image/jpeg", 0.8));
    try {
      const [w, cows] = await Promise.all([ocr(), herd()]);
      const r = await w.recognize(img);
      const found = digitRuns(r.data.text);
      setText(r.data.text.trim());
      setRuns(found);
      setHits(bestMatches(found, cows));
      setStage("done");
    } catch (e) {
      setErr(`Не удалось распознать: ${(e as Error).message}`);
      setStage("idle");
    }
  }

  async function sample(smudge: boolean) {
    const cows = (await herd()).filter((a) => a.status === "active" && a.inv_no);
    const a = cows[Math.floor(Math.random() * cows.length)];
    read(drawTag(String(a.inv_no), smudge));
  }

  return (
    <Modal title="Скан бирки" onClose={onClose}>
      <div className="stack scan">
        <p className="muted">
          Сфотографируйте бирку — номер распознаётся прямо в телефоне, фото никуда не отправляется. Даже если цифра стёрта или
          прочитана неверно, BoviID найдёт ближайшие номера по стаду (инв. № и ИНЖ).
        </p>
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          <button className="btn primary" onClick={() => file.current?.click()} disabled={stage === "reading"}>Сфотографировать бирку</button>
          <button className="btn" onClick={() => sample(false)} disabled={stage === "reading"}>Пример: чистая бирка</button>
          <button className="btn" onClick={() => sample(true)} disabled={stage === "reading"}>Пример: грязная бирка</button>
          <input ref={file} type="file" accept="image/*" capture="environment" hidden
            onChange={(e) => e.target.files?.[0] && read(e.target.files[0])} />
        </div>
        {err && <ErrorBox msg={err} />}
        {preview && <img src={preview} alt="Снимок бирки" className="scan-img" />}
        {stage === "reading" && <p className="muted">Распознаём номер… (первый запуск загружает модель, ~5 секунд)</p>}
        {stage === "done" && (
          <>
            <p className="faint">
              Прочитано: <code>{text || "—"}</code>{runs.length > 0 && <> → номера {runs.map((r) => <code key={r}>{r}</code>)}</>}
            </p>
            {hits.length === 0 ? (
              <p>Совпадений в стаде нет. Попробуйте снять ближе или введите номер в поиске.</p>
            ) : (
              <ul className="scan-hits">
                {hits.map((h, i) => (
                  <li key={h.id}>
                    <button className={i === 0 ? "panel panel-pad best" : "panel panel-pad"} onClick={() => onPick(h.id)}>
                      <span className={`tag sm ${h.status !== "active" ? "gone" : ""}`}><b>{h.inv_no ?? "—"}</b></span>
                      <span>
                        <b>{h.name ?? "без клички"}</b> · ИНЖ {h.inzh ?? "—"}
                        <small>
                          {h.dist === 0 ? "точное совпадение" : `отличается на ${h.dist} цифр${h.dist === 1 ? "у" : "ы"}`} по {h.via}
                          {" "}· уверенность {Math.round(Math.min(h.score, 1) * 100)}%
                        </small>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </Modal>
  );
}
