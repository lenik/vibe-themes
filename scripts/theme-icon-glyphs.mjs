/**
 * Theme list icons — Lucide Static (ISC), one library for all groups.
 * Maps catalog `family` → lucide icon file stem under lucide-static/icons/.
 * Each family must use a unique Lucide name (no shared glyphs across families).
 */

/** @type {Record<string, string>} */
export const FAMILY_LUCIDE = {
  // Persona
  Innocent: "heart",
  Maiden: "flower-2",
  LGBTQ: "rainbow",
  Lesbian: "heart-handshake",
  Lady: "gem",
  Gal: "sparkles",
  Tomboy: "shirt",
  "Gym-Bro": "dumbbell",
  Femboy: "smile",
  "Moe-Girl": "cat",
  Tycoon: "briefcase",
  Rugged: "axe",
  Agent: "shield",
  Heir: "wine",
  Lolita: "candy",

  // Vibe
  "MS-DOS": "square-terminal",
  "Matrix-II": "binary",
  "Resident-Evil": "biohazard",
  "Windows-95": "monitor",
  OSX: "laptop",
  "X-Files": "shield-question",
  Yesterday: "clapperboard",
  Morandi: "blend",
  Aroma: "coffee",
  Liaozhai: "scroll",
  Thrones: "swords",
  Ballet: "person-standing",
  Perfume: "spray-can",
  Makeup: "paintbrush",
  Grape: "grape",
  Tomato: "cherry",
  Mangosteen: "circle-dot",
  Knit: "scissors",

  // Festival (months)
  January: "snowflake",
  February: "gift",
  March: "wind",
  April: "cloud-rain",
  May: "flower",
  June: "sun",
  July: "flame",
  August: "wheat",
  September: "book-open",
  October: "ghost",
  November: "leaf",
  December: "tree-pine",

  // Country
  Brasil: "globe",
  Canada: "mountain-snow",
  China: "landmark",
  German: "building-2",
  India: "sprout",
  Italy: "pizza",
  Japan: "fish",
  Russia: "building",
  Taiwan: "mountain",
  Thai: "droplets",
  UK: "castle",
  Ukraine: "flag",
  USA: "map-pin",
  Viet: "waves",
  France: "croissant",
  Mexico: "party-popper",
  Korea: "fan",
  Arab: "moon-star",
  Indonesia: "tree-palm",
  Turkey: "moon",
  Greece: "columns-3",
  Philippines: "sailboat",
};

/** Fallback Lucide icon when a family is missing from the map. */
export const DEFAULT_LUCIDE = "circle";
