import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  root: "src/nui",
  base: "./",
  resolve: {
    alias: {
      "@shared": resolve(__dirname, "src/shared"),
      "@nui": resolve(__dirname, "src/nui/src"),
    },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
  build: {
    outDir: "../../dist/nui",
    emptyOutDir: true,
  },
});
