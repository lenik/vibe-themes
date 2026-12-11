#!/usr/bin/env node
/**
 * Pack per-theme lookfeel sources → public HTML.
 *
 * Source (one file per theme id):
 *   scripts/lookfeel-src/{themeId}.mjs
 *
 * Output:
 *   home/public/lookfeel/{themeId}.html
 *   home/public/lookfeel-div/{themeId}.html
 *   home/src/data/lookfeel.json
 *
 * Lookfeel is a reference website for the theme atmosphere — not Docs essay paste.
 */

import { mkdirSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { themeCatalog } from "./theme-catalog.mjs";
import { resolveThemeColors } from "./palette-resolve.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const srcDir = join(__dirname, "lookfeel-src");
const lookDir = join(root, "home", "public", "lookfeel");
const divDir = join(root, "home", "public", "lookfeel-div");
const dataOut = join(root, "home", "src", "data", "lookfeel.json");

rmSync(lookDir, { recursive: true, force: true });
rmSync(divDir, { recursive: true, force: true });
mkdirSync(lookDir, { recursive: true });
mkdirSync(divDir, { recursive: true });

/** @param {Record<string, string>} ui */
function tokenBlock(ui) {
  const muted =
    ui.mutedFg === "#000000" || ui.mutedFg === "#FFFFFF"
      ? ui.windowFg === "#000000" || String(ui.windowFg || "").toLowerCase() === "#000000"
        ? "#5a4548"
        : "#a89890"
      : ui.mutedFg;
  const map = {
    "--vibe-window-bg": ui.windowBg,
    "--vibe-window-fg": ui.windowFg,
    "--vibe-window-shadow": ui.windowShadow,
    "--vibe-panel-bg": ui.panelBg,
    "--vibe-surface-bg": ui.surfaceBg,
    "--vibe-muted-fg": muted,
    "--vibe-action-fg": ui.actionFg,
    "--vibe-prompt-bg": ui.promptBg,
    "--vibe-interval-bg": ui.intervalBg,
    "--vibe-interval-fg": ui.intervalFg,
    "--vibe-quote-bg": ui.quoteBg,
    "--vibe-quote-glow": ui.quoteGlow,
    "--vibe-quote-text": ui.quoteText,
    "--vibe-card-bg": ui.cardBg,
    "--vibe-selected-bg": ui.selectedBg,
    "--vibe-today-bg": ui.todayBg,
    "--vibe-border": ui.border,
    "--vibe-weekday-header": ui.weekdayHeader,
    "--vibe-chart-highlight": ui.chartHighlight,
  };
  return Object.entries(map)
    .map(([k, v]) => `      ${k}: ${v};`)
    .join("\n");
}

/** @type {Record<string, import("./lookfeel-src/_types.mjs").LookfeelDesign>} */
const designs = {};
for (const name of readdirSync(srcDir)) {
  if (!name.endsWith(".mjs") || name.startsWith("_")) continue;
  const id = name.replace(/\.mjs$/, "");
  const mod = await import(pathToFileURL(join(srcDir, name)).href);
  const design = mod.default;
  if (!design?.css || typeof design.body !== "function" || typeof design.div !== "function") {
    console.error(`invalid lookfeel source: ${name}`);
    process.exit(1);
  }
  designs[id] = design;
}

/** @type {Record<string, { family: string, fonts: string, fontVars: string }>} */
const index = {};
const missing = [];

for (const entry of themeCatalog) {
  const design = designs[entry.id];
  if (!design) {
    missing.push(entry.id);
    continue;
  }

  const { ui } = resolveThemeColors(entry);
  const schemeLabel = entry.type === "dark" ? "Dark" : "Light";
  const pageTitle = `${entry.label} (${schemeLabel}) — lookfeel`;

  const page = `<!DOCTYPE html>
<html lang="en" data-vibe-theme="${entry.id}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${pageTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=${design.fonts}&display=swap" rel="stylesheet" />
  <style>
    :root {
${tokenBlock(ui)}
      ${design.fontVars}
    }
    ${design.css}
  </style>
</head>
<body>
${design.body()}
</body>
</html>
`;

  writeFileSync(join(lookDir, `${entry.id}.html`), page);
  writeFileSync(join(divDir, `${entry.id}.html`), design.div());
  index[entry.id] = {
    family: entry.family,
    fonts: design.fonts,
    fontVars: design.fontVars,
  };
}

if (missing.length) {
  console.error(`missing lookfeel-src for ${missing.length} themes:\n  ${missing.join("\n  ")}`);
  process.exit(1);
}

const extras = Object.keys(designs).filter((id) => !themeCatalog.some((t) => t.id === id));
if (extras.length) {
  console.warn(`extra lookfeel-src (not in catalog): ${extras.join(", ")}`);
}

writeFileSync(
  dataOut,
  JSON.stringify({ generatedAt: new Date().toISOString(), themes: index }, null, 2) + "\n",
);
console.log(`packed ${Object.keys(index).length} lookfeel sites from scripts/lookfeel-src/*.mjs`);
