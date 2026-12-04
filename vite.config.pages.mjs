import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this project from https://<user>.github.io/whatsAI/,
// so every asset URL needs the repository name as its prefix.
// The feedback plugin is intentionally left out: it is a local-only dev
// middleware that writes .feedback/comments.json to disk.
export default defineConfig({
  base: "/whatsAI/",
  build: {
    outDir: "dist/pages",
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  plugins: [react()],
});
