/**
 * Soft icon tile plates for opposite-scheme switcher icons.
 * Browser-safe (no Node deps) — shared by web/create-theme-switcher and src/web/icons.
 */

export const ICON_LIGHT_BG = "#bbb";
export const ICON_DARK_BG = "#444";

/**
 * Opposite-scheme tiles use fixed light/dark plates (not windowBg)
 * so icons stay soft against the current chrome.
 * @param {"light"|"dark"|string|undefined} themeType
 * @param {"light"|"dark"|string|undefined} uiScheme
 * @param {string} [themeBg]
 */
export function resolveIconTileBg(themeType, uiScheme, themeBg) {
  const plate = themeType === "dark" ? ICON_DARK_BG : ICON_LIGHT_BG;
  if (themeType && uiScheme && themeType !== uiScheme) return plate;
  return themeBg || plate;
}
