#!/usr/bin/env node
/**
 * Package and publish vibe-themes-vscode to Marketplace + Open VSX.
 * Tokens: ~/.identity/azure-devops.id (VSCE_PAT), ~/.identity/open-vsx.id (OVSX_PAT)
 */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";
import { spawnSync } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const extDir = join(root, "app/vscode");
const pkg = JSON.parse(readFileSync(join(extDir, "package.json"), "utf8"));
const vsixName = `${pkg.name}-${pkg.version}.vsix`;
const vsixPath = join(extDir, vsixName);

function run(cmd, args, env = {}) {
  console.log(`$ ${cmd} ${args.join(" ")}`);
  const r = spawnSync(cmd, args, {
    cwd: extDir,
    stdio: "inherit",
    env: { ...process.env, ...env },
    shell: false,
  });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

function readIdentity(name) {
  const p = join(homedir(), ".identity", name);
  if (!existsSync(p)) return null;
  return readFileSync(p, "utf8").trim().split(/\r?\n/)[0]?.trim() || null;
}

console.log(`Packaging ${pkg.name}@${pkg.version} …`);
run("pnpm", ["run", "package"]);

if (!existsSync(vsixPath)) {
  console.error(`Missing ${vsixPath}`);
  process.exit(1);
}

const vsPat = process.env.VSCE_PAT || readIdentity("azure-devops.id");
const ovsxPat = process.env.OVSX_PAT || readIdentity("open-vsx.id");

if (vsPat) {
  console.log("Publishing to Visual Studio Marketplace …");
  run("pnpm", ["exec", "vsce", "publish", "--packagePath", vsixName], { VSCE_PAT: vsPat });
} else {
  console.warn("Skip Marketplace (no VSCE_PAT / ~/.identity/azure-devops.id)");
}

if (ovsxPat) {
  console.log("Publishing to Open VSX …");
  run("pnpm", ["exec", "ovsx", "publish", vsixName], { OVSX_PAT: ovsxPat });
} else {
  console.warn("Skip Open VSX (no OVSX_PAT / ~/.identity/open-vsx.id)");
}

console.log(`Done. VSIX: ${vsixPath}`);
