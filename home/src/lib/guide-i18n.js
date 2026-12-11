/**
 * Resolve localized catalog / guide copy from guide-data i18n overlays.
 * @param {"en"|"zh"|"ja"} locale
 * @param {{ title?: string, blurb?: string, i18n?: Record<string, { title?: string, blurb?: string }> }} group
 */
export function groupCopy(locale, group) {
  if (locale === "en" || !group?.i18n?.[locale]) {
    return { title: group.title, blurb: group.blurb };
  }
  const loc = group.i18n[locale];
  return {
    title: loc.title || group.title,
    blurb: loc.blurb || group.blurb,
  };
}

function stripSchemePrefix(text) {
  if (text == null) return text;
  return String(text)
    .trim()
    .replace(/^(浅色：|深色：|Light:\s*|Dark:\s*)/i, "");
}

/**
 * @param {"en"|"zh"|"ja"} locale
 * @param {object} family
 */
export function familyCopy(locale, family) {
  const base = {
    label: family.label || family.family,
    meaning: family.meaning,
    light: stripSchemePrefix(family.light),
    dark: stripSchemePrefix(family.dark),
  };
  if (locale === "en" || !family?.i18n?.[locale]) return base;
  const loc = family.i18n[locale];
  return {
    ...base,
    label: loc.label || base.label,
    meaning: loc.meaning || base.meaning,
    light: stripSchemePrefix(loc.light ?? base.light),
    dark: stripSchemePrefix(loc.dark ?? base.dark),
  };
}
