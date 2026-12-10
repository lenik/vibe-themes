import { defineConfig } from "vite";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const repo = resolve(root, "..");

export default defineConfig({
  root,
  base: "./",
  publicDir: false,
  server: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
    fs: {
      allow: [repo],
    },
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
  },
  resolve: {
    alias: {
      // Prefer package exports; keep a short alias for CSS hrefs if needed
      "@vibe-web": resolve(repo, "web"),
    },
  },
});
