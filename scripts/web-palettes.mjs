/**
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
