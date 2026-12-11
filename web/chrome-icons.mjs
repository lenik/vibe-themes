/**
 * Switcher chrome icons — Lucide stroke marks, monochrome via currentColor.
 * Kept as static SVG so the FAB/toolbar stay visible without theme icon data.
 */

/** @param {string} mark */
function lucideSvg(mark, size = 18) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${mark}</svg>`;
}

const MARK_PALETTE =
  `<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>`;

const MARK_SUN =
  `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`;

const MARK_MOON = `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`;

const MARK_LIST =
  `<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>`;

const MARK_GRID =
  `<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>`;

export const ICON_PALETTE = lucideSvg(MARK_PALETTE, 18);
export const ICON_SUN = lucideSvg(MARK_SUN, 16);
export const ICON_MOON = lucideSvg(MARK_MOON, 16);
export const ICON_LIST = lucideSvg(MARK_LIST, 16);
export const ICON_GRID = lucideSvg(MARK_GRID, 16);
export const ICON_DOT = lucideSvg(`<circle cx="12" cy="12" r="4"/>`, 16);
