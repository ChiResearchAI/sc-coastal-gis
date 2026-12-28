import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": "http://127.0.0.1:5081" } },
  build: { cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"], outDir: "../server/CoastalCounties.Api/wwwroot", emptyOutDir: true, chunkSizeWarningLimit: 2000 },
});
