/**
 * Web theme catalog: Persona → Vibe → Festival → Country; lights then darks within each group.
 */

import { themeCatalog, themeGroups } from "../../scripts/theme-catalog.mjs";

/** @typedef {{ id: string, label: string, type: "light"|"dark", group: string, family: string }} WebThemeEntry */

const GROUP_LABELS = {
  persona: "Persona",
  vibe: "Vibe",
  festival: "Festival",
  country: "Country",
};

/**
 * @param {typeof themeCatalog} [catalog]
 * @returns {Array<{ id: string, label: string, themes: WebThemeEntry[] }>}
 */
export function getWebThemeGroups(catalog = themeCatalog) {
  return themeGroups.map((groupId) => {
    const inGroup = catalog.filter((t) => t.group === groupId);
    const lights = inGroup.filter((t) => t.type === "light");
    const darks = inGroup.filter((t) => t.type === "dark");
    const themes = [...lights, ...darks].map((t) => ({
      id: t.id,
      label: t.label,
      type: /** @type {"light"|"dark"} */ (t.type),
      group: t.group,
      family: t.family,
    }));
    return {
      id: groupId,
      label: GROUP_LABELS[groupId] || groupId,
      themes,
    };
  });
}

/** Flat list in switcher order. */
export function listWebThemes(catalog = themeCatalog) {
  return getWebThemeGroups(catalog).flatMap((g) => g.themes);
}

export { GROUP_LABELS };
