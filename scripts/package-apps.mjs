#!/usr/bin/env node
/**
 * Package generated app themes into dist/.
 * Run: node scripts/package-apps.mjs [eclipse|intellij|emacs|vim|gtk|all]
 */

import { mkdirSync, existsSync, rmSync } from "node:fs";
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
  ];
  if (markers.some((p) => !existsSync(p))) {
    console.log("Generating app/ …");
    run(process.execPath, [join(__dirname, "generate-apps.mjs")]);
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
  const out = join(dist, "vibe-themes-intellij.jar");
  if (existsSync(out)) rmSync(out);
  if (jarCmd) {
    run(jarCmd, [
      "cf",
      out,
      "-C",
      "app/intellij",
      "META-INF",
      "-C",
      "app/intellij",
      "colors",
    ]);
  } else {
    run("zip", ["-qr", out, "META-INF", "colors"], {
      cwd: join(root, "app/intellij"),
    });
  }
  console.log(`Wrote ${out}`);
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
