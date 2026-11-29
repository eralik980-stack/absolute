import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const STATIC = process.env.VITE_STATIC === "1"; // serverless demo, see backend/scripts/export_static.py

export default defineConfig({
  plugins: [react()],
  base: STATIC ? "./" : "/",
  // three.js is a separate chunk loaded only on the passport page
  build: { chunkSizeWarningLimit: 800, outDir: STATIC ? "dist-static" : "dist" },
  server: { port: 5173, proxy: { "/api": "http://127.0.0.1:8000" } },
});
