#!/usr/bin/env node
/**
 * Back-compat entry: prefer `pnpm --filter vibe-themes-demo start` (Vite).
 * This file remains so older docs/scripts still resolve.
 */
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const child = spawn("pnpm", ["--filter", "vibe-themes-demo", "start"], {
  cwd: root,
  stdio: "inherit",
  shell: false,
});
child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
