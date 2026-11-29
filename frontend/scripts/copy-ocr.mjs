// Copies the Tesseract worker, WASM core and English model into public/ocr so the
// tag scanner works offline and from the serverless demo (no third-party CDN).
import { copyFileSync, mkdirSync } from "node:fs";
const out = new URL("../public/ocr/", import.meta.url);
mkdirSync(out, { recursive: true });
const nm = new URL("../node_modules/", import.meta.url);
for (const [from, to] of [
  ["tesseract.js/dist/worker.min.js", "worker.min.js"],
  ["tesseract.js-core/tesseract-core-simd-lstm.wasm.js", "tesseract-core-simd-lstm.wasm.js"],
  ["tesseract.js-core/tesseract-core-lstm.wasm.js", "tesseract-core-lstm.wasm.js"],
  ["@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz", "eng.traineddata.gz"],
]) copyFileSync(new URL(from, nm), new URL(to, out));
console.log("ocr assets -> public/ocr");
