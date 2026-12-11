#!/usr/bin/env node
/**
 * Sync app/vscode/package.json contributes.themes from themeCatalog.
 * Labels use "Group: Name" (e.g. Persona: Innocent).
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { themeCatalog } from "./theme-catalog.mjs";
import { GROUP_LABELS } from "../src/web/catalog.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const pkgPath = join(root, "app/vscode/package.json");

/**
 * @param {{ group: string, label: string }} entry
 */
export function vscodeThemeLabel(entry) {
  const group = GROUP_LABELS[entry.group] || entry.group;
  return `${group}: ${entry.label}`;
}

if (!existsSync(pkgPath)) {
  console.warn(`skip sync-vscode-manifest: missing ${pkgPath}`);
  process.exit(0);
}

const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
pkg.contributes = pkg.contributes || {};
pkg.contributes.themes = themeCatalog.map((entry) => ({
  label: vscodeThemeLabel(entry),
  uiTheme: entry.uiTheme,
  path: `./themes/${entry.file}`,
}));

writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
console.log(
  `Synced ${pkg.contributes.themes.length} themes → app/vscode/package.json`,
);
