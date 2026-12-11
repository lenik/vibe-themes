import guide from "../data/guide-data.json";

export default guide;

export function findFamily(themeId) {
  for (const group of guide.groups) {
    for (const family of group.families) {
      if (family.variants.some((v) => v.id === themeId)) {
        return { group, family };
      }
    }
  }
  return null;
}
