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
export {
  ICON_LIGHT_BG,
  ICON_DARK_BG,
  resolveIconTileBg,
} from "../../web/icon-plates.mjs";

/**
 * @typedef {"rounded"|"circle"|"none"} IconOutline
 */

/**
 * @param {string} family
 */
export function getFamilyLucideName(family) {
  return FAMILY_LUCIDE[family] || DEFAULT_LUCIDE;
}

/**
 * @param {IconOutline} [outline]
 * @param {string} bg
 */
function tileBackground(outline = "rounded", bg) {
  if (outline === "none") return "";
  if (outline === "circle") {
    return `<circle cx="12" cy="12" r="12" fill="${bg}"/>`;
  }
  // rounded = round-rect (default)
  return `<rect width="24" height="24" rx="6" fill="${bg}"/>`;
}

/**
 * @param {{
 *   bg: string,
 *   fg?: string,
 *   accent: string,
 *   mark?: string,
 *   glyph?: string,
 *   style?: string,
 *   size?: number,
 *   outline?: IconOutline,
 * }} data
 * @param {number} [size]
 */
export function iconDataToSvg(data, size = 24) {
  const s = data.size ?? size;
  const outline = data.outline || "rounded";
  const mark =
    data.mark ||
    (data.glyph ? `<path d="${data.glyph}" />` : `<circle cx="12" cy="12" r="4" />`);
  // Lucide is 24×24 stroke art; inset into the tile (full bleed when outline is none).
  const markGroup =
    outline === "none"
      ? `<g fill="none" stroke="${data.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${mark}</g>`
      : `<g transform="translate(4 4) scale(0.666)" fill="none" stroke="${data.accent}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">${mark}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${s}" height="${s}" role="img" aria-hidden="true">${tileBackground(outline, data.bg)}${markGroup}</svg>`;
}

/**
 * @param {string} themeId
 * @param {{ bg?: string, fg?: string, accent?: string, size?: number, outline?: IconOutline }} [opts]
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
      outline: opts.outline || "rounded",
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
