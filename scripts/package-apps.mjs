#!/usr/bin/env node
/**
 * Package generated app themes into dist/.
 * Run: node scripts/package-apps.mjs
 *   [eclipse|intellij|emacs|vim|gtk|kate|helix|bat|latex|office|opendocument|all]
 */

import { mkdirSync, existsSync, rmSync } from "node:fs";
// rmSync used for intellij staging
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const dist = join(root, "dist");
const target = (process.argv[2] || "all").toLowerCase();

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, {
    cwd: root,
    stdio: "inherit",
    shell: false,
    ...opts,
  });
  if (r.status !== 0) {
    process.exit(r.status ?? 1);
  }
}

function ensureGenerated() {
  const markers = [
    join(root, "app/eclipse/plugin.xml"),
    join(root, "app/intellij/META-INF/plugin.xml"),
    join(root, "app/emacs/themes"),
    join(root, "app/vim/colors"),
    join(root, "app/gtk"),
    join(root, "app/kate/themes"),
    join(root, "app/helix/themes"),
    join(root, "app/bat/themes"),
  ];
  if (markers.some((p) => !existsSync(p))) {
    console.log("Generating app/ …");
    run(process.execPath, [join(__dirname, "generate-apps.mjs")]);
  }
  if (
    !existsSync(join(root, "app/latex/tex/latex/vibe-themes/vibe-themes.sty")) ||
    !existsSync(join(root, "app/office/word")) ||
    !existsSync(join(root, "app/opendocument/writer"))
  ) {
    console.log("Generating templates …");
    run(process.execPath, [join(__dirname, "generate-templates.mjs")]);
  }
}

function whichJar() {
  for (const c of ["jar", "fastjar"]) {
    const r = spawnSync(c, ["--version"], { stdio: "ignore" });
    if (r.status === 0) return c;
  }
  return null;
}

mkdirSync(dist, { recursive: true });
ensureGenerated();

const jarCmd = whichJar();

if (target === "all" || target === "eclipse") {
  const out = join(dist, "vibe-themes-eclipse.jar");
  if (existsSync(out)) rmSync(out);
  if (jarCmd) {
    run(jarCmd, ["cf", out, "-C", "app/eclipse", "."]);
  } else {
    run("zip", ["-qr", out, "."], { cwd: join(root, "app/eclipse") });
  }
  console.log(`Wrote ${out}`);
}

if (target === "all" || target === "intellij") {
  const outJar = join(dist, "vibe-themes-intellij.jar");
  const outZip = join(dist, "vibe-themes-intellij.zip");
  if (existsSync(outJar)) rmSync(outJar);
  if (existsSync(outZip)) rmSync(outZip);
  if (jarCmd) {
    run(jarCmd, [
      "cf",
      outJar,
      "-C",
      "app/intellij",
      "META-INF",
      "-C",
      "app/intellij",
      "colors",
    ]);
  } else {
    run("zip", ["-qr", outJar, "META-INF", "colors"], {
      cwd: join(root, "app/intellij"),
    });
  }
  // JetBrains Marketplace / Install from Disk prefer a plugin ZIP layout.
  const staging = join(dist, ".intellij-plugin-staging");
  if (existsSync(staging)) rmSync(staging, { recursive: true, force: true });
  mkdirSync(join(staging, "vibe-themes", "lib"), { recursive: true });
  run("cp", [outJar, join(staging, "vibe-themes", "lib", "vibe-themes.jar")]);
  run("zip", ["-qr", outZip, "vibe-themes"], { cwd: staging });
  rmSync(staging, { recursive: true, force: true });
  console.log(`Wrote ${outJar}`);
  console.log(`Wrote ${outZip}`);
}

if (target === "all" || target === "emacs") {
  const out = join(dist, "vibe-themes-emacs.zip");
  if (existsSync(out)) rmSync(out);
  run("zip", ["-qr", out, "themes", "README.md"], {
    cwd: join(root, "app/emacs"),
  });
  console.log(`Wrote ${out}`);
}

if (target === "all" || target === "vim") {
  const out = join(dist, "vibe-themes-vim.zip");
  if (existsSync(out)) rmSync(out);
  run("zip", ["-qr", out, "colors", "README.md"], {
    cwd: join(root, "app/vim"),
  });
  console.log(`Wrote ${out}`);
}

if (target === "all" || target === "gtk") {
  const out = join(dist, "vibe-themes-gtk.zip");
  if (existsSync(out)) rmSync(out);
  run("zip", ["-qr", out, "."], {
    cwd: join(root, "app/gtk"),
  });
  console.log(`Wrote ${out}`);
}

if (target === "all" || target === "kate") {
  const out = join(dist, "vibe-themes-kate.zip");
  if (existsSync(out)) rmSync(out);
  run("zip", ["-qr", out, "themes", "color-schemes", "README.md"], {
    cwd: join(root, "app/kate"),
  });
  console.log(`Wrote ${out}`);
}

if (target === "all" || target === "helix") {
  const out = join(dist, "vibe-themes-helix.zip");
  if (existsSync(out)) rmSync(out);
  run("zip", ["-qr", out, "themes", "README.md"], {
    cwd: join(root, "app/helix"),
  });
  console.log(`Wrote ${out}`);
}

if (target === "all" || target === "bat") {
  const out = join(dist, "vibe-themes-bat.zip");
  if (existsSync(out)) rmSync(out);
  run("zip", ["-qr", out, "themes", "README.md"], {
    cwd: join(root, "app/bat"),
  });
  console.log(`Wrote ${out}`);
}

if (target === "all" || target === "latex") {
  const out = join(dist, "vibe-themes-latex.zip");
  if (existsSync(out)) rmSync(out);
  run("zip", ["-qr", out, "tex", "README.md"], {
    cwd: join(root, "app/latex"),
  });
  console.log(`Wrote ${out}`);
}

if (target === "all" || target === "office") {
  const out = join(dist, "vibe-themes-office.zip");
  if (existsSync(out)) rmSync(out);
  run("zip", ["-qr", out, "word", "powerpoint", "README.md"], {
    cwd: join(root, "app/office"),
  });
  console.log(`Wrote ${out}`);
}

if (target === "all" || target === "opendocument") {
  const out = join(dist, "vibe-themes-opendocument.zip");
  if (existsSync(out)) rmSync(out);
  run("zip", ["-qr", out, "writer", "impress", "README.md"], {
    cwd: join(root, "app/opendocument"),
  });
  console.log(`Wrote ${out}`);
}
