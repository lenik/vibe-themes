#!/usr/bin/env node
/**
 * Configure npm Trusted Publishing (GitHub Actions OIDC) for vibe-themes.
 * Same flow as skel01: web-login session + npm-auth-type=web (POST → 201, no OTP).
 *
 * Preferred:
 *   npm login --auth-type=web --registry https://registry.npmjs.org
 *   node scripts/configure-trusted-publish.mjs
 *
 * Optional authenticator TOTP only if the registry demands npm-otp:
 *   NPM_OTP=123456 node scripts/configure-trusted-publish.mjs
 *
 * Notes:
 * - Trust POST body must be a JSON array of configs.
 * - Bypass-2FA GATs are rejected; use the web session in ~/.npmrc instead.
 * - Passkey doneUrl OTPs are single-use; never reuse a failed OTP (causes 429).
 */
import { readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const REGISTRY = "https://registry.npmjs.org";
const REPO = "lenik/vibe-themes";
const WORKFLOW = "publish.yml";
const PERMISSIONS = ["createPackage", "createStagedPackage", "manageDistTags"];
const UA = "vibe-themes-configure-trusted-publish";

const PACKAGES = ["vibe-themes", "vibe-themes-react", "vibe-themes-vue"];

function die(msg) {
  console.error(msg);
  process.exit(1);
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function readTokenFromNpmrc(npmrcPath) {
  if (!existsSync(npmrcPath)) return null;
  const text = readFileSync(npmrcPath, "utf8");
  const m = text.match(/\/\/registry\.npmjs\.org\/:_authToken=(\S+)/);
  return m ? m[1].trim() : null;
}

function readNpmToken() {
  // Prefer ~/.npmrc web session over env GATs (env often holds bypass-2FA tokens).
  const candidates = [
    process.env.NPM_CONFIG_USERCONFIG,
    join(homedir(), ".npmrc"),
  ].filter(Boolean);
  for (const path of candidates) {
    const token = readTokenFromNpmrc(path);
    if (token) return token;
  }
  if (process.env.NPM_TOKEN) return process.env.NPM_TOKEN.trim();
  if (process.env.NODE_AUTH_TOKEN) return process.env.NODE_AUTH_TOKEN.trim();
  return null;
}

function desiredConfig() {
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
    cfg?.claims?.workflow_ref?.file === WORKFLOW
  );
}

function authHeaders(auth, { withBody = false } = {}) {
  const headers = {
    Accept: "application/json",
    Authorization: `Bearer ${auth.token}`,
    "User-Agent": UA,
    "npm-auth-type": "web",
    "npm-command": "trust",
  };
  if (withBody) headers["Content-Type"] = "application/json";
  if (auth.otp) headers["npm-otp"] = auth.otp;
  return headers;
}

function parseJson(text) {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

function extractChallenge(data, headers) {
  // Do NOT scrape npm-notice for URLs — deprecation notices (gh.io/…) are not auth challenges.
  const authUrl = data?.authUrl || data?.auth_url || null;
  const doneUrl = data?.doneUrl || data?.done_url || data?.statusUrl || null;
  if (!authUrl && !doneUrl) return null;
  return { authUrl, doneUrl };
}

function isOtpFailure(status, data) {
  const msg = JSON.stringify(data || {});
  return (
    status === 401 ||
    status === 403 ||
    status === 429 ||
    /OTP verification failed|one-time password|npm-otp|2fa/i.test(msg)
  );
}

function isBypassGat(data) {
  return /bypass two-factor|bypass_2fa|bypass2fa/i.test(JSON.stringify(data || {}));
}

async function rawTrust(method, packageName, auth, body) {
  const res = await fetch(`${REGISTRY}/-/package/${encodeURIComponent(packageName)}/trust`, {
    method,
    headers: authHeaders(auth, { withBody: body !== undefined }),
    body: body === undefined ? undefined : JSON.stringify(Array.isArray(body) ? body : [body]),
  });
  const text = await res.text();
  return {
    ok: res.ok,
    status: res.status,
    data: parseJson(text),
    headers: Object.fromEntries(res.headers.entries()),
  };
}

async function resolvePasskeyOtp(challenge) {
  if (!challenge?.doneUrl) {
    die("npm asked for 2FA but returned no doneUrl; set NPM_OTP=… and re-run.");
  }
  if (challenge.authUrl) {
    console.log("Open this URL and complete npm 2FA / passkey:");
    console.log(challenge.authUrl);
    try {
      spawnSync("xdg-open", [challenge.authUrl], { stdio: "ignore" });
    } catch {
      /* ignore */
    }
  }
  console.log("Waiting for passkey / web auth …");
  for (let i = 0; i < 90; i++) {
    await sleep(2000);
    const res = await fetch(challenge.doneUrl, {
      headers: { Accept: "application/json", "User-Agent": UA },
    });
    const text = await res.text();
    const data = parseJson(text);
    const otp = data?.token || data?.otp || data?.code || text.match?.(/\b\d{6,16}\b/)?.[0];
    if (otp) {
      console.log("Got temporary OTP from web auth.");
      return String(otp);
    }
    if (i % 15 === 14) console.log(`still waiting (${(i + 1) * 2}s) …`);
  }
  die("Timed out waiting for web auth.");
}

async function withAuthRetry(label, auth, operation) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const result = await operation();
    if (result.ok || result.status === 201 || result.status === 409 || result.status === 404) {
      return result;
    }

    if (isBypassGat(result.data)) {
      die(
        `${label}: bypass-2FA GAT rejected.\n` +
          "Run: npm login --auth-type=web --registry https://registry.npmjs.org",
      );
    }

    const challenge = extractChallenge(result.data, result.headers);
    if (challenge) {
      auth.otp = await resolvePasskeyOtp(challenge);
      continue;
    }

    if (auth.otp && isOtpFailure(result.status, result.data)) {
      console.log(`${label}: OTP rejected (HTTP ${result.status}); dropping OTP and retrying with web session …`);
      auth.otp = "";
      await sleep(1500);
      continue;
    }

    return result;
  }
  die(`${label}: auth retry limit exceeded`);
}

