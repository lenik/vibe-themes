#!/usr/bin/env node
/**
 * Generate LaTeX (TeX Live), MS Office, and OpenDocument templates from palettes.
 *
 * Output (gitignored):
 *   app/latex/tex/latex/vibe-themes/   — .sty / .def / beamer color themes
 *   app/office/word/*.dotx
 *   app/office/powerpoint/*.potx
 *   app/opendocument/writer/*.ott
 *   app/opendocument/impress/*.otp
 *
 * Run: node scripts/generate-templates.mjs
 */
import {
  writeFileSync,
  mkdirSync,
  rmSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  cpSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { themeCatalog } from "./theme-catalog.mjs";
import { resolveThemeColors, hexNoHash } from "./palette-resolve.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const appsDir = join(root, "app");
const PKG_VERSION = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))
  .version;

function resetDir(dir) {
  if (existsSync(dir)) rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
}

function write(path, contents) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, contents);
}

/** @param {string} hex */
function hex(hexColor) {
  return hexColor.startsWith("#") ? hexColor : `#${hexColor}`;
}

/**
 * Map vibe palette → Office/ODF 12-slot theme + extras.
 * @param {{ ui: Record<string,string>, tokens: Record<string,string> }} colors
 */
function themeSlots({ ui, tokens }) {
  return {
    dk1: hex(ui.windowFg),
    lt1: hex(ui.windowBg),
    dk2: hex(ui.mutedFg),
    lt2: hex(ui.panelBg),
    accent1: hex(ui.actionFg),
    accent2: hex(tokens.keyword),
    accent3: hex(tokens.string),
    accent4: hex(tokens.type),
    accent5: hex(tokens.functionDef),
    accent6: hex(tokens.constant),
    hlink: hex(tokens.keyword),
    folHlink: hex(tokens.control),
    surface: hex(ui.surfaceBg),
    selected: hex(ui.selectedBg),
    border: hex(ui.border),
    comment: hex(tokens.comment),
  };
}

/**
 * Build a zip from path→content. For ODF, pass mimetypeFirst=true.
 * @param {string} outPath
 * @param {Record<string, string>} files
 * @param {{ mimetypeFirst?: boolean }} [opts]
 */
