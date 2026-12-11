#!/usr/bin/env node
/**
 * Core = major.minor.0 (root package.json / debian).
 * Satellites = major.minor.patch (own patch); major.minor must match core.
 *
 *   node scripts/sync-versions.mjs           # check (exit 1 on drift)
 *   node scripts/sync-versions.mjs --write   # align satellites + assert core .0
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const write = process.argv.includes("--write");

const EXEMPT = new Set(["home"]);

function parseSemver(v) {
  const m = String(v).trim().match(/^(\d+)\.(\d+)\.(\d+)$/);
  if (!m) throw new Error(`not X.Y.Z: ${v}`);
  return { major: +m[1], minor: +m[2], patch: +m[3], raw: m[0] };
}

function mm(v) {
  return `${v.major}.${v.minor}`;
}

function readPkg(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function writePkg(path, pkg) {
  writeFileSync(path, `${JSON.stringify(pkg, null, 2)}\n`);
}

function discoverSatellites() {
  const out = [];
  for (const dir of ["packages", "app"]) {
    const base = join(root, dir);
    if (!existsSync(base)) continue;
    for (const name of readdirSync(base, { withFileTypes: true })) {
      if (!name.isDirectory()) continue;
      if (EXEMPT.has(name.name)) continue;
      const pkgPath = join(base, name.name, "package.json");
      if (!existsSync(pkgPath)) continue;
      out.push(pkgPath);
    }
  }
  return out.sort();
}

const corePath = join(root, "package.json");
const corePkg = readPkg(corePath);
const core = parseSemver(corePkg.version);

const errors = [];
const actions = [];

if (core.patch !== 0) {
  const fixed = `${core.major}.${core.minor}.0`;
  if (write) {
    // Do not silently rewrite a published-looking core patch — require an
    // explicit major/minor open. Flag as error with guidance.
    errors.push(
      `core ${core.raw} must be major.minor.0 (got patch ${core.patch}). ` +
        `Open the next line (e.g. ${core.major}.${core.minor + 1}.0) in ` +
        `package.json + debian/changelog, then re-run with --write.`,
    );
  } else {
    errors.push(
      `core ${core.raw} must be major.minor.0 (patch always 0)`,
    );
  }
}

for (const pkgPath of discoverSatellites()) {
  const pkg = readPkg(pkgPath);
  const rel = pkgPath.slice(root.length + 1);
  let sat;
  try {
    sat = parseSemver(pkg.version);
  } catch (e) {
    errors.push(`${rel}: ${e.message}`);
    continue;
  }

  const coreMM = mm(core);
  const satMM = mm(sat);

  if (sat.major > core.major || (sat.major === core.major && sat.minor > core.minor)) {
    errors.push(
      `${rel}: ${sat.raw} is ahead of core ${core.raw} (satellites must not lead major.minor)`,
    );
    continue;
  }

  if (satMM !== coreMM) {
    const next = `${core.major}.${core.minor}.0`;
    if (write && core.patch === 0) {
      pkg.version = next;
      writePkg(pkgPath, pkg);
      actions.push(`${rel}: ${sat.raw} → ${next}`);
    } else {
      errors.push(
        `${rel}: ${sat.raw} major.minor must match core ${coreMM}.0 (expected ≥ ${coreMM}.0)`,
      );
    }
  }
}

if (actions.length) {
  console.log("Updated:");
  for (const a of actions) console.log(`  ${a}`);
}

if (errors.length) {
  console.error("Version policy check failed:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  write
    ? `OK — core ${core.raw}; satellites aligned to ${mm(core)}.*`
    : `OK — core ${core.raw}; satellites match major.minor ${mm(core)}`,
);
