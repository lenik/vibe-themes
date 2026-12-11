#!/usr/bin/env node
/**
 * Back-compat entry: prefer `pnpm run home` (Vite React home).
 */
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const child = spawn("pnpm", ["--filter", "vibe-themes-home", "start"], {
  cwd: root,
  stdio: "inherit",
  shell: false,
});
child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
