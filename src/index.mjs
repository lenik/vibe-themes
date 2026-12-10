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
export { uiPalettes as minorUiPalettes } from "../scripts/minor-ui-palettes.mjs";
export { uiPalettes as vibeUiPalettes } from "../scripts/vibe-ui-palettes.mjs";
export { countryPalettes } from "../scripts/country-palettes.mjs";
export { minorTokenPalettes } from "../scripts/minor-token-palettes.mjs";
export { vibeTokenPalettes } from "../scripts/vibe-token-palettes.mjs";
export { countryTokenPalettes } from "../scripts/country-token-palettes.mjs";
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

import { uiPalettes as minorUi } from "../scripts/minor-ui-palettes.mjs";
import { uiPalettes as vibeUi } from "../scripts/vibe-ui-palettes.mjs";
import { countryPalettes } from "../scripts/country-palettes.mjs";

/** Aggregated UI palettes (minor + vibe + country). */
export const uiPalettes = {
  ...minorUi,
  ...vibeUi,
  ...countryPalettes,
};

/** Web helpers also available via `import … from 'vibe-themes/web'`. */
export {
  getWebThemeGroups,
  listWebThemes,
  applyWebTheme,
  createThemeSwitcher,
  WEB_GUIDELINE,
  getWebGuidelineMarkdown,
  colorsToCssVars,
  resolveWebTheme,
  buildAllThemesCss,
  setWebThemeId,
} from "./web/index.mjs";
