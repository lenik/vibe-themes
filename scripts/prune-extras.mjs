#!/usr/bin/env node
/**
 * Drop removed persona/festival extras from catalog, palettes, and theme files.
 * Then re-apply persona extras (Gold / Sunset / Steel / Oxblood).
 */

import { existsSync, rmSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { themeCatalog, themeGroups } from "./theme-catalog.mjs";
import { uiPalettes as personaUi } from "./persona-ui-palettes.mjs";
import { webPalettes as personaWeb } from "./persona-web-palettes.mjs";
import { bizPalettes as personaBiz } from "./persona-biz-palettes.mjs";
import { personaTokenPalettes } from "./persona-token-palettes.mjs";
import { uiPalettes as festivalUi } from "./festival-ui-palettes.mjs";
import { webPalettes as festivalWeb } from "./festival-web-palettes.mjs";
import { bizPalettes as festivalBiz } from "./festival-biz-palettes.mjs";
import { festivalTokenPalettes } from "./festival-token-palettes.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const DROP_PERSONA = new Set([
  "Scholar",
  "Hacker",
  "Artist",
  "Zen",
  "Noir",
  "Cottage",
  "Y2K",
]);
const DROP_FESTIVAL = new Set([
  "Diwali",
  "Halloween",
  "Carnival",
  "Eid",
  "Thanksgiving",
  "Muertos",
  "Hanukkah",
  "Songkran",
  "Valentine",
  "Dragon Boat",
]);

const DROP_PERSONA_KEYS = new Set([
  "scholar",
  "darkScholar",
  "hacker",
  "darkHacker",
  "artist",
  "darkArtist",
  "zen",
  "darkZen",
  "noir",
  "darkNoir",
  "cottage",
  "darkCottage",
  "y2k",
  "darkY2k",
]);

const DROP_FESTIVAL_KEYS = new Set([
  "diwali",
  "darkDiwali",
  "halloween",
  "darkHalloween",
  "carnival",
  "darkCarnival",
  "eid",
  "darkEid",
  "thanksgiving",
  "darkThanksgiving",
  "muertos",
  "darkMuertos",
  "hanukkah",
  "darkHanukkah",
  "songkran",
  "darkSongkran",
  "valentine",
  "darkValentine",
  "dragonBoat",
  "darkDragonBoat",
]);

const DROP_TOKEN_FILES = new Set([
  "light-scholar-color-theme.json",
  "dark-scholar-color-theme.json",
  "light-hacker-color-theme.json",
  "dark-hacker-color-theme.json",
  "light-artist-color-theme.json",
  "dark-artist-color-theme.json",
  "light-zen-color-theme.json",
  "dark-zen-color-theme.json",
  "light-noir-color-theme.json",
  "dark-noir-color-theme.json",
  "light-cottage-color-theme.json",
  "dark-cottage-color-theme.json",
  "light-y2k-color-theme.json",
  "dark-y2k-color-theme.json",
  "light-diwali-color-theme.json",
  "dark-diwali-color-theme.json",
  "light-halloween-color-theme.json",
  "dark-halloween-color-theme.json",
  "light-carnival-color-theme.json",
  "dark-carnival-color-theme.json",
  "light-eid-color-theme.json",
  "dark-eid-color-theme.json",
  "light-thanksgiving-color-theme.json",
  "dark-thanksgiving-color-theme.json",
  "light-muertos-color-theme.json",
  "dark-muertos-color-theme.json",
  "light-hanukkah-color-theme.json",
  "dark-hanukkah-color-theme.json",
  "light-songkran-color-theme.json",
  "dark-songkran-color-theme.json",
  "light-valentine-color-theme.json",
  "dark-valentine-color-theme.json",
  "light-dragon-boat-color-theme.json",
  "dark-dragon-boat-color-theme.json",
]);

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
 * @param {Record<string, unknown>} obj
 * @param {Set<string>} drop
 */
function omitKeys(obj, drop) {
  /** @type {Record<string, unknown>} */
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (!drop.has(k)) out[k] = v;
  }
  return out;
}

const catalog = themeCatalog.filter((t) => {
  if (t.group === "persona" && DROP_PERSONA.has(t.family)) return false;
  if (t.group === "festival" && DROP_FESTIVAL.has(t.family)) return false;
  return true;
});

writeFileSync(
  join(__dirname, "theme-catalog.mjs"),
  `/**
 * Theme registry.
 * Ordered by group: persona → vibe → festival → country.
 */
export const themeCatalog = ${JSON.stringify(catalog, null, 2)};

/** @type {readonly string[]} */
export const themeGroups = ${JSON.stringify(themeGroups)};
`,
);

