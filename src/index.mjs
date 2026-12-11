/**
 * vibe-themes — shared theme catalog, palettes, and color helpers.
 */

export { themeCatalog, themeGroups } from "../scripts/theme-catalog.mjs";
export {
  resolveThemeColors,
  hexNoHash,
  hexToEclipseRgb,
  xmlEscape,
} from "../scripts/palette-resolve.mjs";
export { tokenPalettes, buildTokenColorRules } from "../scripts/token-palettes.mjs";
export { uiPalettes as personaUiPalettes } from "../scripts/persona-ui-palettes.mjs";
export { uiPalettes as vibeUiPalettes } from "../scripts/vibe-ui-palettes.mjs";
export { uiPalettes as festivalUiPalettes } from "../scripts/festival-ui-palettes.mjs";
export { countryPalettes } from "../scripts/country-palettes.mjs";
export { personaTokenPalettes } from "../scripts/persona-token-palettes.mjs";
export { vibeTokenPalettes } from "../scripts/vibe-token-palettes.mjs";
export { festivalTokenPalettes } from "../scripts/festival-token-palettes.mjs";
export { countryTokenPalettes } from "../scripts/country-token-palettes.mjs";
export {
  webPalettes,
  WEB_STYLECLASSES,
} from "../scripts/web-palettes.mjs";
export {
  bizPalettes,
  BIZ_STYLECLASSES,
} from "../scripts/biz-palettes.mjs";
export {
  hexToRgb,
  rgbToHex,
  hslToHex,
  hexToHsl,
  formatHslString,
  hexToHslString,
  parseColor,
  relativeLuminance,
  contrastRatio,
  ensureContrast,
} from "../scripts/color-utils.mjs";

import { uiPalettes as personaUi } from "../scripts/persona-ui-palettes.mjs";
import { uiPalettes as vibeUi } from "../scripts/vibe-ui-palettes.mjs";
import { uiPalettes as festivalUi } from "../scripts/festival-ui-palettes.mjs";
import { countryPalettes } from "../scripts/country-palettes.mjs";

/** Aggregated UI palettes (persona + vibe + festival + country). */
export const uiPalettes = {
  ...personaUi,
  ...vibeUi,
  ...festivalUi,
  ...countryPalettes,
};

/** Web helpers also available via `import … from 'vibe-themes/web'`. */
export {
  getWebThemeGroups,
  listWebThemes,
  applyWebTheme,
  createThemeSwitcher,
  getThemeIconSvg,
  buildThemeIconData,
  iconDataToSvg,
  WEB_GUIDELINE,
  getWebGuidelineMarkdown,
  colorsToCssVars,
  resolveWebTheme,
  buildAllThemesCss,
  setWebThemeId,
} from "./web/index.mjs";