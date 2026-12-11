import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const repo = resolve(root, "..");

export default defineConfig({
  root,
  // Absolute base so deep routes (/demo/controls) resolve /assets/* correctly.
  base: "/",
  plugins: [react(), tailwindcss()],
  publicDir: "public",
  server: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
    fs: { allow: [repo] },
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
  },
  resolve: {
    alias: {
      "@": resolve(root, "src"),
      "@vibe-web": resolve(repo, "web"),
    },
  },
});
