#!/usr/bin/env node
/**
 * Sync vibe-food-beauty-ui (+ elegant Ballet) into vibe-*-palettes, catalog, icons, prose.
 */

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { uiPalettes as vibeUi } from "./vibe-ui-palettes.mjs";
import { webPalettes as vibeWeb } from "./vibe-web-palettes.mjs";
import { bizPalettes as vibeBiz } from "./vibe-biz-palettes.mjs";
import { vibeTokenPalettes } from "./vibe-token-palettes.mjs";
import { themeCatalog, themeGroups } from "./theme-catalog.mjs";
import { FAMILY_LUCIDE, DEFAULT_LUCIDE } from "./theme-icon-glyphs.mjs";
import { FAMILY_PROSE, GROUP_INTROS } from "./theme-guide-prose.mjs";
import { PROSE_LOCALES } from "./theme-guide-prose-locales.mjs";
import { DESIGN_LANGUAGE } from "./theme-design-language.mjs";
import { mapWeb, mapBiz, deriveTokens } from "./styleclass-derive.mjs";
import {
  VIBE_FOOD_BEAUTY_META,
  VIBE_FOOD_BEAUTY_REMOVED_FAMILIES,
  VIBE_FOOD_BEAUTY_REMOVED_KEYS,
  VIBE_FOOD_BEAUTY_REMOVED_TOKEN_FILES,
  vibeFoodBeautyUi,
  balletUi,
  BALLET_META,
} from "./vibe-food-beauty-ui.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const scripts = __dirname;

/** @param {string} k */
function keyLit(k) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(k) ? k : JSON.stringify(k);
}

/**
 * @param {string} title
 * @param {Record<string, Record<string, string>>} obj
 * @param {string} exportName
 * @param {string} [note]
 */
function serializePalettes(title, obj, exportName, note = "") {
  const body = Object.keys(obj)
    .map((k) => {
      const entry = obj[k];
      const fields = Object.entries(entry)
        .map(([fk, fv]) => `    ${keyLit(fk)}: ${JSON.stringify(fv)},`)
        .join("\n");
      return `  ${keyLit(k)}: {\n${fields}\n  },`;
    })
    .join("\n");
  return `/**
 * ${title}
${note ? ` * ${note}\n` : ""} */
export const ${exportName} = {\n${body}\n};\n`;
}

const TOKEN_TYPEDEF = `/** @typedef {{
 *   comment: string,
 *   string: string,
 *   number: string,
 *   boolean: string,
 *   keyword: string,
 *   control: string,
 *   operator: string,
 *   punctuation: string,
 *   type: string,
 *   typeBuiltin: string,
 *   functionDef: string,
 *   functionCall: string,
 *   variable: string,
 *   parameter: string,
 *   property: string,
 *   constant: string,
 *   tag: string,
 *   tagBracket: string,
 *   attribute: string,
 *   jsxComponent: string,
 *   cssProperty: string,
 *   cssClass: string,
 *   cssId: string,
 *   cssValue: string,
 *   escape: string,
 *   heading: string,
 *   quoteText: string,
 * }} TokenPalette */
`;

const ui = { ...vibeUi };
const web = { ...vibeWeb };
const biz = { ...vibeBiz };
const tokens = { ...vibeTokenPalettes };

for (const k of VIBE_FOOD_BEAUTY_REMOVED_KEYS) {
  delete ui[k];
  delete web[k];
  delete biz[k];
}
for (const f of VIBE_FOOD_BEAUTY_REMOVED_TOKEN_FILES) {
  delete tokens[f];
}

for (const [k, palette] of Object.entries(vibeFoodBeautyUi)) {
  ui[k] = palette;
  web[k] = mapWeb(palette);
  biz[k] = mapBiz(palette);
}
for (const [k, palette] of Object.entries(balletUi)) {
  ui[k] = palette;
  web[k] = mapWeb(palette);
  biz[k] = mapBiz(palette);
}

tokens["light-ballet-color-theme.json"] = deriveTokens(balletUi.ballet);
tokens["dark-ballet-color-theme.json"] = deriveTokens(balletUi.darkBallet);

for (const meta of VIBE_FOOD_BEAUTY_META) {
  tokens[`light-${meta.slug}-color-theme.json`] = deriveTokens(
    vibeFoodBeautyUi[meta.lightKey],
  );
  if (!meta.lightOnly && meta.darkKey && vibeFoodBeautyUi[meta.darkKey]) {
    tokens[`dark-${meta.slug}-color-theme.json`] = deriveTokens(
      vibeFoodBeautyUi[meta.darkKey],
    );
  } else {
    delete tokens[`dark-${meta.slug}-color-theme.json`];
  }
}

writeFileSync(
  join(scripts, "vibe-ui-palettes.mjs"),
  serializePalettes("Vibe UI (UiTheme roles) — HSL strings.", ui, "uiPalettes"),
);
writeFileSync(
  join(scripts, "vibe-web-palettes.mjs"),
  serializePalettes("Vibe WorldMan web styleclasses — HSL strings.", web, "webPalettes"),
);
writeFileSync(
  join(scripts, "vibe-biz-palettes.mjs"),
  serializePalettes("Vibe biz semantic colors — HSL strings.", biz, "bizPalettes"),
);

