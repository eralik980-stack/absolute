/**
 * Reading an ear tag photo on the device itself (Tesseract, compiled to WebAssembly).
 * Everything ships with the site under /ocr — the engine, its worker and the English digit model —
 * so it works without any outside service. Loaded only when someone scans for the first time.
 */
import type { Worker } from "tesseract.js";

export type OcrStage = { step: "engine" | "read"; progress: number };

let worker: Promise<Worker> | null = null;
let listener: ((s: OcrStage) => void) | null = null;

function base() {
  return new URL(`${import.meta.env.BASE_URL}ocr/`, location.href).href;
}

function getWorker(): Promise<Worker> {
  if (!worker) {
    worker = (async () => {
      const { createWorker } = await import("tesseract.js");
      const w = await createWorker("eng", 1, {
        workerPath: base() + "ocr-worker.js",
        corePath: base(),
        langPath: base(),
        workerBlobURL: false,
        cacheMethod: "none",
        logger: (m: { status: string; progress: number }) => {
          const step = m.status.startsWith("recognizing") ? "read" : "engine";
          listener?.({ step, progress: m.progress ?? 0 });
        },
      });
      await w.setParameters({ tessedit_char_whitelist: "0123456789KZT" });
      return w;
    })();
    worker.catch(() => (worker = null)); // a failed start can be retried
  }
  return worker;
}

/** Photo → canvas: limited size, grey, contrast stretched. Black print on yellow or white plastic both turn into dark-on-light. */
async function prepare(file: Blob): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const long = Math.max(img.naturalWidth, img.naturalHeight);
    const k = long > 1600 ? 1600 / long : long < 800 ? 800 / long : 1;
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * k);
    c.height = Math.round(img.naturalHeight * k);
    const g = c.getContext("2d", { willReadFrequently: true })!;
    g.drawImage(img, 0, 0, c.width, c.height);
    const d = g.getImageData(0, 0, c.width, c.height);
    const px = d.data;
    const hist = new Array(256).fill(0);
    const lum = new Uint8ClampedArray(px.length / 4);
    for (let i = 0, j = 0; i < px.length; i += 4, j++) {
      const v = (px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11) | 0;
      lum[j] = v;
      hist[v]++;
    }
    const total = lum.length;
    let lo = 0, hi = 255, acc = 0;
    while (lo < 255 && (acc += hist[lo]) < total * 0.02) lo++;
    acc = 0;
    while (hi > 0 && (acc += hist[hi]) < total * 0.02) hi--;
    const span = Math.max(1, hi - lo);
    for (let i = 0, j = 0; i < px.length; i += 4, j++) {
      const v = Math.max(0, Math.min(255, ((lum[j] - lo) * 255) / span));
      px[i] = px[i + 1] = px[i + 2] = v;
    }
    g.putImageData(d, 0, 0);
    return c;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Two passes (scattered text, then one block); the matcher gets both readings. */
export async function readTag(file: Blob, onStage?: (s: OcrStage) => void): Promise<string> {
  listener = onStage ?? null;
  try {
    const canvas = await prepare(file);
    const w = await getWorker();
    const out: string[] = [];
    for (const psm of ["11", "6"]) {
      await w.setParameters({ tessedit_pageseg_mode: psm as never });
      const r = await w.recognize(canvas);
      out.push(r.data.text);
    }
    return out.join("\n");
  } finally {
    listener = null;
  }
}