async function ensurePackage(name, auth) {
  const desired = desiredConfig();

  const listed = await withAuthRetry(`${name} list`, auth, () => rawTrust("GET", name, auth));
  if (listed.ok && Array.isArray(listed.data) && listed.data.some(matchesDesired)) {
    return { name, ok: true, status: "already configured" };
  }

  const created = await withAuthRetry(`${name} create`, auth, () =>
    rawTrust("POST", name, auth, [desired]),
  );

  if (created.ok || created.status === 201) {
    if (auth.otp && String(auth.otp).length >= 16) auth.otp = "";
    return { name, ok: true, status: "configured" };
  }
  if (created.status === 409) {
    return { name, ok: true, status: "conflict (exists)" };
  }
  if (created.status === 404) {
    return {
      name,
      ok: false,
      step: "create",
      status: 404,
      data: {
        message:
          "Package not found — npm cannot attach a Trusted Publisher until the package exists. " +
          `First publish it (npm publish --access public in packages/${name}), then re-run this script.`,
        upstream: created.data,
      },
    };
  }
  return { name, ok: false, step: "create", status: created.status, data: created.data };
}

async function main() {
  // Trust APIs only exist on registry.npmjs.org — never npmmirror / other proxies.
  if (process.env.NPM_CONFIG_REGISTRY && !/registry\.npmjs\.org/.test(process.env.NPM_CONFIG_REGISTRY)) {
    console.warn(
      `Ignoring NPM_CONFIG_REGISTRY=${process.env.NPM_CONFIG_REGISTRY} (trust requires ${REGISTRY})`,
    );
  }

  const token = readNpmToken();
  if (!token) {
    die("No npm token. Run: npm login --auth-type=web --registry https://registry.npmjs.org");
  }

  const auth = {
    token,
    otp: process.env.NPM_OTP?.trim() || "",
  };

  console.log(`Configuring Trusted Publisher → GitHub ${REPO} / ${WORKFLOW}`);
  console.log(`Registry: ${REGISTRY}`);
  console.log(`Packages: ${PACKAGES.join(", ")}`);
  if (auth.otp) console.log("NPM_OTP set (will send npm-otp when needed).");
  else console.log("Using web session headers (no OTP unless challenged).");

  const results = [];
  for (const name of PACKAGES) {
    const r = await ensurePackage(name, auth);
    results.push(r);
    if (r.ok) console.log(`✓ ${name}: ${r.status}`);
    else console.error(`✗ ${name}: ${r.step} HTTP ${r.status}`, r.data);
    await sleep(300);
  }

  const failed = results.filter((r) => !r.ok);
  if (failed.length) die(`\n${failed.length} package(s) failed.`);
  console.log("\nAll packages have Trusted Publisher configured.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