const tokenBody = Object.keys(tokens)
  .map((k) => {
    const entry = tokens[k];
    const fields = Object.entries(entry)
      .map(([fk, fv]) => `    ${fk}: ${JSON.stringify(fv)},`)
      .join("\n");
    return `  ${JSON.stringify(k)}: {\n${fields}\n  },`;
  })
  .join("\n");
writeFileSync(
  join(scripts, "vibe-token-palettes.mjs"),
  `/**
 * Vibe syntax token palettes.
 */

${TOKEN_TYPEDEF}
/** @type {Record<string, TokenPalette>} */
export const vibeTokenPalettes = {\n${tokenBody}\n};\n`,
);

/** Catalog: drop removed + rebuild managed vibe craft/fruit/beauty entries. */
const managedFamilies = new Set([
  ...VIBE_FOOD_BEAUTY_REMOVED_FAMILIES,
  ...VIBE_FOOD_BEAUTY_META.map((m) => m.family),
]);

const kept = themeCatalog.filter((t) => !managedFamilies.has(t.family));

/** Insert craft themes after Aroma (before Liaozhai story vibes). */
const craftEntries = [];
for (const meta of VIBE_FOOD_BEAUTY_META) {
  craftEntries.push({
    id: `light-${meta.slug}`,
    label: meta.family === "Knit" ? "Knit" : meta.family === "Mangosteen" ? "Mangosteen" : meta.family,
    type: "light",
    group: "vibe",
    family: meta.family,
    paletteKey: meta.lightKey,
    file: `vibe/light-${meta.slug}-color-theme.json`,
    uiTheme: "vs",
  });
  if (!meta.lightOnly && meta.darkKey) {
    craftEntries.push({
      id: `dark-${meta.slug}`,
      label: meta.family === "Knit" ? "Knit" : meta.family,
      type: "dark",
      group: "vibe",
      family: meta.family,
      paletteKey: meta.darkKey,
      file: `vibe/dark-${meta.slug}-color-theme.json`,
      uiTheme: "vs-dark",
    });
  }
}

const vibeKept = kept.filter((t) => t.group === "vibe");
const nonVibe = kept.filter((t) => t.group !== "vibe");

/** Place Ballet before Perfume; keep existing ballet ids. */
const balletEntries = [
  {
    id: "light-ballet",
    label: "Ballet",
    type: "light",
    group: "vibe",
    family: "Ballet",
    paletteKey: "ballet",
    file: "vibe/light-ballet-color-theme.json",
    uiTheme: "vs",
  },
  {
    id: "dark-ballet",
    label: "Ballet",
    type: "dark",
    group: "vibe",
    family: "Ballet",
    paletteKey: "darkBallet",
    file: "vibe/dark-ballet-color-theme.json",
    uiTheme: "vs-dark",
  },
];

const withoutOldBallet = vibeKept.filter((t) => t.family !== "Ballet");
const aromaIdx = withoutOldBallet.findIndex((t) => t.family === "Aroma");
const insertAt =
  aromaIdx >= 0
    ? withoutOldBallet.findIndex((t, i) => i > aromaIdx && t.type === "dark" && t.family === "Aroma") + 1 ||
      aromaIdx + 1
    : withoutOldBallet.length;

const before = withoutOldBallet.slice(0, insertAt);
const after = withoutOldBallet.slice(insertAt).filter((t) => !managedFamilies.has(t.family));
const vibeOrdered = [...before, ...balletEntries, ...craftEntries, ...after];

const ordered = themeGroups.flatMap((g) =>
  g === "vibe" ? vibeOrdered : nonVibe.filter((t) => t.group === g),
);

writeFileSync(
  join(scripts, "theme-catalog.mjs"),
  `/**
 * Theme registry.
 * Ordered by group: persona → vibe → festival → country.
 */
export const themeCatalog = ${JSON.stringify(ordered, null, 2)};

/** @type {readonly string[]} */
export const themeGroups = ${JSON.stringify(themeGroups)};
`,
);

/** Icons */
const lucide = { ...FAMILY_LUCIDE };
for (const f of VIBE_FOOD_BEAUTY_REMOVED_FAMILIES) delete lucide[f];
lucide.Ballet = "person-standing";
for (const meta of VIBE_FOOD_BEAUTY_META) {
  lucide[meta.family] = meta.lucide;
}
writeFileSync(
  join(scripts, "theme-icon-glyphs.mjs"),
  `/**
 * Theme list icons — Lucide Static (ISC), one library for all groups.
 * Maps catalog \`family\` → lucide icon file stem under lucide-static/icons/.
 */

/** @type {Record<string, string>} */
export const FAMILY_LUCIDE = ${JSON.stringify(lucide, null, 2)};

/** Fallback Lucide icon when a family is missing from the map. */
export const DEFAULT_LUCIDE = ${JSON.stringify(DEFAULT_LUCIDE)};
`,
);

