import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  root: "src/nui",
  build: {
    outDir: "../../dist/nui",
    emptyOutDir: true,
  },
});
