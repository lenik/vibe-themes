/**
 * Per-theme icons — Lucide marks + theme colors (generated into web/icons-data).
 */

import { themeCatalog } from "../../scripts/theme-catalog.mjs";
import { resolveThemeColors } from "../../scripts/palette-resolve.mjs";
import {
  FAMILY_LUCIDE,
  DEFAULT_LUCIDE,
} from "../../scripts/theme-icon-glyphs.mjs";
import { loadLucideMark } from "../../scripts/lucide-mark.mjs";

/**
 * @param {string} family
 */
export function getFamilyLucideName(family) {
  return FAMILY_LUCIDE[family] || DEFAULT_LUCIDE;
}

/** Soft plates when a theme icon’s scheme differs from the active UI scheme. */
export const ICON_LIGHT_BG = "#eee";
export const ICON_DARK_BG = "#111";

/**
 * Opposite-scheme tiles use fixed #eee / #111 (not windowBg, not mid-gray)
 * so light icons stay soft on dark chrome and dark icons stay soft on light chrome.
 * @param {"light"|"dark"|string|undefined} themeType
 * @param {"light"|"dark"|string|undefined} uiScheme
 * @param {string} themeBg
 */
export function resolveIconTileBg(themeType, uiScheme, themeBg) {
  const plate = themeType === "dark" ? ICON_DARK_BG : ICON_LIGHT_BG;
  if (themeType && uiScheme && themeType !== uiScheme) return plate;
  return themeBg || plate;
}

/**
 * @param {{ bg: string, fg: string, accent: string, mark?: string, glyph?: string, style?: string, size?: number }} data
 * @param {number} [size]
 */
export function iconDataToSvg(data, size = 24) {
  const s = data.size ?? size;
  const mark =
    data.mark ||
    (data.glyph ? `<path d="${data.glyph}" />` : `<circle cx="12" cy="12" r="4" />`);
  // Lucide is 24×24 stroke art; inset into the rounded tile.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${s}" height="${s}" role="img" aria-hidden="true"><rect width="24" height="24" rx="6" fill="${data.bg}"/><g transform="translate(4 4) scale(0.666)" fill="none" stroke="${data.accent}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">${mark}</g></svg>`;
}

/**
 * @param {string} themeId
 * @param {{ bg?: string, fg?: string, accent?: string, size?: number }} [opts]
 * @returns {string} SVG markup
 */
export function getThemeIconSvg(themeId, opts = {}) {
  const entry = themeCatalog.find((t) => t.id === themeId);
  const family = entry?.family || "";
  const lucide = getFamilyLucideName(family);
  const mark = loadLucideMark(lucide) || loadLucideMark(DEFAULT_LUCIDE);
  let bg = opts.bg;
  let fg = opts.fg;
  let accent = opts.accent;
  if ((!bg || !fg || !accent) && entry) {
    try {
      const { ui } = resolveThemeColors(entry);
      bg = bg || ui.windowBg;
      fg = fg || ui.windowFg;
      accent = accent || ui.actionFg;
    } catch {
      /* ignore */
    }
  }
  return iconDataToSvg(
    {
      bg: bg || "#f5f5f5",
      fg: fg || "#222",
      accent: accent || "#888",
      mark,
    },
    opts.size ?? 24,
  );
}

/**
 * Build a serializable icon map for browser bundles.
 * @returns {Record<string, { family: string, lucide: string, mark: string, bg: string, fg: string, accent: string }>}
 */
export function buildThemeIconData() {
  /** @type {Record<string, string>} */
  const markCache = {};
  /** @type {Record<string, { family: string, lucide: string, mark: string, bg: string, fg: string, accent: string }>} */
  const out = {};
  for (const entry of themeCatalog) {
    const lucide = getFamilyLucideName(entry.family);
    if (!markCache[lucide]) {
      markCache[lucide] = loadLucideMark(lucide) || loadLucideMark(DEFAULT_LUCIDE);
    }
    const { ui } = resolveThemeColors(entry);
    out[entry.id] = {
      family: entry.family,
      lucide,
      mark: markCache[lucide],
      bg: ui.windowBg,
      fg: ui.windowFg,
      accent: ui.actionFg,
    };
  }
  return out;
}