/** Prose EN */
const prose = { ...FAMILY_PROSE };
for (const f of VIBE_FOOD_BEAUTY_REMOVED_FAMILIES) delete prose[f];
prose.Ballet = {
  meaning: BALLET_META.meaning,
  light: BALLET_META.light,
  dark: BALLET_META.dark,
};
for (const meta of VIBE_FOOD_BEAUTY_META) {
  prose[meta.family] = {
    meaning: meta.meaning,
    light: meta.light,
    ...(meta.dark ? { dark: meta.dark } : {}),
  };
}
const intros = {
  ...GROUP_INTROS,
  vibe: {
    title: "Vibe",
    blurb:
      "Film, terminal, beauty, fruit, and craft atmosphere — retro OS, Ballet, Perfume / Makeup, Grape / Tomato / Mangosteen (light), Knit, Morandi, Liaozhai. Use when the product wants a story, not a nationality.",
  },
};
writeFileSync(
  join(scripts, "theme-guide-prose.mjs"),
  `/**
 * Editorial prose for theme families (English source).
 */

/** @typedef {{ meaning: string, light?: string|null, dark?: string|null, note?: string|null }} FamilyProse */

/** @type {Record<string, FamilyProse>} */
export const FAMILY_PROSE = ${JSON.stringify(prose, null, 2)};

/** Group introductions for the index hero sections. */
export const GROUP_INTROS = ${JSON.stringify(intros, null, 2)};
`,
);

/** Locales */
const locales = structuredClone(PROSE_LOCALES);
for (const loc of ["zh", "ja"]) {
  if (locales.labels?.[loc]) {
    for (const f of VIBE_FOOD_BEAUTY_REMOVED_FAMILIES) delete locales.labels[loc][f];
    locales.labels[loc].Ballet = loc === "zh" ? "Ballet（芭蕾）" : "Ballet（バレエ）";
    for (const meta of VIBE_FOOD_BEAUTY_META) {
      locales.labels[loc][meta.family] = loc === "zh" ? meta.labelZh : meta.labelJa;
    }
  }
  if (locales.families?.[loc]) {
    for (const f of VIBE_FOOD_BEAUTY_REMOVED_FAMILIES) delete locales.families[loc][f];
    locales.families[loc].Ballet = {
      meaning: loc === "zh" ? BALLET_META.meaningZh : BALLET_META.meaningJa,
      light: loc === "zh" ? BALLET_META.lightZh : BALLET_META.lightJa,
      dark: loc === "zh" ? BALLET_META.darkZh : BALLET_META.darkJa,
    };
    for (const meta of VIBE_FOOD_BEAUTY_META) {
      locales.families[loc][meta.family] = {
        meaning: loc === "zh" ? meta.meaningZh : meta.meaningJa,
        light: loc === "zh" ? meta.lightZh : meta.lightJa,
        ...(meta.dark
          ? { dark: loc === "zh" ? meta.darkZh : meta.darkJa }
          : {}),
      };
    }
  }
}
writeFileSync(
  join(scripts, "theme-guide-prose-locales.mjs"),
  `/**
 * Localized family labels + prose overlays (zh / ja).
 */

/** @type {any} */
export const PROSE_LOCALES = ${JSON.stringify(locales, null, 2)};
`,
);

/** Design language — color only */
const lang = { ...DESIGN_LANGUAGE };
for (const f of VIBE_FOOD_BEAUTY_REMOVED_FAMILIES) delete lang[f];
lang.Ballet = {
  meaning: BALLET_META.meaning,
  light: BALLET_META.light,
  dark: BALLET_META.dark,
  note: null,
  schemes: { light: true, dark: true },
};
for (const meta of VIBE_FOOD_BEAUTY_META) {
  lang[meta.family] = {
    meaning: meta.meaning,
    light: meta.light,
    ...(meta.dark ? { dark: meta.dark } : { dark: null }),
    note: null,
    schemes: { light: true, dark: !meta.lightOnly },
  };
}
writeFileSync(
  join(scripts, "theme-design-language.mjs"),
  `/**
 * Color understanding per catalog family (meaning + light/dark craft).
 * Used by generate-docs / generate-index / composites.
 * Product-line tips, roles, do/don't, mood images live nowhere — color only.
 */

/** @typedef {{
 *   meaning: string,
 *   light?: string|null,
 *   dark?: string|null,
 *   note?: string|null,
 *   schemes: { light: boolean, dark: boolean },
 * }} ThemeDesignLanguage */

/** @type {Record<string, ThemeDesignLanguage>} */
export const DESIGN_LANGUAGE = ${JSON.stringify(lang, null, 2)};
`,
);

/** Composites family layout map updates happen in generate-theme-composites — patch that file next via regex in shell if needed */

console.log(
  `synced food/beauty/knit: catalog=${ordered.length} themes; ui keys=${Object.keys(ui).length}; removed ${VIBE_FOOD_BEAUTY_REMOVED_FAMILIES.join(",")}`,
);
