#!/usr/bin/env node
/**
 * Sync per-theme Markdown under docs/themes/, then compile docs → JSON for home.
 *
 * Outputs:
 *   home/src/data/docs.json   — design + groups + theme pages (HTML)
 *   home/src/data/themes.json — theme-id keyed design records
 *
 * Run: node scripts/generate-docs.mjs
 */

import {
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
  existsSync,
  statSync,
  rmSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { themeCatalog } from "./theme-catalog.mjs";
import { FAMILY_PROSE, GROUP_INTROS } from "./theme-guide-prose.mjs";
import { DESIGN_LANGUAGE } from "./theme-design-language.mjs";
import { markdownToHtml, parseFrontmatter } from "./md-utils.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const docsRoot = join(root, "docs");
const themesDocDir = join(docsRoot, "themes");
const outDir = join(root, "home", "src", "data");

mkdirSync(themesDocDir, { recursive: true });
mkdirSync(outDir, { recursive: true });

function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Build / refresh one Markdown file per theme id.
 * Existing hand-edited files keep body if frontmatter themeId matches and
 * FORCE_SYNC is unset — first bootstrap always writes from FAMILY_PROSE.
 */
const forceSync = process.env.VIBE_DOCS_FORCE_SYNC === "1";
let themeWrites = 0;
let themeSkipped = 0;

/**
 * One literary essay for a theme-as-a-whole (e.g. Maiden (Light)).
 * Scheme craft is already a standalone whole — never "Light:" / "浅色：" labeled.
 */
function themeEssay(entry, prose, lang) {
  const craft = String(
    entry.type === "dark" ? lang.dark || prose.dark || "" : lang.light || prose.light || "",
  )
    .trim()
    .replace(/^(浅色：|深色：|Light:\s*|Dark:\s*)/i, "");
  const note = String(lang.note || prose.note || "").trim();
  if (craft) return note ? `${craft}\n\n${note}` : craft;
  const meaning = String(lang.meaning || prose.meaning || "").trim();
  return meaning || "_TBD — literary color understanding for this theme._";
}

function themeDisplayTitle(entry) {
  const scheme = entry.type === "dark" ? "Dark" : "Light";
  return `${entry.label} (${scheme})`;
}

for (const [i, entry] of themeCatalog.entries()) {
  const groupDir = join(themesDocDir, entry.group);
  mkdirSync(groupDir, { recursive: true });
  const path = join(groupDir, `${entry.id}.md`);
  const prose = FAMILY_PROSE[entry.family] || {};
  const lang = DESIGN_LANGUAGE[entry.family] || {};
  const displayTitle = themeDisplayTitle(entry);

  const exists = existsSync(path);
  if (exists && !forceSync) {
    // Keep hand edits; only bootstrap missing files by default.
    themeSkipped += 1;
    continue;
  }

  const lines = [
    "---",
    `id: theme-${entry.id}`,
    `title: ${displayTitle}`,
    `themeId: ${entry.id}`,
    `family: ${entry.family}`,
    `group: ${entry.group}`,
    `type: ${entry.type}`,
    "nav: Themes",
    "section: themes",
    `order: ${200 + i}`,
    "---",
    "",
    `# ${displayTitle}`,
    "",
    themeEssay(entry, prose, lang),
    "",
  ];
  writeFileSync(path, lines.join("\n"));
  themeWrites += 1;
}

/** Remove legacy per-family aggregate docs if present (themes are canonical now). */
const familiesDir = join(docsRoot, "families");
if (existsSync(familiesDir)) {
  rmSync(familiesDir, { recursive: true, force: true });
}

/** @param {string} dir */
function walkMd(dir) {
  /** @type {string[]} */
  const files = [];
  if (!existsSync(dir)) return files;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) files.push(...walkMd(p));
    else if (name.endsWith(".md")) files.push(p);
  }
  return files;
}

/** @param {string} body */
function extractSection(body, heading) {
  const re = new RegExp(
    `##\\s+${heading}\\s*\\n([\\s\\S]*?)(?=\\n##\\s+|$)`,
    "i",
  );
  const m = String(body).match(re);
  return m ? m[1].trim() : "";
}

const pages = [];
/** @type {Record<string, object>} */
const themesById = {};

for (const file of walkMd(docsRoot)) {
  const raw = readFileSync(file, "utf8");
  const { meta, body } = parseFrontmatter(raw);
  const rel = relative(docsRoot, file).replace(/\\/g, "/");
  const id = String(meta.id || rel.replace(/\.md$/, "").replace(/\//g, "-"));
  const title = String(meta.title || id);
  const section = String(meta.section || "design");
  const nav = String(meta.nav || section);
  const order = Number(meta.order) || 0;
  const html = markdownToHtml(body);

  /** @type {Record<string, unknown>} */
  const page = {
    id,
    title,
    nav,
    section,
    order,
    path: rel,
    html,
  };
  if (meta.group) page.group = meta.group;
  if (meta.family) page.family = meta.family;
  if (meta.type) page.type = meta.type;
  if (meta.themeId) {
    page.themeId = meta.themeId;
    const afterH1 = String(body)
      .replace(/^\uFEFF?/, "")
      .replace(/^\s*#[^\n]*\r?\n+/, "")
      .trim();
    let essay = afterH1;
    if (/^##\s/m.test(afterH1)) {
      // Legacy split docs → one essay
      essay = [
        extractSection(body, "Color understanding") ||
          extractSection(body, "Family meaning") ||
          extractSection(body, "Meaning"),
        extractSection(body, "Light atmosphere") ||
          extractSection(body, "Dark atmosphere") ||
          extractSection(body, "Design"),
        extractSection(body, "Note"),
      ]
        .filter(Boolean)
        .join("\n\n");
    }
    themesById[String(meta.themeId)] = {
      id: meta.themeId,
      label: title,
      family: meta.family || null,
      group: meta.group || null,
      type: meta.type || null,
      essay,
      docId: id,
      path: rel,
      html,
    };
  }
  pages.push(page);
}

pages.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

const navSections = [
  { id: "design", title: "Design" },
  { id: "groups", title: "Groups" },
  { id: "themes", title: "Themes" },
];

const docsPayload = {
  generatedAt: new Date().toISOString(),
  title: "Vibe Themes — Design docs",
  summary:
    "Design model, CSS contract, and per-theme literary color essays. Each theme id (e.g. Maiden Light) is a whole atmosphere — not a family checklist.",
  navSections,
  groupIntros: GROUP_INTROS,
  pages,
};

const themesPayload = {
  generatedAt: docsPayload.generatedAt,
  count: Object.keys(themesById).length,
  themes: themesById,
};

writeFileSync(join(outDir, "docs.json"), JSON.stringify(docsPayload, null, 2) + "\n");
writeFileSync(
  join(outDir, "docs.mjs"),
  `/** Auto-generated by scripts/generate-docs.mjs — do not edit. */\nexport default ${JSON.stringify(docsPayload, null, 2)};\n`,
);
writeFileSync(join(outDir, "themes.json"), JSON.stringify(themesPayload, null, 2) + "\n");
writeFileSync(
  join(outDir, "themes-docs.mjs"),
  `/** Auto-generated by scripts/generate-docs.mjs — do not edit. */\nexport default ${JSON.stringify(themesPayload, null, 2)};\n`,
);

console.log(
  `wrote docs.json (${pages.length} pages) + themes.json (${themesPayload.count} themes); synced ${themeWrites} theme md, kept ${themeSkipped} existing`,
);
