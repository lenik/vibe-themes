/**
 * vibe-themes / web — CSS variables, grouped catalog, corner switcher, guideline.
 */

export {
  toKebab,
  colorsToCssVars,
  cssVarsToDeclaration,
  applyCssVars,
} from "./css-vars.mjs";

export {
  getWebThemeGroups,
  listWebThemes,
  GROUP_LABELS,
} from "./catalog.mjs";

export {
  resolveWebTheme,
  applyWebTheme,
  getThemeCssBlock,
  buildAllThemesCss,
  setWebThemeId,
} from "./apply.mjs";

export { createThemeSwitcher } from "./switcher.mjs";

export {
  getFamilyLucideName,
  getThemeIconSvg,
  buildThemeIconData,
  iconDataToSvg,
  resolveIconTileBg,
  ICON_LIGHT_BG,
  ICON_DARK_BG,
} from "./icons.mjs";

export {
  WEB_GUIDELINE,
  getWebGuidelineMarkdown,
} from "./guideline.mjs";