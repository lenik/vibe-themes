/**
 * One file per theme id under scripts/lookfeel-src/{themeId}.mjs
 * Pack/merge happens in scripts/generate-lookfeel.mjs.
 *
 * Lookfeel is a REFERENCE WEBSITE for that theme's atmosphere —
 * never a paste of the Docs color essay / theme id as article body.
 *
 * @typedef {{
 *   fonts: string,
 *   fontVars: string,
 *   css: string,
 *   body: () => string,
 *   div: () => string,
 * }} LookfeelDesign
 */

/** @param {unknown} value */
export function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
