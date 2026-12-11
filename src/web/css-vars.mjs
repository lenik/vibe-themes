/**
 * Map resolved theme colors → CSS custom properties.
 */

/** @param {string} camel */
export function toKebab(camel) {
  return camel.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}

/**
 * @param {{
 *   ui: Record<string, string>,
 *   tokens?: Record<string, string>,
 *   web?: Record<string, string>,
 *   biz?: Record<string, string>,
 * }} colors
 * @returns {Record<string, string>}
 */
export function colorsToCssVars(colors) {
  /** @type {Record<string, string>} */
  const vars = {};
  for (const [key, value] of Object.entries(colors.ui || {})) {
    vars[`--vibe-${toKebab(key)}`] = value;
  }
  for (const [key, value] of Object.entries(colors.tokens || {})) {
    vars[`--vibe-token-${toKebab(key)}`] = value;
  }
  /* WorldMan web styleclasses (SOP 011) — kebab keys already. */
  for (const [key, value] of Object.entries(colors.web || {})) {
    vars[`--vibe-web-${key}`] = value;
  }
  /* Biz semantic colors (formerly erp). */
  for (const [key, value] of Object.entries(colors.biz || {})) {
    vars[`--vibe-biz-${key}`] = value;
  }
  return vars;
}

/**
 * @param {Record<string, string>} vars
 * @returns {string}
 */
export function cssVarsToDeclaration(vars) {
  return Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n");
}

/**
 * Apply CSS variables onto an element (and set data-vibe-theme / color-scheme).
 * @param {Element & { style: CSSStyleDeclaration }} el
 * @param {string} themeId
 * @param {Record<string, string>} vars
 * @param {"light"|"dark"} [scheme]
 */
export function applyCssVars(el, themeId, vars, scheme) {
  el.setAttribute("data-vibe-theme", themeId);
  if (scheme) {
    el.setAttribute("data-vibe-scheme", scheme);
    if ("style" in el) {
      el.style.colorScheme = scheme;
    }
  }
  for (const [k, v] of Object.entries(vars)) {
    el.style.setProperty(k, v);
  }
}
