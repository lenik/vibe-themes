/**
 * Country families kept in vibe-themes.
 * Not aligned to zfr i18n tiers — only populous and/or vividly distinctive palettes.
 */
export const COUNTRY_KEEP = Object.freeze([
  /* populous */
  "China",
  "India",
  "USA",
  "Indonesia",
  "Brasil",
  "Japan",
  "Mexico",
  "Russia",
  "Philippines",
  "Viet",
  /* vivid / distinctive cultural color language */
  "Korea",
  "Arab",
  "Thai",
  "France",
  "German",
  "Italy",
  "UK",
  "Turkey",
  "Taiwan",
  "Canada",
  "Ukraine",
  "Greece",
]);

/** @param {string} family */
export function isKeptCountryFamily(family) {
  return COUNTRY_KEEP.includes(family);
}
