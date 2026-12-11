/**
 * Aggregated biz semantic palettes (persona + vibe + festival + country).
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
