#!/usr/bin/env node
/**
 * Optional upstream pull from worldman SOP themes.
 *
 * The worldman merge into vibe-themes was one-time. This script is only useful
 * if upstream palettes change again — it re-imports persona/vibe/country UI,
 * token, web, and biz (upstream still calls this set `erp`) layers, then:
 *   - remaps Jan–Dec into local **Festival**
 *   - merges local named festivals from festival-extra-ui.mjs
 *   - keeps group order Persona → Vibe → Festival → Country
 *
 * Day-to-day palette work should happen in this repo; do not treat sync as a
 * required step after every edit.
 *
 * Usage: node scripts/sync-from-worldman.mjs [worldman-themes-dir]
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  festivalExtraUi,
  FESTIVAL_EXTRA_META,
} from "./festival-extra-ui.mjs";
import {
  personaExtraUi,
  PERSONA_EXTRA_META,
} from "./persona-extra-ui.mjs";
import {
  mapWeb,
  mapBiz,
  deriveTokens,
  WEB_STYLECLASSES,
  BIZ_STYLECLASSES,
} from "./styleclass-derive.mjs";
import { isKeptCountryFamily, COUNTRY_KEEP } from "./country-keep.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const scripts = __dirname;
const wmRoot =
  process.argv[2] || "/home/cursor/soptools/suite/worldman/themes";

const GROUP_ORDER = ["persona", "vibe", "festival", "country"];
const WM_GROUP_TO_LOCAL = { minor: "persona", vibe: "vibe", country: "country" };

const MONTH_FAMILIES = new Set([
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]);

const MONTH_KEY_RE =
  /^(dark)?(January|February|March|April|May|June|July|August|September|October|November|December)$/i;

/** @param {string} path */
function readTsv(path) {
  const lines = readFileSync(path, "utf8").trim().split("\n");
  const headers = lines[0].split("\t");
  return lines.slice(1).map((line) => {
    const cols = line.split("\t");
    /** @type {Record<string, string>} */
    const row = {};
    headers.forEach((h, i) => {
      row[h] = cols[i] ?? "";
    });
    return row;
  });
}

/** @param {string} id */
function themeBaseName(id) {
  return `${id}-color-theme.json`;
}

/**
 * @param {string} group
 * @param {string} id
 */
function themeRelPath(group, id) {
  return `${group}/${themeBaseName(id)}`;
}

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

/**
 * @param {Record<string, string>} palette
 */
