#!/usr/bin/env node
/**
 * Merge persona-extra-ui into persona palettes + theme-catalog.
 * Idempotent: skips keys already present.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { uiPalettes as personaUi } from "./persona-ui-palettes.mjs";
import { personaTokenPalettes } from "./persona-token-palettes.mjs";
import { webPalettes as personaWeb } from "./persona-web-palettes.mjs";
import { bizPalettes as personaBiz } from "./persona-biz-palettes.mjs";
import { themeCatalog, themeGroups } from "./theme-catalog.mjs";
import {
  personaExtraUi,
  PERSONA_EXTRA_META,
} from "./persona-extra-ui.mjs";
import { mapWeb, mapBiz, deriveTokens } from "./styleclass-derive.mjs";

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

const ui = { ...personaUi, ...personaExtraUi };
const web = { ...personaWeb };
const biz = { ...personaBiz };
const tokens = { ...personaTokenPalettes };

/** @type {typeof themeCatalog} */
const newEntries = [];

for (const meta of PERSONA_EXTRA_META) {
  const lightKey = meta.slug;
  const darkKey = `dark${meta.slug[0].toUpperCase()}${meta.slug.slice(1)}`;
  const lightId = `light-${meta.slug}`;
  const darkId = `dark-${meta.slug}`;
  web[lightKey] = mapWeb(personaExtraUi[lightKey]);
  web[darkKey] = mapWeb(personaExtraUi[darkKey]);
  biz[lightKey] = mapBiz(personaExtraUi[lightKey]);
  biz[darkKey] = mapBiz(personaExtraUi[darkKey]);
  tokens[`${lightId}-color-theme.json`] = deriveTokens(personaExtraUi[lightKey]);
  tokens[`${darkId}-color-theme.json`] = deriveTokens(personaExtraUi[darkKey]);

  if (!themeCatalog.some((t) => t.id === lightId)) {
    newEntries.push({
      id: lightId,
      label: meta.family,
      type: "light",
      group: "persona",
      family: meta.family,
      paletteKey: lightKey,
      file: `persona/${lightId}-color-theme.json`,
      uiTheme: "vs",
    });
  }
  if (!themeCatalog.some((t) => t.id === darkId)) {
    newEntries.push({
      id: darkId,
      label: meta.family,
      type: "dark",
      group: "persona",
      family: meta.family,
      paletteKey: darkKey,
      file: `persona/${darkId}-color-theme.json`,
      uiTheme: "vs-dark",
    });
  }
}

writeFileSync(
  join(scripts, "persona-ui-palettes.mjs"),
  serializePalettes(
    "Persona UI (UiTheme roles) — HSL strings.",
    ui,
    "uiPalettes",
    "Includes local persona-extra-ui.mjs supplements.",
  ),
);
writeFileSync(
  join(scripts, "persona-web-palettes.mjs"),
  serializePalettes(
    "Persona WorldMan web styleclasses — HSL strings.",
    web,
    "webPalettes",
  ),
);
writeFileSync(
  join(scripts, "persona-biz-palettes.mjs"),
  serializePalettes(
    "Persona biz semantic colors — HSL strings.",
    biz,
    "bizPalettes",
  ),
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
  join(scripts, "persona-token-palettes.mjs"),
  `/**
 * Persona syntax token palettes.
 */

${TOKEN_TYPEDEF}
/** @type {Record<string, TokenPalette>} */
export const personaTokenPalettes = {\n${tokenBody}\n};\n`,
);

const withoutDup = themeCatalog.filter(
  (t) => !newEntries.some((n) => n.id === t.id),
);
const persona = [
  ...withoutDup.filter((t) => t.group === "persona"),
  ...newEntries,
];
const rest = withoutDup.filter((t) => t.group !== "persona");
const ordered = themeGroups.flatMap((g) =>
  g === "persona" ? persona : rest.filter((t) => t.group === g),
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

console.log(
  `persona extras applied: +${newEntries.length} catalog entries; ui keys=${Object.keys(ui).length}`,
);
void readFileSync;
