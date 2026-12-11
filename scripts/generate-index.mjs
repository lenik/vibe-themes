#!/usr/bin/env node
/**
 * Build home/src/data/guide-data.json for the flagship home site.
 * Run: node scripts/generate-index.mjs
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync, existsSync } from "node:fs";
import { themeCatalog, themeGroups } from "./theme-catalog.mjs";
import { resolveThemeColors } from "./palette-resolve.mjs";
import { FAMILY_PROSE, GROUP_INTROS } from "./theme-guide-prose.mjs";
import { PROSE_LOCALES } from "./theme-guide-prose-locales.mjs";
import { DESIGN_LANGUAGE } from "./theme-design-language.mjs";
import { COUNTRY_KEEP } from "./country-keep.mjs";
import { parseFrontmatter } from "./md-utils.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "home", "src", "data");
mkdirSync(outDir, { recursive: true });

/** Prefer per-theme literary essay when present. */
function themeDocProse(entry) {
  const path = join(__dirname, "..", "docs", "themes", entry.group, `${entry.id}.md`);
  if (!existsSync(path)) return null;
  const { body } = parseFrontmatter(readFileSync(path, "utf8"));
  const afterH1 = body.replace(/^#[^\n]*\n+/, "").trim();
  const section = (heading) => {
    const m = body.match(new RegExp(`##\\s+${heading}\\s*\\n([\\s\\S]*?)(?=\\n##\\s+|$)`, "i"));
    return m ? m[1].trim() : null;
  };
  if (!/^##\s/m.test(afterH1)) {
    return { essay: afterH1, meaning: afterH1, atmosphere: null };
  }
  const meaning =
    section("Color understanding") || section("Family meaning") || section("Meaning");
  const atmosphere =
    section("Light atmosphere") ||
    section("Dark atmosphere") ||
    section("Design");
  const essay = [meaning, atmosphere].filter(Boolean).join("\n\n");
  return { essay, meaning: essay || meaning, atmosphere };
}

const SWATCH_UI = [
  "windowBg",
  "windowFg",
  "actionFg",
  "intervalFg",
  "panelBg",
  "surfaceBg",
  "border",
  "gitModified",
  "gitDeleted",
  "gitUntracked",
];

/**
 * @param {import("./theme-catalog.mjs").themeCatalog[number]} entry
 */
function swatchesFor(entry) {
  const { ui } = resolveThemeColors(entry);
  /** @type {Record<string, string>} */
  const out = {};
  for (const key of SWATCH_UI) {
    if (ui[key]) out[key] = ui[key];
  }
  return out;
}

const GROUP_LABELS = {
  persona: "Persona",
  vibe: "Vibe",
  festival: "Festival",
  country: "Country",
};

const groups = themeGroups.map((groupId) => {
  const entries = themeCatalog.filter((t) => t.group === groupId);
  /** @type {Map<string, typeof entries>} */
  const byFamily = new Map();
  for (const e of entries) {
    if (!byFamily.has(e.family)) byFamily.set(e.family, []);
    byFamily.get(e.family).push(e);
  }

  const families = [...byFamily.entries()].map(([family, variants]) => {
    const lights = variants.filter((v) => v.type === "light");
    const darks = variants.filter((v) => v.type === "dark");
    const ordered = [...lights, ...darks];
    const prose = FAMILY_PROSE[family] || {
      meaning: `${family} theme family.`,
    };
    const lightDoc = lights[0] ? themeDocProse(lights[0]) : null;
    const darkDoc = darks[0] ? themeDocProse(darks[0]) : null;
    const lang = DESIGN_LANGUAGE[family] || {};
    const stripSchemePrefix = (s) =>
      String(s || "")
        .trim()
        .replace(/^(浅色：|深色：|Light:\s*|Dark:\s*)/i, "");
    const meaningEn =
      lang.meaning || prose.meaning || lightDoc?.meaning || darkDoc?.meaning || `${family} theme family.`;
    // Scheme essays are wholes — prefer authored craft, then synced theme md essay
    const lightEn = stripSchemePrefix(
      lang.light || prose.light || lightDoc?.essay || lightDoc?.atmosphere || null,
    ) || null;
    const darkEn = stripSchemePrefix(
      lang.dark || prose.dark || darkDoc?.essay || darkDoc?.atmosphere || null,
    ) || null;
    /** @type {Record<string, { label?: string, meaning?: string, light?: string|null, dark?: string|null }>} */
    const i18n = {};
    for (const loc of /** @type {const} */ (["zh", "ja"])) {
      const locProse = PROSE_LOCALES.families?.[loc]?.[family] || {};
      i18n[loc] = {
        label: PROSE_LOCALES.labels?.[loc]?.[family] || family,
        meaning: locProse.meaning || meaningEn,
        light: locProse.light || lightEn,
        dark: locProse.dark || darkEn,
      };
    }
    return {
      family,
      label: family,
      meaning: meaningEn,
      light: lightEn,
      dark: darkEn,
      note: prose.note || lang.note || null,
      i18n,
      variants: ordered.map((v) => ({
        id: v.id,
        label: v.label,
        type: v.type,
        swatches: swatchesFor(v),
        docId: `theme-${v.id}`,
      })),
    };
  });

  /** @type {Record<string, { title: string, blurb: string }>} */
  const groupI18n = {};
  for (const loc of /** @type {const} */ (["zh", "ja"])) {
    const g = PROSE_LOCALES.groups?.[loc]?.[groupId];
    if (g) groupI18n[loc] = { title: g.title, blurb: g.blurb };
  }

  return {
    id: groupId,
    title: GROUP_LABELS[groupId] || groupId,
    blurb: GROUP_INTROS[groupId]?.blurb || "",
    i18n: groupI18n,
    familyCount: families.length,
    themeCount: entries.length,
    families,
  };
});

const payload = {
  generatedAt: new Date().toISOString(),
  title: "Vibe Themes",
  summary:
    "A shared color library in four groups — Persona, Vibe, Festival, Country — with hand-crafted light and dark palettes.",
  summaryI18n: {
    zh: "共享色库，四组——Persona、Vibe、Festival、Country——浅色与深色各自手作。",
    ja: "共有カラーライブラリは Persona / Vibe / Festival / Country の4群。ライトとダークはそれぞれ手作り。",
  },
  groupOrder: themeGroups,
  totals: {
    themes: themeCatalog.length,
    families: groups.reduce((n, g) => n + g.familyCount, 0),
  },
  countryPolicy:
    "Country themes are not aligned to i18n locale tiers. Keep list: populous or vividly distinctive — " +
    COUNTRY_KEEP.join(", ") +
    ".",
  groups,
};

writeFileSync(join(outDir, "guide-data.json"), JSON.stringify(payload, null, 2) + "\n");
writeFileSync(
  join(outDir, "guide-data.mjs"),
  `/** Auto-generated by scripts/generate-index.mjs — do not edit. */\nexport default ${JSON.stringify(payload, null, 2)};\n`,
);
console.log(
  `wrote home/src/data/guide-data.json (${payload.totals.themes} themes, ${payload.totals.families} families)`,
);