function writeZip(outPath, files, opts = {}) {
  const staging = mkdtempSync(join(tmpdir(), "vibe-tpl-"));
  try {
    for (const [rel, body] of Object.entries(files)) {
      const p = join(staging, rel);
      mkdirSync(dirname(p), { recursive: true });
      writeFileSync(p, body);
    }
    if (existsSync(outPath)) rmSync(outPath);
    mkdirSync(dirname(outPath), { recursive: true });
    if (opts.mimetypeFirst && files.mimetype) {
      const r0 = spawnSync("zip", ["-X", "-0", outPath, "mimetype"], {
        cwd: staging,
        stdio: "ignore",
      });
      if (r0.status !== 0) throw new Error(`zip mimetype failed for ${outPath}`);
      const r1 = spawnSync(
        "zip",
        ["-X", "-r", outPath, ".", "-x", "mimetype"],
        { cwd: staging, stdio: "ignore" },
      );
      if (r1.status !== 0) throw new Error(`zip failed for ${outPath}`);
    } else {
      const r = spawnSync("zip", ["-X", "-qr", outPath, "."], {
        cwd: staging,
        stdio: "ignore",
      });
      if (r.status !== 0) throw new Error(`zip failed for ${outPath}`);
    }
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}

// ─── LaTeX ─────────────────────────────────────────────────────────────────

/**
 * @param {import('./theme-catalog.mjs').themeCatalog[0]} entry
 * @param {ReturnType<typeof themeSlots>} s
 */
function latexDef(entry, s) {
  const id = entry.id.replace(/[^a-z0-9-]/gi, "");
  return `% Vibe Themes — ${entry.label} (${entry.id}) — generated, do not edit
\\ProvidesFile{vibe-${id}.def}[${new Date().toISOString().slice(0, 10)} v${PKG_VERSION}]
\\definecolor{vibeWindowBg}{HTML}{${hexNoHash(s.lt1)}}
\\definecolor{vibeWindowFg}{HTML}{${hexNoHash(s.dk1)}}
\\definecolor{vibePanelBg}{HTML}{${hexNoHash(s.lt2)}}
\\definecolor{vibeMutedFg}{HTML}{${hexNoHash(s.dk2)}}
\\definecolor{vibeAction}{HTML}{${hexNoHash(s.accent1)}}
\\definecolor{vibeAccent}{HTML}{${hexNoHash(s.accent2)}}
\\definecolor{vibeString}{HTML}{${hexNoHash(s.accent3)}}
\\definecolor{vibeType}{HTML}{${hexNoHash(s.accent4)}}
\\definecolor{vibeFunction}{HTML}{${hexNoHash(s.accent5)}}
\\definecolor{vibeConstant}{HTML}{${hexNoHash(s.accent6)}}
\\definecolor{vibeSurface}{HTML}{${hexNoHash(s.surface)}}
\\definecolor{vibeSelected}{HTML}{${hexNoHash(s.selected)}}
\\definecolor{vibeBorder}{HTML}{${hexNoHash(s.border)}}
\\definecolor{vibeComment}{HTML}{${hexNoHash(s.comment)}}
\\definecolor{vibeLink}{HTML}{${hexNoHash(s.hlink)}}
`;
}

/**
 * @param {import('./theme-catalog.mjs').themeCatalog[0]} entry
 */
function beamerColorTheme(entry) {
  const id = entry.id.replace(/[^a-z0-9-]/gi, "");
  return `% Beamer color theme — Vibe ${entry.label}
\\ProvidesPackage{beamercolorthemevibe-${id}}[v${PKG_VERSION}]
\\RequirePackage{vibe-themes}
\\vibetheme{${id}}
\\setbeamercolor{normal text}{fg=vibeWindowFg,bg=vibeSurface}
\\setbeamercolor{structure}{fg=vibeAction}
\\setbeamercolor{palette primary}{fg=vibeWindowFg,bg=vibePanelBg}
\\setbeamercolor{palette secondary}{fg=vibeWindowFg,bg=vibeSelected}
\\setbeamercolor{palette tertiary}{fg=vibeSurface,bg=vibeAction}
\\setbeamercolor{titlelike}{parent=structure}
\\setbeamercolor{block title}{fg=vibeSurface,bg=vibeAction}
\\setbeamercolor{block body}{fg=vibeWindowFg,bg=vibePanelBg}
\\setbeamercolor{item}{fg=vibeAction}
`;
}

function writeLatex(catalog) {
  const base = join(appsDir, "latex", "tex", "latex", "vibe-themes");
  resetDir(join(appsDir, "latex"));
  mkdirSync(base, { recursive: true });

  const ids = catalog.map((e) => e.id.replace(/[^a-z0-9-]/gi, ""));

  write(
    join(base, "vibe-themes.sty"),
    `% vibe-themes — shared color themes for TeX Live / Debian
% Usage:
%   \\usepackage{vibe-themes}
%   \\vibetheme{innocent}          % catalog id
%   \\vibetheme{dark-innocent}
% Beamer:
%   \\usecolortheme{vibe-innocent} % loads beamercolorthemevibe-innocent.sty
\\NeedsTeXFormat{LaTeX2e}
\\ProvidesPackage{vibe-themes}[${new Date().toISOString().slice(0, 10)} v${PKG_VERSION} Vibe Themes colors]
\\RequirePackage{xcolor}
\\newcommand{\\vibetheme}[1]{%
  \\InputIfFileExists{vibe-#1.def}{}{%
    \\PackageError{vibe-themes}{Unknown theme '#1'}{Use a catalog id such as innocent or dark-maiden.}%
  }%
}
% Default to Innocent (Light) so documents compile out of the box.
\\vibetheme{innocent}
\\endinput
`,
  );

  write(
    join(appsDir, "latex", "README.md"),
    `# Vibe Themes — LaTeX (TeX Live)

Color definitions for pdfLaTeX / XeLaTeX / LuaLaTeX, installable into the TeX
Live tree used on Debian (\`/usr/share/texmf\`).

## Install

\`\`\`bash
sudo dpkg -i dist/vibe-themes-latex_*.deb
sudo mktexlsr   # usually run by package postinst
\`\`\`

## Usage

\`\`\`latex
\\documentclass{article}
\\usepackage{vibe-themes}
\\vibetheme{dark-innocent}

\\begin{document}
{\\color{vibeAction} Accent} and {\\color{vibeComment} muted notes}.
\\end{document}
\`\`\`

Beamer:

\`\`\`latex
\\documentclass{beamer}
\\usecolortheme{vibe-dark-innocent}
\`\`\`

Available ids: ${ids.slice(0, 8).join(", ")}, … (${ids.length} total).
`,
  );

  for (const entry of catalog) {
    const colors = resolveThemeColors(entry);
    const s = themeSlots(colors);
    const id = entry.id.replace(/[^a-z0-9-]/gi, "");
    write(join(base, `vibe-${id}.def`), latexDef(entry, s));
    write(join(base, `beamercolorthemevibe-${id}.sty`), beamerColorTheme(entry));
  }
}

// ─── Office theme XML (ECMA-376 subset) ────────────────────────────────────

/** @param {ReturnType<typeof themeSlots>} s @param {string} name */
function officeThemeXml(s, name) {
  const c = (hexColor) => {
    const h = hexNoHash(hexColor).toUpperCase();
    return `<a:srgbClr val="${h}"/>`;
  };
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="${name}">
  <a:themeElements>
    <a:clrScheme name="${name}">
      <a:dk1>${c(s.dk1)}</a:dk1>
      <a:lt1>${c(s.lt1)}</a:lt1>
      <a:dk2>${c(s.dk2)}</a:dk2>
      <a:lt2>${c(s.lt2)}</a:lt2>
      <a:accent1>${c(s.accent1)}</a:accent1>
      <a:accent2>${c(s.accent2)}</a:accent2>
      <a:accent3>${c(s.accent3)}</a:accent3>
      <a:accent4>${c(s.accent4)}</a:accent4>
      <a:accent5>${c(s.accent5)}</a:accent5>
      <a:accent6>${c(s.accent6)}</a:accent6>
      <a:hlink>${c(s.hlink)}</a:hlink>
      <a:folHlink>${c(s.folHlink)}</a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="Vibe">
      <a:majorFont>
        <a:latin typeface="Calibri Light"/>
        <a:ea typeface=""/>
        <a:cs typeface=""/>
      </a:majorFont>
      <a:minorFont>
        <a:latin typeface="Calibri"/>
        <a:ea typeface=""/>
        <a:cs typeface=""/>
      </a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="Vibe">
      <a:fillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:fillStyleLst>
      <a:lnStyleLst>
        <a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
        <a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
        <a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
      </a:lnStyleLst>
      <a:effectStyleLst>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
      </a:effectStyleLst>
      <a:bgFillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>
`;
}

/** @param {string} name @param {ReturnType<typeof themeSlots>} s */
function wordDocumentXml(name, s) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
  xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
  <w:body>
    <w:p>
      <w:pPr><w:pStyle w:val="Title"/></w:pPr>
      <w:r><w:t>Vibe Themes — ${name}</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:pStyle w:val="Heading1"/></w:pPr>
      <w:r><w:t>Heading 1</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
      <w:r><w:t>Heading 2</w:t></w:r>
    </w:p>
    <w:p>
      <w:r><w:t>Body text uses the theme font colors. Accent sample: </w:t></w:r>
      <w:r><w:rPr><w:color w:themeColor="accent1"/></w:rPr><w:t>accent1</w:t></w:r>
      <w:r><w:t>, </w:t></w:r>
      <w:r><w:rPr><w:color w:themeColor="accent2"/></w:rPr><w:t>accent2</w:t></w:r>
      <w:r><w:t>.</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:pStyle w:val="VibeQuote"/></w:pPr>
      <w:r><w:t>Quote style — for callouts and pull quotes.</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:pStyle w:val="VibeCode"/></w:pPr>
      <w:r><w:t>Code style — monospace on panel background.</w:t></w:r>
    </w:p>
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/>
    </w:sectPr>
  </w:body>
</w:document>
`;
}

/** @param {ReturnType<typeof themeSlots>} s */
function wordStylesXml(s) {
  const accent = hexNoHash(s.accent1).toUpperCase();
  const muted = hexNoHash(s.dk2).toUpperCase();
  const panel = hexNoHash(s.lt2).toUpperCase();
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:qFormat/>
    <w:rPr><w:color w:themeColor="dk1"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Title">
    <w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:qFormat/>
    <w:rPr><w:b/><w:sz w:val="56"/><w:color w:themeColor="accent1"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:qFormat/>
    <w:rPr><w:b/><w:sz w:val="36"/><w:color w:themeColor="accent1"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading2">
    <w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:qFormat/>
    <w:rPr><w:b/><w:sz w:val="28"/><w:color w:themeColor="accent2"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:customStyle="1" w:styleId="VibeQuote">
    <w:name w:val="Vibe Quote"/><w:basedOn w:val="Normal"/><w:qFormat/>
    <w:pPr><w:ind w:left="720"/><w:pBdr>
      <w:left w:val="single" w:sz="24" w:space="8" w:color="${accent}"/>
    </w:pBdr></w:pPr>
    <w:rPr><w:i/><w:color w:val="${muted}"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:customStyle="1" w:styleId="VibeCode">
    <w:name w:val="Vibe Code"/><w:basedOn w:val="Normal"/><w:qFormat/>
    <w:pPr><w:shd w:val="clear" w:fill="${panel}"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/><w:sz w:val="20"/></w:rPr>
  </w:style>
  <w:style w:type="character" w:customStyle="1" w:styleId="VibeAccent">
    <w:name w:val="Vibe Accent"/><w:qFormat/>
    <w:rPr><w:color w:themeColor="accent1"/><w:b/></w:rPr>
  </w:style>
</w:styles>
`;
}

function writeWordTemplate(outPath, entry, s) {
  const name = `Vibe ${entry.label}`;
  writeZip(outPath, {
    "[Content_Types].xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/word/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
</Types>`,
    "_rels/.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`,
    "word/_rels/document.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>
</Relationships>`,
    "word/document.xml": wordDocumentXml(name, s),
    "word/styles.xml": wordStylesXml(s),
    "word/theme/theme1.xml": officeThemeXml(s, name),
  });
}

/** @param {string} name @param {ReturnType<typeof themeSlots>} s */
function pptSlideXml(name, s) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg><p:bgPr><a:solidFill><a:srgbClr val="${hexNoHash(s.surface).toUpperCase()}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr/>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="2" name="Title"/><p:cNvSpPr txBox="1"/><p:nvPr><p:ph type="ctrTitle"/></p:nvPr></p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="685800" y="1123950"/><a:ext cx="7772400" cy="1325565"/></a:xfrm>
        </p:spPr>
        <p:txBody>
          <a:bodyPr/><a:lstStyle/>
          <a:p><a:r><a:rPr lang="en-US" sz="4000" b="1" dirty="0">
            <a:solidFill><a:srgbClr val="${hexNoHash(s.accent1).toUpperCase()}"/></a:solidFill>
          </a:rPr><a:t>${name}</a:t></a:r></a:p>
        </p:txBody>
      </p:sp>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="3" name="Subtitle"/><p:cNvSpPr txBox="1"/><p:nvPr><p:ph type="subTitle" idx="1"/></p:nvPr></p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="685800" y="2901935"/><a:ext cx="7772400" cy="1325565"/></a:xfrm>
        </p:spPr>
        <p:txBody>
          <a:bodyPr/><a:lstStyle/>
          <a:p><a:r><a:rPr lang="en-US" sz="2000" dirty="0">
            <a:solidFill><a:srgbClr val="${hexNoHash(s.dk1).toUpperCase()}"/></a:solidFill>
          </a:rPr><a:t>Title slide · accent and body colors from the Vibe palette</a:t></a:r></a:p>
        </p:txBody>
      </p:sp>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>
`;
}

function writePptTemplate(outPath, entry, s) {
  const name = `Vibe ${entry.label}`;
  writeZip(outPath, {
    "[Content_Types].xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slides/slide1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
</Types>`,
    "_rels/.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`,
    "ppt/_rels/presentation.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>
</Relationships>`,
    "ppt/presentation.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>
  <p:sldIdLst><p:sldId id="256" r:id="rId2"/></p:sldIdLst>
  <p:sldSz cx="9144000" cy="6858000"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`,
    "ppt/slides/_rels/slide1.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
</Relationships>`,
    "ppt/slides/slide1.xml": pptSlideXml(name, s),
    "ppt/slideLayouts/_rels/slideLayout1.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`,
    "ppt/slideLayouts/slideLayout1.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="title" preserve="1">
  <p:cSld name="Title Slide"><p:spTree>
    <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>
  </p:spTree></p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sldLayout>`,
    "ppt/slideMasters/_rels/slideMaster1.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`,
    "ppt/slideMasters/slideMaster1.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg>
    <p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/></p:spTree>
  </p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2"
    accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>
</p:sldMaster>`,
    "ppt/theme/theme1.xml": officeThemeXml(s, name),
  });
}

function writeOffice(catalog) {
  const wordDir = join(appsDir, "office", "word");
  const pptDir = join(appsDir, "office", "powerpoint");
  resetDir(join(appsDir, "office"));
  mkdirSync(wordDir, { recursive: true });
  mkdirSync(pptDir, { recursive: true });

  write(
    join(appsDir, "office", "README.md"),
    `# Vibe Themes — Microsoft Office templates

Word (\`.dotx\`) and PowerPoint (\`.potx\`) templates with a full Office color
theme plus common styles (**Title**, **Heading 1/2**, **Vibe Quote**, **Vibe Code**,
**Vibe Accent**).

## Install

\`\`\`bash
sudo dpkg -i dist/vibe-themes-office_*.deb
\`\`\`

Files land under \`/usr/share/vibe-themes/office/{word,powerpoint}/\`.

Open a \`.dotx\` / \`.potx\` in Word / PowerPoint (or LibreOffice) and save as a
document, or copy into your user Templates folder.
`,
  );

  for (const entry of catalog) {
    const s = themeSlots(resolveThemeColors(entry));
    writeWordTemplate(join(wordDir, `${entry.id}.dotx`), entry, s);
    writePptTemplate(join(pptDir, `${entry.id}.potx`), entry, s);
  }
}

// ─── OpenDocument ──────────────────────────────────────────────────────────

/** @param {string} name @param {ReturnType<typeof themeSlots>} s */
function odtContent(name, s) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<office:document-content
  xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
  xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0"
  xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0"
  xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0"
  xmlns:svg="urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0"
  office:version="1.3">
  <office:automatic-styles/>
  <office:body>
    <office:text>
      <text:h text:style-name="Heading_20_1" text:outline-level="1">${name}</text:h>
      <text:h text:style-name="Heading_20_2" text:outline-level="2">Heading 2</text:h>
      <text:p text:style-name="Text_20_body">Body text with theme colors. Use styles Vibe Quote, Vibe Code, and Vibe Accent.</text:p>
      <text:p text:style-name="Vibe_20_Quote">Quote style — for callouts.</text:p>
      <text:p text:style-name="Vibe_20_Code">Code style — monospace on panel.</text:p>
      <text:p text:style-name="Text_20_body"><text:span text:style-name="Vibe_20_Accent">Accent character style</text:span></text:p>
    </office:text>
  </office:body>
</office:document-content>
`;
}

/** @param {ReturnType<typeof themeSlots>} s */
function odtStyles(s) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<office:document-styles
  xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
  xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0"
  xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0"
  xmlns:svg="urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0"
  office:version="1.3">
  <office:styles>
    <style:default-style style:family="paragraph">
      <style:paragraph-properties fo:background-color="${s.surface}"/>
      <style:text-properties fo:color="${s.dk1}" style:font-name="Liberation Sans" fo:font-size="11pt"/>
    </style:default-style>
    <style:style style:name="Text_20_body" style:display-name="Text body" style:family="paragraph">
      <style:text-properties fo:color="${s.dk1}"/>
    </style:style>
    <style:style style:name="Heading_20_1" style:display-name="Heading 1" style:family="paragraph">
      <style:text-properties fo:color="${s.accent1}" fo:font-size="18pt" fo:font-weight="bold"/>
    </style:style>
    <style:style style:name="Heading_20_2" style:display-name="Heading 2" style:family="paragraph">
      <style:text-properties fo:color="${s.accent2}" fo:font-size="14pt" fo:font-weight="bold"/>
    </style:style>
    <style:style style:name="Vibe_20_Quote" style:display-name="Vibe Quote" style:family="paragraph">
      <style:paragraph-properties fo:margin-left="1cm" fo:border-left="2.5pt solid ${s.accent1}" fo:padding-left="0.4cm"/>
      <style:text-properties fo:color="${s.dk2}" fo:font-style="italic"/>
    </style:style>
    <style:style style:name="Vibe_20_Code" style:display-name="Vibe Code" style:family="paragraph">
      <style:paragraph-properties fo:background-color="${s.lt2}" fo:padding="0.2cm"/>
      <style:text-properties style:font-name="Liberation Mono" fo:font-size="10pt" fo:color="${s.dk1}"/>
    </style:style>
    <style:style style:name="Vibe_20_Accent" style:display-name="Vibe Accent" style:family="text">
      <style:text-properties fo:color="${s.accent1}" fo:font-weight="bold"/>
    </style:style>
  </office:styles>
  <office:master-styles>
    <style:master-page style:name="Standard" style:page-layout-name="Mpm1">
      <style:header/><style:footer/>
    </style:master-page>
  </office:master-styles>
</office:document-styles>
`;
}

function writeWriterTemplate(outPath, entry, s) {
  const name = `Vibe ${entry.label}`;
  writeZip(
    outPath,
    {
      mimetype:
        "application/vnd.oasis.opendocument.text-template",
      "META-INF/manifest.xml": `<?xml version="1.0" encoding="UTF-8"?>
<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.3">
  <manifest:file-entry manifest:full-path="/" manifest:media-type="application/vnd.oasis.opendocument.text-template"/>
  <manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/>
  <manifest:file-entry manifest:full-path="styles.xml" manifest:media-type="text/xml"/>
  <manifest:file-entry manifest:full-path="meta.xml" manifest:media-type="text/xml"/>
</manifest:manifest>`,
      "meta.xml": `<?xml version="1.0" encoding="UTF-8"?>
<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
  xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" office:version="1.3">
  <office:meta>
    <meta:generator>vibe-themes ${PKG_VERSION}</meta:generator>
    <dc:title xmlns:dc="http://purl.org/dc/elements/1.1/">${name}</dc:title>
  </office:meta>
</office:document-meta>`,
      "content.xml": odtContent(name, s),
      "styles.xml": odtStyles(s),
    },
    { mimetypeFirst: true },
  );
}

/** @param {string} name @param {ReturnType<typeof themeSlots>} s */
function odpContent(name, s) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<office:document-content
  xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
  xmlns:draw="urn:oasis:names:tc:opendocument:xmlns:drawing:1.0"
  xmlns:presentation="urn:oasis:names:tc:opendocument:xmlns:presentation:1.0"
  xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0"
  xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0"
  xmlns:svg="urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0"
  xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0"
  office:version="1.3">
  <office:automatic-styles>
    <style:style style:name="dp1" style:family="drawing-page">
      <style:drawing-page-properties draw:fill="solid" draw:fill-color="${s.surface}"/>
    </style:style>
    <style:style style:name="gr1" style:family="graphic" style:parent-style-name="standard">
      <style:graphic-properties draw:stroke="none" draw:fill="none" draw:textarea-horizontal-align="center" draw:textarea-vertical-align="middle"/>
      <style:text-properties fo:color="${s.accent1}" fo:font-size="32pt" fo:font-weight="bold"/>
    </style:style>
    <style:style style:name="gr2" style:family="graphic" style:parent-style-name="standard">
      <style:graphic-properties draw:stroke="none" draw:fill="none" draw:textarea-horizontal-align="center"/>
      <style:text-properties fo:color="${s.dk1}" fo:font-size="16pt"/>
    </style:style>
  </office:automatic-styles>
  <office:body>
    <office:presentation>
      <draw:page draw:name="page1" draw:style-name="dp1" draw:master-page-name="Default">
        <draw:frame draw:style-name="gr1" svg:width="24cm" svg:height="3cm" svg:x="2cm" svg:y="6cm">
          <draw:text-box><text:p>${name}</text:p></draw:text-box>
        </draw:frame>
        <draw:frame draw:style-name="gr2" svg:width="24cm" svg:height="2cm" svg:x="2cm" svg:y="10cm">
          <draw:text-box><text:p>Impress title slide · Vibe Themes</text:p></draw:text-box>
        </draw:frame>
      </draw:page>
    </office:presentation>
  </office:body>
</office:document-content>
`;
}

function writeImpressTemplate(outPath, entry, s) {
  const name = `Vibe ${entry.label}`;
  writeZip(
    outPath,
    {
      mimetype:
        "application/vnd.oasis.opendocument.presentation-template",
      "META-INF/manifest.xml": `<?xml version="1.0" encoding="UTF-8"?>
<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.3">
  <manifest:file-entry manifest:full-path="/" manifest:media-type="application/vnd.oasis.opendocument.presentation-template"/>
  <manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/>
  <manifest:file-entry manifest:full-path="styles.xml" manifest:media-type="text/xml"/>
  <manifest:file-entry manifest:full-path="meta.xml" manifest:media-type="text/xml"/>
</manifest:manifest>`,
      "meta.xml": `<?xml version="1.0" encoding="UTF-8"?>
<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
  xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" office:version="1.3">
  <office:meta>
    <meta:generator>vibe-themes ${PKG_VERSION}</meta:generator>
    <dc:title xmlns:dc="http://purl.org/dc/elements/1.1/">${name}</dc:title>
  </office:meta>
</office:document-meta>`,
      "content.xml": odpContent(name, s),
      "styles.xml": `<?xml version="1.0" encoding="UTF-8"?>
<office:document-styles
  xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
  xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0"
  xmlns:draw="urn:oasis:names:tc:opendocument:xmlns:drawing:1.0"
  xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0"
  xmlns:presentation="urn:oasis:names:tc:opendocument:xmlns:presentation:1.0"
  office:version="1.3">
  <office:styles>
    <style:style style:name="standard" style:family="graphic">
      <style:graphic-properties draw:stroke="none" draw:fill="none"/>
      <style:text-properties fo:color="${s.dk1}"/>
    </style:style>
  </office:styles>
  <office:master-styles>
    <style:master-page style:name="Default" style:page-layout-name="PM1">
      <style:drawing-page-properties draw:fill="solid" draw:fill-color="${s.surface}"/>
    </style:master-page>
  </office:master-styles>
</office:document-styles>
`,
    },
    { mimetypeFirst: true },
  );
}

function writeOpenDocument(catalog) {
  const writerDir = join(appsDir, "opendocument", "writer");
  const impressDir = join(appsDir, "opendocument", "impress");
  resetDir(join(appsDir, "opendocument"));
  mkdirSync(writerDir, { recursive: true });
  mkdirSync(impressDir, { recursive: true });

  write(
    join(appsDir, "opendocument", "README.md"),
    `# Vibe Themes — OpenDocument / LibreOffice / OpenOffice

Writer (\`.ott\`) and Impress (\`.otp\`) templates with theme page colors and
shared styles (**Heading 1/2**, **Vibe Quote**, **Vibe Code**, **Vibe Accent**).

## Install

\`\`\`bash
sudo dpkg -i dist/vibe-themes-opendocument_*.deb
\`\`\`

Debian / distro LibreOffice installs templates under:

\`\`\`
/usr/lib/libreoffice/share/template/common/vibe-themes/           # Writer .ott
/usr/lib/libreoffice/share/template/common/vibe-themes-impress/   # Impress .otp
\`\`\`

If LibreOffice was installed from the official tarball under \`/opt\`:

\`\`\`bash
sudo ln -sfn /usr/lib/libreoffice/share/template/common/vibe-themes \\
  /opt/libreoffice*/share/template/common/vibe-themes
sudo ln -sfn /usr/lib/libreoffice/share/template/common/vibe-themes-impress \\
  /opt/libreoffice*/share/template/common/vibe-themes-impress
\`\`\`

Then **File → New → Templates** in Writer / Impress.
`,
  );

  for (const entry of catalog) {
    const s = themeSlots(resolveThemeColors(entry));
    writeWriterTemplate(join(writerDir, `${entry.id}.ott`), entry, s);
    writeImpressTemplate(join(impressDir, `${entry.id}.otp`), entry, s);
  }
}

// ─── main ──────────────────────────────────────────────────────────────────

console.log(`Generating templates for ${themeCatalog.length} themes …`);
writeLatex(themeCatalog);
writeOffice(themeCatalog);
writeOpenDocument(themeCatalog);
console.log(
  `Wrote app/{latex,office,opendocument} (v${PKG_VERSION})`,
);
