/**
 * Load Lucide Static SVG inner markup for theme icons (build-time only).
 */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));

function lucideIconsDir() {
  try {
    const pkg = require.resolve("lucide-static/package.json");
    return join(dirname(pkg), "icons");
  } catch {
    return join(__dirname, "..", "node_modules", "lucide-static", "icons");
  }
}

/**
 * @param {string} name lucide icon stem (e.g. "heart")
 * @returns {string} inner SVG elements
 */
export function loadLucideMark(name) {
  const file = join(lucideIconsDir(), `${name}.svg`);
  if (!existsSync(file)) return "";
  const raw = readFileSync(file, "utf8");
  const inner = raw.replace(/^[\s\S]*?<svg[^>]*>/i, "").replace(/<\/svg>\s*$/i, "");
  return inner.trim();
}
