import { createThemeSwitcher, themes } from "vibe-themes/web/browser";
import guide from "./guide.js";
import { familyCopy, groupCopy } from "./guide-i18n.js";

let switcherApi = null;

/**
 * @param {"en"|"zh"|"ja"} locale
 */
export function localizedSwitcherGroups(locale) {
  return guide.groups.map((g) => {
    const gCopy = groupCopy(locale, g);
    return {
      id: g.id,
      label: gCopy.title,
      themes: g.families.flatMap((f) => {
        const copy = familyCopy(locale, f);
        return f.variants.map((v) => ({
          id: v.id,
          label: copy.label || f.family,
          type: v.type,
          group: g.id,
          family: f.family,
        }));
      }),
    };
  });
}

/**
 * @param {(themeId: string, meta: object) => void} [onChange]
 * @param {"en"|"zh"|"ja"} [locale]
 */
export function startThemeSwitcher(onChange, locale = "en") {
  if (switcherApi) {
    switcherApi.setLabels({ groups: localizedSwitcherGroups(locale) });
    return switcherApi;
  }
  switcherApi = createThemeSwitcher({
    corner: "bottom-right",
    storageKey: "vibe-themes-home",
    defaultThemeId: "innocent",
    groups: localizedSwitcherGroups(locale),
    onChange(themeId, meta) {
      onChange?.(themeId, meta);
    },
  });
  return switcherApi;
}

/**
 * @param {"en"|"zh"|"ja"} locale
 */
export function applySwitcherLocale(locale) {
  if (!switcherApi) return;
  switcherApi.setLabels({ groups: localizedSwitcherGroups(locale) });
}

export function themeLabel(themeId) {
  return themes[themeId]?.label || themeId;
}

export { themes };
