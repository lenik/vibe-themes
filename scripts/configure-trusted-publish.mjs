#!/usr/bin/env node
/**
 * Configure npm Trusted Publishing (GitHub Actions OIDC) for vibe-themes.
 * Requires interactive 2FA (OTP or passkey); bypass-2FA GATs cannot call the
 * trust API (same constraint as skel01).
 *
 * Usage:
 *   NPM_OTP=123456 node scripts/configure-trusted-publish.mjs
 *   node scripts/configure-trusted-publish.mjs          # passkey / web auth
 *   NPM_TOKEN=… NPM_OTP=… node scripts/configure-trusted-publish.mjs
 */
import { readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const REGISTRY = "https://registry.npmjs.org";
/** Must match the GitHub repo that runs `.github/workflows/publish.yml`. */
const REPO = "lenik/minor-themes";
const WORKFLOW = "publish.yml";
const PERMISSIONS = ["createPackage", "createStagedPackage", "manageDistTags"];

const PACKAGES = ["vibe-themes"];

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

async function npmFetch(path, { method = "GET", token, otp, body } = {}) {
  const headers = {
    Accept: "application/json",
    Authorization: `Bearer ${token}`,
    "npm-auth-type": "web",
    "npm-command": "trust",
  };
  if (otp) headers["npm-otp"] = otp;
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  const res = await fetch(`${REGISTRY}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }
  return { res, data, headers: Object.fromEntries(res.headers.entries()) };
}

function die(msg) {
  console.error(msg);
  process.exit(1);
}

async function resolveOtp(token, starterOtp) {
  if (starterOtp) return starterOtp;

  const probe = await npmFetch(`/-/package/${encodeURIComponent(PACKAGES[0])}/trust`, {
    method: "GET",
    token,
  });

  const bodyText = typeof probe.data === "string" ? probe.data : JSON.stringify(probe.data || {});
  if (/bypass two-factor|bypass_2fa|bypass2fa/i.test(bodyText)) {
    die(
      "This token is a bypass-2FA GAT; npm refuses Trusted Publisher changes with it.\n" +
        "Use a classic/session login, or a GAT without bypass-2FA, plus OTP:\n" +
        "  npm login --auth-type=web --registry https://registry.npmjs.org\n" +
        "  NPM_OTP=123456 node scripts/configure-trusted-publish.mjs",
    );
  }

  const authUrl =
    probe.data?.authUrl ||
    probe.data?.loginUrl ||
    probe.headers["npm-notice"]?.match(/https?:\/\/\S+/)?.[0];
  const doneUrl = probe.data?.doneUrl;

  if (!authUrl && !doneUrl) {
    die(
      "No OTP provided. Set NPM_OTP=… (authenticator) and re-run.\n" +
        `Auth probe HTTP ${probe.res.status}: ${bodyText.slice(0, 300)}`,
    );
  }

  console.log("Open this URL and complete npm 2FA / passkey:");
  console.log(authUrl || "(no authUrl — check authenticator / doneUrl)");
  if (authUrl) {
    try {
      spawnSync("xdg-open", [authUrl], { stdio: "ignore" });
    } catch {
      /* ignore */
    }
  }

  if (!doneUrl) {
    die("No doneUrl to poll; set NPM_OTP manually and re-run.");
  }

  console.log("Waiting for passkey / web auth …");
  for (let i = 0; i < 120; i++) {
    await new Promise((r) => setTimeout(r, 2000));
    const done = await fetch(doneUrl, { headers: { Accept: "application/json" } });
    const text = await done.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
    const otp = data?.token || data?.otp || data?.code;
    if (otp) {
      console.log("Got temporary OTP from web auth.");
      return String(otp);
    }
    if (i % 15 === 14) console.log(`still waiting (${(i + 1) * 2}s) …`);
  }
  die("Timed out waiting for web auth.");
}

function desiredBody() {
  return {
    type: "github",
    claims: {
      repository: REPO,
      workflow_ref: { file: WORKFLOW },
    },
    permissions: PERMISSIONS,
  };
}

function matchesDesired(cfg) {
  return (
    cfg?.type === "github" &&
    cfg?.claims?.repository === REPO &&
    (cfg?.claims?.workflow_ref?.file === WORKFLOW ||
      cfg?.claims?.workflowFilename === WORKFLOW ||
      cfg?.claims?.workflow_filename === WORKFLOW)
  );
}

async function configurePackage(name, token, otp) {
  const enc = encodeURIComponent(name);
  const list = await npmFetch(`/-/package/${enc}/trust`, { token, otp });
  if (!list.res.ok && list.res.status !== 404) {
    return { name, ok: false, step: "list", status: list.res.status, data: list.data };
  }
  const existing = Array.isArray(list.data) ? list.data : [];
  if (existing.some(matchesDesired)) {
    return { name, ok: true, skipped: true, reason: "already configured" };
  }

  const created = await npmFetch(`/-/package/${enc}/trust`, {
    method: "POST",
    token,
    otp,
    body: desiredBody(),
  });
  if (created.res.ok || created.res.status === 201) {
    return { name, ok: true, created: created.data };
  }
  if (created.res.status === 409) {
    return { name, ok: true, skipped: true, reason: "conflict (already exists)" };
  }
  return { name, ok: false, step: "create", status: created.res.status, data: created.data };
}

async function main() {
  const token = readNpmToken();
  if (!token) {
    console.error("No npm token found. Set NPM_TOKEN or //registry.npmjs.org/:_authToken in ~/.npmrc");
    process.exit(1);
  }

  const otp = await resolveOtp(token, process.env.NPM_OTP?.trim() || "");
  console.log(`Configuring Trusted Publisher → GitHub ${REPO} / ${WORKFLOW}`);
  console.log(`Packages: ${PACKAGES.join(", ")}`);

  const results = [];
  for (const name of PACKAGES) {
    const r = await configurePackage(name, token, otp);
    results.push(r);
    if (r.ok && r.skipped) console.log(`✓ ${name}: ${r.reason}`);
    else if (r.ok) console.log(`✓ ${name}: configured`);
    else console.error(`✗ ${name}: ${r.step} HTTP ${r.status}`, r.data);
  }

  const failed = results.filter((r) => !r.ok);
  if (failed.length) {
    console.error(`\n${failed.length} failed. Bypass-2FA GATs cannot configure trust — use OTP/passkey session.`);
    process.exit(1);
  }
  console.log("\nAll packages have Trusted Publisher configured.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
