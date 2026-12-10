#!/usr/bin/env node
/**
 * Configure npm Trusted Publishing (GitHub Actions OIDC) for vibe-themes.
 *
 * Prefers the npm CLI (`npm trust github`, npm ≥ 11.15). Bypass-2FA GATs cannot
 * create trust relationships — use a web/OTP session instead (same as skel01).
 *
 * Usage:
 *   node scripts/configure-trusted-publish.mjs
 *   NPM_TOKEN=… node scripts/configure-trusted-publish.mjs
 *   # or after npm login --auth-type=web:
 *   npm trust github vibe-themes --file publish.yml --repo lenik/minor-themes --allow-publish --allow-stage-publish -y
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

const REPO = "lenik/minor-themes";
const WORKFLOW = "publish.yml";
const PACKAGE = "vibe-themes";
const REGISTRY = "https://registry.npmjs.org";

function readNpmToken() {
  if (process.env.NPM_TOKEN) return process.env.NPM_TOKEN.trim();
  if (process.env.NODE_AUTH_TOKEN) return process.env.NODE_AUTH_TOKEN.trim();
  const npmrcPath = process.env.NPM_CONFIG_USERCONFIG || join(homedir(), ".npmrc");
  if (!existsSync(npmrcPath)) return null;
  const text = readFileSync(npmrcPath, "utf8");
  const m =
    text.match(/\/\/registry\.npmjs\.org\/:_authToken=(.+)/) ||
    text.match(/\/\/registry\.npmjs\.org\/:_authToken\s*=\s*(.+)/) ||
    text.match(/_authToken=(.+)/);
  return m ? m[1].trim() : null;
}

function run(cmd, args, env = {}) {
  console.log(`$ ${cmd} ${args.join(" ")}`);
  const res = spawnSync(cmd, args, {
    stdio: "inherit",
    env: { ...process.env, ...env },
  });
  return res.status ?? 1;
}

function withNpmjsAuth(fn) {
  const token = readNpmToken();
  const tmp = join(tmpdir(), `vibe-themes-npmrc-${process.pid}`);
  const lines = [`registry=${REGISTRY}`];
  if (token) lines.push(`//registry.npmjs.org/:_authToken=${token}`);
  writeFileSync(tmp, `${lines.join("\n")}\n`);
  try {
    return fn({
      NPM_CONFIG_USERCONFIG: tmp,
      npm_config_registry: REGISTRY,
      NPM_CONFIG_REGISTRY: REGISTRY,
      ...(token ? { NPM_TOKEN: token, NODE_AUTH_TOKEN: token } : {}),
    });
  } finally {
    try {
      unlinkSync(tmp);
    } catch {
      /* ignore */
    }
  }
}

function main() {
  console.log(`Configuring Trusted Publisher → GitHub ${REPO} / ${WORKFLOW}`);
  console.log(`Package: ${PACKAGE}`);
  console.log(
    "Note: bypass-2FA GATs cannot call trust APIs. Prefer:\n" +
      "  npm login --auth-type=web --registry https://registry.npmjs.org\n" +
      "then re-run this script (or the npm trust command below).\n",
  );

  const code = withNpmjsAuth((env) =>
    run(
      "npm",
      [
        "trust",
        "github",
        PACKAGE,
        "--file",
        WORKFLOW,
        "--repo",
        REPO,
        "--allow-publish",
        "--allow-stage-publish",
        "-y",
      ],
      env,
    ),
  );

  if (code !== 0) {
    console.error(
      "\nTrusted Publisher not configured. After web/OTP login, run:\n" +
        `  npm trust github ${PACKAGE} --file ${WORKFLOW} --repo ${REPO} --allow-publish --allow-stage-publish -y\n` +
        "Then approve any staged release:\n" +
        "  npm stage list\n" +
        "  npm stage approve <stage-id>\n",
    );
    process.exit(code || 1);
  }

  console.log("\nTrusted Publisher configured.");
  console.log("Future publishes: GitHub release / workflow_dispatch → .github/workflows/publish.yml");
}

main();
