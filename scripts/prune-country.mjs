#!/usr/bin/env node
/**
 * Drop country themes not in COUNTRY_KEEP from catalog + palette modules.
 * Run: node scripts/prune-country.mjs && pnpm run generate && pnpm run generate:apps
 */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { themeCatalog, themeGroups } from "./theme-catalog.mjs";
import { countryPalettes } from "./country-palettes.mjs";
import { countryTokenPalettes } from "./country-token-palettes.mjs";
import { webPalettes as countryWeb } from "./country-web-palettes.mjs";
import { bizPalettes as countryBiz } from "./country-biz-palettes.mjs";
import { COUNTRY_KEEP, isKeptCountryFamily } from "./country-keep.mjs";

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

const kept = themeCatalog.filter(
  (t) => t.group !== "country" || isKeptCountryFamily(t.family),
);
const dropped = themeCatalog.filter(
  (t) => t.group === "country" && !isKeptCountryFamily(t.family),
);
const keptCountry = kept.filter((t) => t.group === "country");
const keepKeys = new Set(keptCountry.map((t) => t.paletteKey));
const keepTokenFiles = new Set(
  keptCountry.map((t) => t.file.replace(/^country\//, "")),
);

/** @param {Record<string, Record<string, string>>} map @param {Set<string>} keys */
function pick(map, keys) {
  /** @type {Record<string, Record<string, string>>} */
  const out = {};
  for (const [k, v] of Object.entries(map)) {
    if (keys.has(k)) out[k] = v;
  }
  return out;
}

const ui = pick(countryPalettes, keepKeys);
const web = pick(countryWeb, keepKeys);
const biz = pick(countryBiz, keepKeys);
const tokens = pick(countryTokenPalettes, keepTokenFiles);

writeFileSync(
  join(scripts, "country-palettes.mjs"),
  serializePalettes(
    "Country UI palettes — HSL strings.",
    ui,
    "countryPalettes",
    `Kept families: ${COUNTRY_KEEP.join(", ")}.`,
  ) +
    `\n/** @type {[string, string, boolean, string][]} */\nexport const countryThemeDefs = [\n` +
    keptCountry
      .map(
        (r) =>
          `  [${JSON.stringify(r.label)}, ${JSON.stringify(r.paletteKey)}, ${
            r.type === "dark"
          }, ${JSON.stringify(r.file)}],`,
      )
      .join("\n") +
    `\n];\n`,
);

writeFileSync(
  join(scripts, "country-web-palettes.mjs"),
  serializePalettes(
    "Country WorldMan web styleclasses — HSL strings.",
    web,
    "webPalettes",
  ),
);
writeFileSync(
  join(scripts, "country-biz-palettes.mjs"),
  serializePalettes(
    "Country biz semantic colors — HSL strings.",
    biz,
    "bizPalettes",
  ),
);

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
  join(scripts, "country-token-palettes.mjs"),
  `/**
 * Country syntax token palettes (light + dark).
 * Pruned to COUNTRY_KEEP.
 */

${TOKEN_TYPEDEF}
/** @type {Record<string, TokenPalette>} */
export const countryTokenPalettes = {\n${tokenBody}\n};\n`,
);

writeFileSync(
  join(scripts, "theme-catalog.mjs"),
  `/**
 * Theme registry.
 * Ordered by group: persona → vibe → festival → country.
 */
export const themeCatalog = ${JSON.stringify(kept, null, 2)};

/** @type {readonly string[]} */
export const themeGroups = ${JSON.stringify(themeGroups)};
`,
);

const droppedFamilies = [
  ...new Set(dropped.map((t) => t.family)),
].sort();
console.log(
  `kept ${kept.length} themes (country families ${COUNTRY_KEEP.length}=${keptCountry.length} variants)`,
);
console.log(`dropped country families (${droppedFamilies.length}): ${droppedFamilies.join(", ")}`);
