#!/usr/bin/env node
/**
 * Copy root themes/ + icon into app/vscode for VSIX packaging.
 */

import {
  cpSync,
  existsSync,
  mkdirSync,
  rmSync,
  copyFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const ext = join(root, "app/vscode");
const srcThemes = join(root, "themes");
const dstThemes = join(ext, "themes");
const srcIcon = join(root, "assets/image-512.png");
const dstAssets = join(ext, "assets");

function run(cmd, args) {
  const r = spawnSync(cmd, args, { cwd: root, stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

if (!existsSync(srcThemes) || !existsSync(join(srcThemes, "persona"))) {
  console.log("Generating themes/ …");
  run(process.execPath, [join(__dirname, "generate-themes.mjs")]);
  run(process.execPath, [join(__dirname, "sync-vscode-manifest.mjs")]);
}

if (existsSync(dstThemes)) rmSync(dstThemes, { recursive: true, force: true });
cpSync(srcThemes, dstThemes, { recursive: true });

mkdirSync(dstAssets, { recursive: true });
copyFileSync(srcIcon, join(dstAssets, "image-512.png"));
copyFileSync(join(root, "LICENSE"), join(ext, "LICENSE"));
copyFileSync(join(root, "README.md"), join(ext, "README.md"));
copyFileSync(join(root, "CHANGELOG.md"), join(ext, "CHANGELOG.md"));

console.log(`Synced themes + icon + LICENSE + README + CHANGELOG → ${ext}`);