function formatPalette(palette) {
  return Object.entries(palette)
    .map(([k, v]) => `    ${k}: ${JSON.stringify(v)},`)
    .join("\n");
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

/** @param {string} paletteKey */
function isMonthKey(paletteKey) {
  return MONTH_KEY_RE.test(paletteKey);
}

/**
 * @param {string} srcPath
 * @returns {Promise<Record<string, Record<string, string>>>}
 */
async function loadExport(srcPath, exportName) {
  const mod = await import(srcPath);
  if (!mod[exportName]) throw new Error(`${srcPath} missing ${exportName}`);
  return mod[exportName];
}

/**
 * Split month keys out of a vibe map into festival; keep the rest as vibe.
 * @param {Record<string, Record<string, string>>} map
 */
function splitMonths(map) {
  /** @type {Record<string, Record<string, string>>} */
  const vibe = {};
  /** @type {Record<string, Record<string, string>>} */
  const festival = {};
  for (const [k, v] of Object.entries(map)) {
    if (isMonthKey(k)) festival[k] = v;
    else vibe[k] = v;
  }
  return { vibe, festival };
}

const catalogRaw = readTsv(join(wmRoot, "catalog.tsv")).map((r) => {
  const group = WM_GROUP_TO_LOCAL[r.group] || r.group;
  const isMonth = MONTH_FAMILIES.has(r.family) || isMonthKey(r.paletteKey);
  return {
    ...r,
    group: isMonth ? "festival" : group,
  };
});

const byGroup = {
  persona: catalogRaw.filter((r) => r.group === "persona"),
  vibe: catalogRaw.filter((r) => r.group === "vibe"),
  festival: catalogRaw.filter((r) => r.group === "festival"),
  country: catalogRaw.filter(
    (r) => r.group === "country" && isKeptCountryFamily(r.family),
  ),
};

/* Local persona supplements. */
for (const meta of PERSONA_EXTRA_META) {
  const lightKey = meta.slug;
  const darkKey = `dark${meta.slug[0].toUpperCase()}${meta.slug.slice(1)}`;
  byGroup.persona.push({
    id: `light-${meta.slug}`,
    label: `Light ${meta.family}`,
    type: "light",
    group: "persona",
    family: meta.family,
    paletteKey: lightKey,
    catalog: "",
    locales: "",
  });
  byGroup.persona.push({
    id: `dark-${meta.slug}`,
    label: `Dark ${meta.family}`,
    type: "dark",
    group: "persona",
    family: meta.family,
    paletteKey: darkKey,
    catalog: "",
    locales: "",
  });
}

/* Named festivals are local-only — append after worldman months. */
for (const meta of FESTIVAL_EXTRA_META) {
  const lightKey = meta.slug === "dragon-boat" ? "dragonBoat" : meta.slug;
  const darkKey =
    meta.slug === "dragon-boat"
      ? "darkDragonBoat"
      : `dark${meta.slug[0].toUpperCase()}${meta.slug.slice(1)}`;
  byGroup.festival.push({
    id: `light-${meta.slug}`,
    label: `Light ${meta.family}`,
    type: "light",
    group: "festival",
    family: meta.family,
    paletteKey: lightKey,
    catalog: "",
    locales: "",
  });
  byGroup.festival.push({
    id: `dark-${meta.slug}`,
    label: `Dark ${meta.family}`,
    type: "dark",
    group: "festival",
    family: meta.family,
    paletteKey: darkKey,
    catalog: "",
    locales: "",
  });
}

const catalog = GROUP_ORDER.flatMap((g) => byGroup[g]);

const wmPersonaUi = await loadExport(join(wmRoot, "minor/ui-palettes.mjs"), "uiPalettes");
const wmVibeUiAll = await loadExport(join(wmRoot, "vibe/ui-palettes.mjs"), "uiPalettes");
const wmCountryUi = await loadExport(join(wmRoot, "country/ui-palettes.mjs"), "uiPalettes");
const { vibe: wmVibeUi, festival: wmMonthUi } = splitMonths(wmVibeUiAll);
const festivalUi = { ...wmMonthUi, ...festivalExtraUi };
const personaUi = { ...wmPersonaUi, ...personaExtraUi };

writeFileSync(
  join(scripts, "persona-ui-palettes.mjs"),
  serializePalettes(
    "Persona UI (UiTheme roles) — HSL strings.",
    personaUi,
    "uiPalettes",
    "Synced from worldman minor/ + local persona-extra-ui.mjs.",
  ),
);
writeFileSync(
  join(scripts, "vibe-ui-palettes.mjs"),
  serializePalettes(
    "Vibe UI (UiTheme roles) — HSL strings.",
    wmVibeUi,
    "uiPalettes",
    "Synced from worldman vibe/ (months remapped to festival/).",
  ),
);
writeFileSync(
  join(scripts, "festival-ui-palettes.mjs"),
  serializePalettes(
    "Festival UI (UiTheme roles) — HSL strings.",
    festivalUi,
    "uiPalettes",
    "Months from worldman vibe/ + local festival-extra-ui.mjs.",
  ),
);

{
  const keepKeys = new Set(byGroup.country.map((r) => r.paletteKey));
  /** @type {Record<string, Record<string, string>>} */
  const filteredCountryUi = {};
  for (const [k, v] of Object.entries(wmCountryUi)) {
    if (keepKeys.has(k)) filteredCountryUi[k] = v;
  }
  const body = serializePalettes(
    "Country UI palettes — HSL strings.",
    filteredCountryUi,
    "countryPalettes",
    `Kept families only (not zfr tiers): ${COUNTRY_KEEP.join(", ")}.`,
  );
  const defs = byGroup.country
    .map((r) => {
      const isDark = r.type === "dark";
      const file = themeRelPath("country", r.id);
      return `  [${JSON.stringify(r.label)}, ${JSON.stringify(r.paletteKey)}, ${isDark}, ${JSON.stringify(file)}],`;
    })
    .join("\n");
  writeFileSync(
    join(scripts, "country-palettes.mjs"),
    body.replace(
      /;\n$/,
      `;\n\n/** @type {[string, string, boolean, string][]} */\nexport const countryThemeDefs = [\n${defs}\n];\n`,
    ),
  );
  console.log(`wrote scripts/country-palettes.mjs (${byGroup.country.length} defs)`);
}

const personaTok = await loadExport(join(wmRoot, "minor/token-palettes.mjs"), "tokenPalettes");
const vibeTokAll = await loadExport(join(wmRoot, "vibe/token-palettes.mjs"), "tokenPalettes");
const countryTok = await loadExport(join(wmRoot, "country/token-palettes.mjs"), "tokenPalettes");
const { vibe: vibeTok, festival: monthTokByKey } = splitMonths(vibeTokAll);

/**
 * @param {typeof catalog} rows
 * @param {Record<string, Record<string, string>>} tokByPaletteKey
 */
function tokenEntriesFor(rows, tokByPaletteKey) {
  return rows.map((r) => {
    let src = tokByPaletteKey[r.paletteKey];
    if (!src && festivalExtraUi[r.paletteKey]) {
      src = deriveTokens(festivalExtraUi[r.paletteKey]);
    }
    if (!src) throw new Error(`Missing token palette for ${r.paletteKey}`);
    return `  ${JSON.stringify(themeBaseName(r.id))}: {\n${formatPalette(src)}\n  },`;
  });
}

/**
 * @param {string} group
 * @param {string} exportName
 * @param {typeof catalog} rows
 * @param {Record<string, Record<string, string>>} tokMap
 * @param {string} header
 */
function writeTokenGroup(group, exportName, rows, tokMap, header) {
  const dest = join(scripts, `${group}-token-palettes.mjs`);
  writeFileSync(
    dest,
    `${header}

${TOKEN_TYPEDEF}
/** @type {Record<string, TokenPalette>} */
export const ${exportName} = {
${tokenEntriesFor(rows, tokMap).join("\n")}
};
`,
  );
  console.log(`wrote ${dest} (${rows.length})`);
}

writeTokenGroup(
  "persona",
  "personaTokenPalettes",
  byGroup.persona,
  {
    ...personaTok,
    ...Object.fromEntries(
      Object.entries(personaExtraUi).map(([k, ui]) => [k, deriveTokens(ui)]),
    ),
  },
  `/**
 * Persona syntax token palettes.
 * Synced from worldman minor/ + local persona extras.
 */`,
);
writeTokenGroup(
  "vibe",
  "vibeTokenPalettes",
  byGroup.vibe,
  vibeTok,
  `/**
 * Vibe syntax token palettes.
 * Synced from worldman SOP themes/vibe/token-palettes.mjs (months excluded).
 */`,
);
writeTokenGroup(
  "festival",
  "festivalTokenPalettes",
  byGroup.festival,
  { ...monthTokByKey, ...Object.fromEntries(
    Object.entries(festivalExtraUi).map(([k, ui]) => [k, deriveTokens(ui)]),
  ) },
  `/**
 * Festival syntax token palettes (months + named festivals).
 */`,
);
writeTokenGroup(
  "country",
  "countryTokenPalettes",
  byGroup.country,
  countryTok,
  `/**
 * Country syntax token palettes (light + dark).
 * Synced from worldman SOP themes/country/token-palettes.mjs.
 */`,
);

/**
 * @param {string} wmGroup folder under worldman
 * @param {string} localGroup
 * @param {"web"|"erp"} set
 * @param {string} exportName local export (webPalettes | bizPalettes)
 */
async function syncStyleclassSet(wmGroup, localGroup, set, exportName) {
  const srcPath = join(wmRoot, wmGroup, `${set}-palettes.mjs`);
  const upstreamExport = set === "web" ? "webPalettes" : "erpPalettes";
  let map = await loadExport(srcPath, upstreamExport);
  if (localGroup === "persona") {
    for (const [k, ui] of Object.entries(personaExtraUi)) {
      map[k] = set === "web" ? mapWeb(ui) : mapBiz(ui);
    }
  }
  if (localGroup === "vibe" || localGroup === "festival") {
    const split = splitMonths(map);
    map = localGroup === "vibe" ? split.vibe : { ...split.festival };
    if (localGroup === "festival") {
      for (const [k, ui] of Object.entries(festivalExtraUi)) {
        map[k] = set === "web" ? mapWeb(ui) : mapBiz(ui);
      }
    }
  }
  if (localGroup === "country") {
    const keepKeys = new Set(byGroup.country.map((r) => r.paletteKey));
    /** @type {Record<string, Record<string, string>>} */
    const filtered = {};
    for (const [k, v] of Object.entries(map)) {
      if (keepKeys.has(k)) filtered[k] = v;
    }
    map = filtered;
  }
  const title =
    set === "web"
      ? `${localGroup[0].toUpperCase()}${localGroup.slice(1)} WorldMan web styleclasses — HSL strings.`
      : `${localGroup[0].toUpperCase()}${localGroup.slice(1)} biz semantic colors — HSL strings.`;
  const dest = join(
    scripts,
    `${localGroup}-${set === "erp" ? "biz" : "web"}-palettes.mjs`,
  );
  writeFileSync(dest, serializePalettes(title, map, exportName));
  console.log(`wrote ${dest}`);
}

await syncStyleclassSet("minor", "persona", "web", "webPalettes");
await syncStyleclassSet("vibe", "vibe", "web", "webPalettes");
await syncStyleclassSet("vibe", "festival", "web", "webPalettes");
await syncStyleclassSet("country", "country", "web", "webPalettes");

await syncStyleclassSet("minor", "persona", "erp", "bizPalettes");
await syncStyleclassSet("vibe", "vibe", "erp", "bizPalettes");
await syncStyleclassSet("vibe", "festival", "erp", "bizPalettes");
await syncStyleclassSet("country", "country", "erp", "bizPalettes");

writeFileSync(
  join(scripts, "web-palettes.mjs"),
  `/**
 * Aggregated WorldMan web styleclass palettes (persona + vibe + festival + country).
 */
import { webPalettes as personaWeb } from "./persona-web-palettes.mjs";
import { webPalettes as vibeWeb } from "./vibe-web-palettes.mjs";
import { webPalettes as festivalWeb } from "./festival-web-palettes.mjs";
import { webPalettes as countryWeb } from "./country-web-palettes.mjs";
import { WEB_STYLECLASSES } from "./styleclass-derive.mjs";

/** @type {Record<string, Record<string, string>>} */
export const webPalettes = {
  ...personaWeb,
  ...vibeWeb,
  ...festivalWeb,
  ...countryWeb,
};

export { WEB_STYLECLASSES };
`,
);

writeFileSync(
  join(scripts, "biz-palettes.mjs"),
  `/**
 * Aggregated biz semantic palettes (persona + vibe + festival + country).
 * Upstream worldman still names this set \`erp\`; locally it is \`biz\`.
 */
import { bizPalettes as personaBiz } from "./persona-biz-palettes.mjs";
import { bizPalettes as vibeBiz } from "./vibe-biz-palettes.mjs";
import { bizPalettes as festivalBiz } from "./festival-biz-palettes.mjs";
import { bizPalettes as countryBiz } from "./country-biz-palettes.mjs";
import { BIZ_STYLECLASSES } from "./styleclass-derive.mjs";

/** @type {Record<string, Record<string, string>>} */
export const bizPalettes = {
  ...personaBiz,
  ...vibeBiz,
  ...festivalBiz,
  ...countryBiz,
};

export { BIZ_STYLECLASSES };
`,
);

const themeCatalog = catalog.map((r) => ({
  id: r.id,
  label: r.label,
  type: r.type,
  group: r.group,
  family: r.family,
  paletteKey: r.paletteKey,
  file: themeRelPath(r.group, r.id),
  uiTheme: r.type === "dark" ? "vs-dark" : "vs",
}));

writeFileSync(
  join(scripts, "theme-catalog.mjs"),
  `/**
 * Theme registry.
 * Ordered by group: persona → vibe → festival → country.
 * (Rebuilt by sync-from-worldman.mjs when re-pulling upstream.)
 */
export const themeCatalog = ${JSON.stringify(themeCatalog, null, 2)};

/** @type {readonly string[]} */
export const themeGroups = ${JSON.stringify(GROUP_ORDER)};
`,
);
console.log(
  `wrote scripts/theme-catalog.mjs (${themeCatalog.length} themes: ` +
    GROUP_ORDER.map((g) => `${g}=${byGroup[g].length}`).join(", ") +
    `)`,
);

const pkgPath = join(root, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
pkg.description =
  "Shared color themes in four groups: Persona, Vibe, Festival, and Country.";
if (!pkg.scripts.sync) {
  pkg.scripts.sync = "node scripts/sync-from-worldman.mjs";
}
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
console.log(`updated package.json (${themeCatalog.length} themes)`);

void existsSync;
void WEB_STYLECLASSES;
void BIZ_STYLECLASSES;