writeFileSync(
  join(__dirname, "persona-ui-palettes.mjs"),
  serializePalettes(
    "Persona UI (UiTheme roles) — HSL strings.",
    /** @type {any} */ (omitKeys(personaUi, DROP_PERSONA_KEYS)),
    "uiPalettes",
    "Includes local persona-extra-ui.mjs supplements.",
  ),
);
writeFileSync(
  join(__dirname, "persona-web-palettes.mjs"),
  serializePalettes(
    "Persona WorldMan web styleclasses — HSL strings.",
    /** @type {any} */ (omitKeys(personaWeb, DROP_PERSONA_KEYS)),
    "webPalettes",
  ),
);
writeFileSync(
  join(__dirname, "persona-biz-palettes.mjs"),
  serializePalettes(
    "Persona biz semantic colors — HSL strings.",
    /** @type {any} */ (omitKeys(personaBiz, DROP_PERSONA_KEYS)),
    "bizPalettes",
  ),
);

const personaTokens = omitKeys(personaTokenPalettes, DROP_TOKEN_FILES);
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
const personaTokenBody = Object.keys(personaTokens)
  .map((k) => {
    const entry = /** @type {Record<string, string>} */ (personaTokens[k]);
    const fields = Object.entries(entry)
      .map(([fk, fv]) => `    ${fk}: ${JSON.stringify(fv)},`)
      .join("\n");
    return `  ${JSON.stringify(k)}: {\n${fields}\n  },`;
  })
  .join("\n");
writeFileSync(
  join(__dirname, "persona-token-palettes.mjs"),
  `/**
 * Persona syntax token palettes.
 */

${TOKEN_TYPEDEF}
/** @type {Record<string, TokenPalette>} */
export const personaTokenPalettes = {\n${personaTokenBody}\n};\n`,
);

writeFileSync(
  join(__dirname, "festival-ui-palettes.mjs"),
  serializePalettes(
    "Festival UI (UiTheme roles) — HSL strings.",
    /** @type {any} */ (omitKeys(festivalUi, DROP_FESTIVAL_KEYS)),
    "uiPalettes",
  ),
);
writeFileSync(
  join(__dirname, "festival-web-palettes.mjs"),
  serializePalettes(
    "Festival WorldMan web styleclasses — HSL strings.",
    /** @type {any} */ (omitKeys(festivalWeb, DROP_FESTIVAL_KEYS)),
    "webPalettes",
  ),
);
writeFileSync(
  join(__dirname, "festival-biz-palettes.mjs"),
  serializePalettes(
    "Festival biz semantic colors — HSL strings.",
    /** @type {any} */ (omitKeys(festivalBiz, DROP_FESTIVAL_KEYS)),
    "bizPalettes",
  ),
);

const festivalTokens = omitKeys(festivalTokenPalettes, DROP_TOKEN_FILES);
const festivalTokenBody = Object.keys(festivalTokens)
  .map((k) => {
    const entry = /** @type {Record<string, string>} */ (festivalTokens[k]);
    const fields = Object.entries(entry)
      .map(([fk, fv]) => `    ${fk}: ${JSON.stringify(fv)},`)
      .join("\n");
    return `  ${JSON.stringify(k)}: {\n${fields}\n  },`;
  })
  .join("\n");
writeFileSync(
  join(__dirname, "festival-token-palettes.mjs"),
  `/**
 * Festival syntax token palettes.
 */

${TOKEN_TYPEDEF}
/** @type {Record<string, TokenPalette>} */
export const festivalTokenPalettes = {\n${festivalTokenBody}\n};\n`,
);

const themeDirs = [
  join(root, "themes", "persona"),
  join(root, "themes", "festival"),
  join(root, "app", "vscode", "themes", "persona"),
  join(root, "app", "vscode", "themes", "festival"),
];
const dropSlugs = [
  "scholar",
  "hacker",
  "artist",
  "zen",
  "noir",
  "cottage",
  "y2k",
  "diwali",
  "halloween",
  "carnival",
  "eid",
  "thanksgiving",
  "muertos",
  "hanukkah",
  "songkran",
  "valentine",
  "dragon-boat",
];
for (const dir of themeDirs) {
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir)) {
    if (dropSlugs.some((s) => name.includes(s))) {
      rmSync(join(dir, name), { force: true });
    }
  }
}

const docDirs = [join(root, "docs", "themes", "persona"), join(root, "docs", "themes", "festival")];
for (const dir of docDirs) {
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir)) {
    if (dropSlugs.some((s) => name.includes(s))) {
      rmSync(join(dir, name), { force: true });
    }
  }
}

console.log(
  `pruned catalog → ${catalog.length} themes; dropped persona extras + named festivals`,
);

const apply = spawnSync(process.execPath, [join(__dirname, "apply-persona-extras.mjs")], {
  stdio: "inherit",
});
if (apply.status !== 0) process.exit(apply.status || 1);
