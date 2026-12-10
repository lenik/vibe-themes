#!/usr/bin/env node
/**
 * Configure npm Trusted Publishing (GitHub Actions OIDC) for vibe-themes.
 *
 * Trust POST succeeds with a publish-capable token and returns 201 — no OTP
 * header required (OTP is only needed for stage approve / some account actions).
 * Bypass-2FA GATs are rejected by npm for this endpoint; use a non-bypass GAT
 * or a web session token in that case.
 *
 * Usage:
 *   node scripts/configure-trusted-publish.mjs
 *   NPM_TOKEN=… node scripts/configure-trusted-publish.mjs
 */
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const REGISTRY = "https://registry.npmjs.org";
const REPO = "lenik/minor-themes";
const WORKFLOW = "publish.yml";
const PACKAGE = "vibe-themes";
const PERMISSIONS = ["createPackage", "createStagedPackage", "manageDistTags"];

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

function desired() {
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

async function npmFetch(path, { method = "GET", token, body } = {}) {
  const headers = {
    Accept: "application/json",
    Authorization: `Bearer ${token}`,
  };
  if (body !== undefined) headers["Content-Type"] = "application/json";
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
  return { res, data, text, notice: res.headers.get("npm-notice") || "" };
}

async function main() {
  const token = readNpmToken();
  if (!token) {
    console.error("No npm token. Set NPM_TOKEN or //registry.npmjs.org/:_authToken in npmrc.");
    process.exit(1);
  }

  const enc = encodeURIComponent(PACKAGE);
  console.log(`Configuring Trusted Publisher → GitHub ${REPO} / ${WORKFLOW}`);
  console.log(`Package: ${PACKAGE} (POST, no OTP)`);

  const list = await npmFetch(`/-/package/${enc}/trust`, { token });
  if (list.res.ok) {
    const existing = Array.isArray(list.data) ? list.data : [];
    if (existing.some(matchesDesired)) {
      console.log(`✓ ${PACKAGE}: already configured`);
      return;
    }
  } else if (list.res.status !== 404) {
    const bypass = /bypass two-factor|bypass_2fa|bypass2fa/i.test(`${list.text} ${list.notice}`);
    if (bypass) {
      console.error(
        "This token is a bypass-2FA GAT; npm refuses trust read/write with it.\n" +
          "Use a non-bypass publish GAT (POST returns 201, no OTP) or a web login token.",
      );
      process.exit(1);
    }
  }

  // API expects an array body; 201 Created on success — no OTP.
  const created = await npmFetch(`/-/package/${enc}/trust`, {
    method: "POST",
    token,
    body: [desired()],
  });

  if (created.res.status === 201 || created.res.ok) {
    console.log(`✓ ${PACKAGE}: configured (HTTP ${created.res.status})`);
    console.log("Future publishes: GitHub release / workflow_dispatch → .github/workflows/publish.yml");
    return;
  }
  if (created.res.status === 409) {
    console.log(`✓ ${PACKAGE}: already configured (conflict)`);
    return;
  }

  const bypass = /bypass two-factor|bypass_2fa|bypass2fa/i.test(`${created.text} ${created.notice}`);
  console.error(`✗ ${PACKAGE}: HTTP ${created.res.status}`, created.data);
  if (bypass) {
    console.error(
      "Bypass-2FA GAT blocked. Use a non-bypass publish token — trust POST works without OTP and returns 201.",
    );
  }
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
