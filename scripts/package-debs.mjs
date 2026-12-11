#!/usr/bin/env node
/**
 * Build Architecture: all .deb packages for
 * app/{gtk,vim,emacs,eclipse,intellij,kate,helix,bat}.
 * Artifacts land in dist/*.deb (and debian/../../*.deb from dpkg-buildpackage).
 *
 *   node scripts/package-debs.mjs
 *   pnpm run package:debs
 */
import { mkdirSync, existsSync, readdirSync, copyFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const dist = join(root, "dist");

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, {
    cwd: root,
    stdio: "inherit",
    shell: false,
    ...opts,
  });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

mkdirSync(dist, { recursive: true });

console.log("Generating app theme trees …");
run(process.execPath, [join(__dirname, "generate-apps.mjs")]);

console.log("Building Debian packages …");
run("dpkg-buildpackage", ["-us", "-uc", "-b", "-d"], {
  // -d: skip build-dep check (pnpm may already have generated apps)
  env: { ...process.env, DEB_BUILD_OPTIONS: "nostrip" },
});

// dpkg-buildpackage writes ../vibe-themes_*.deb next to the repo (or parent of debian/)
const parent = dirname(root);
const moved = [];
for (const name of readdirSync(parent)) {
  if (!/^vibe-themes.*\.deb$/.test(name) && !/^vibe-themes_.*\.(buildinfo|changes)$/.test(name)) {
    continue;
  }
  const src = join(parent, name);
  const dest = join(dist, name);
  if (existsSync(dest)) rmSync(dest);
  copyFileSync(src, dest);
  rmSync(src);
  moved.push(name);
}

if (!moved.length) {
  console.error("No .deb artifacts found next to the repo after dpkg-buildpackage");
  process.exit(1);
}

console.log("Debian packages in dist/:");
for (const n of moved.filter((n) => n.endsWith(".deb")).sort()) {
  console.log(`  ${n}`);
}
