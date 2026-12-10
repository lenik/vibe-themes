/**
 * Apply a vibe theme to a DOM root (or return CSS text for SSR).
 */

import { themeCatalog } from "../../scripts/theme-catalog.mjs";
import { resolveThemeColors } from "../../scripts/palette-resolve.mjs";
import {
  colorsToCssVars,
  cssVarsToDeclaration,
  applyCssVars,
} from "./css-vars.mjs";

/**
 * @param {string} themeId
 */
function catalogEntry(themeId) {
  const entry = themeCatalog.find((t) => t.id === themeId);
  if (!entry) throw new Error(`Unknown theme id: ${themeId}`);
  return entry;
}

/**
 * @param {string} themeId
 * @returns {{ entry: object, vars: Record<string, string>, scheme: "light"|"dark" }}
 */
export function resolveWebTheme(themeId) {
  const entry = catalogEntry(themeId);
  const colors = resolveThemeColors(entry);
  const vars = colorsToCssVars(colors);
  const scheme = entry.type === "dark" ? "dark" : "light";
  return { entry, vars, scheme, colors };
}

/**
 * @param {Element} el
 * @param {string} themeId
 */
export function applyWebTheme(el, themeId) {
  const { vars, scheme } = resolveWebTheme(themeId);
  applyCssVars(/** @type {any} */ (el), themeId, vars, scheme);
  return { themeId, scheme, vars };
}

/**
 * CSS block for one theme: `[data-vibe-theme="id"] { ... }`
 * @param {string} themeId
 */
export function getThemeCssBlock(themeId) {
  const { vars, scheme, entry } = resolveWebTheme(themeId);
  return `[data-vibe-theme="${entry.id}"] {\n  color-scheme: ${scheme};\n${cssVarsToDeclaration(vars)}\n}`;
}

/**
 * Full stylesheet covering every catalog theme.
 */
export function buildAllThemesCss(catalog = themeCatalog) {
  return catalog.map((t) => getThemeCssBlock(t.id)).join("\n\n");
}

/**
 * Prefer applying via stylesheet + data attribute (no inline styles).
 * @param {Element} el
 * @param {string} themeId
 */
export function setWebThemeId(el, themeId) {
  const entry = catalogEntry(themeId);
  const scheme = entry.type === "dark" ? "dark" : "light";
  el.setAttribute("data-vibe-theme", themeId);
  el.setAttribute("data-vibe-scheme", scheme);
  if (el instanceof HTMLElement) {
    el.style.colorScheme = scheme;
  }
  return { themeId, scheme };
}
