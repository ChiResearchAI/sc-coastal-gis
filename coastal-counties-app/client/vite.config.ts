import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": "http://127.0.0.1:5081" } },
  publicDir: process.env.VITE_ASSETS ? false : "public",
  base: process.env.BASE_PATH ?? "/",
  build: { cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"], outDir: process.env.OUT_DIR ?? "../server/CoastalCounties.Api/wwwroot", emptyOutDir: true, chunkSizeWarningLimit: 2000 },
});
