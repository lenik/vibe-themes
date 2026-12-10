#!/usr/bin/env node
/**
 * Configure Trusted Publishing for vibe-themes-vscode on both markets.
 *
 * Marketplace: creates a GitHub Actions federatedcredentials policy via API
 *   (VSCE_PAT / ~/.identity/azure-devops.id).
 *
 * Open VSX: registration is session-only (OAuth). This script prints the exact
 * POST body for /user/namespace/{ns}/trusted-publishing/create and opens the UI.
 *
 * Workflow file (must exist on default branch): publish-vscode.yml
 *
 *   node scripts/configure-vscode-trusted-publish.mjs
 */
import { readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const REPO_OWNER = "lenik";
const REPO_NAME = "vibe-themes";
const REPOSITORY = `${REPO_OWNER}/${REPO_NAME}`;
const WORKFLOW = "publish-vscode.yml";
const PUBLISHER = "Lenik";
const OVSX_NAMESPACE = "lenik";
const EXTENSION = "vibe-themes-vscode";
const POLICY_NAME = "vibe-themes publish-vscode";

const MARKETPLACE_MANAGE = `https://marketplace.visualstudio.com/manage/publishers/${PUBLISHER}`;
const OVSX_TRUSTED = "https://open-vsx.org/user-settings/trusted-publishers";
const OVSX_CREATE = `https://open-vsx.org/user/namespace/${OVSX_NAMESPACE}/trusted-publishing/create`;

function readIdentity(name) {
  const p = join(homedir(), ".identity", name);
  if (!existsSync(p)) return null;
  return readFileSync(p, "utf8").trim().split(/\r?\n/)[0]?.trim() || null;
}

function openUrl(url) {
  try {
    spawnSync("xdg-open", [url], { stdio: "ignore" });
  } catch {
    /* ignore */
  }
}

async function configureMarketplace(pat) {
  if (!pat) {
    console.log("Marketplace: no VSCE_PAT / ~/.identity/azure-devops.id — skip.");
    return false;
  }
  const auth = Buffer.from(`:${pat}`).toString("base64");
  const url =
    `https://marketplace.visualstudio.com/_apis/gallery/publishers/${PUBLISHER}` +
    `/federatedcredentials?api-version=7.2-preview.1`;

  const listed = await fetch(url, {
    headers: {
      Authorization: `Basic ${auth}`,
      Accept: "application/json;api-version=7.2-preview.1",
    },
  });
  const listedText = await listed.text();
  if (!listed.ok) {
    console.log(`Marketplace list → HTTP ${listed.status}: ${listedText.slice(0, 240)}`);
    return false;
  }
  const listedData = JSON.parse(listedText);
  const values = listedData.value || [];
  const wanted = values.find((v) => {
    try {
      const c = JSON.parse(v.criteria || "{}");
      return c.repository === REPOSITORY && c.workflow === WORKFLOW;
    } catch {
      return false;
    }
  });
  if (wanted) {
    console.log(`✓ Marketplace policy already present (key ${wanted.key}).`);
    console.log(`  criteria: ${wanted.criteria}`);
    return true;
  }

  const body = {
    name: POLICY_NAME,
    type: "GitHubActions",
    // Criteria is a JSON *string*. Fields: repository (owner/name), workflow, optional environment.
    criteria: JSON.stringify({
      repository: REPOSITORY,
      workflow: WORKFLOW,
    }),
  };
  const created = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      Accept: "application/json;api-version=7.2-preview.1",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const createdText = await created.text();
  if (created.ok || created.status === 201) {
    console.log(`✓ Marketplace Trusted Publishing policy created (HTTP ${created.status}).`);
    console.log(createdText);
    return true;
  }
  console.log(`✗ Marketplace create → HTTP ${created.status}: ${createdText.slice(0, 400)}`);
  return false;
}

function ovsxRegistrationBody() {
  return {
    namespace: OVSX_NAMESPACE,
    extension: EXTENSION,
    provider: "github",
    registration: {
      owner: REPO_OWNER,
      repository: REPO_NAME,
      workflow: WORKFLOW,
    },
  };
}

async function checkOpenVsxExtension() {
  const res = await fetch(`https://open-vsx.org/api/${OVSX_NAMESPACE}/${EXTENSION}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    console.log(`Open VSX: ${OVSX_NAMESPACE}.${EXTENSION} not found (HTTP ${res.status}).`);
    return false;
  }
  const data = await res.json();
  console.log(
    `Open VSX: ${data.namespace}.${data.name}@${data.version} is live (required before registering).`,
  );
  return true;
}

async function tryOpenVsxCreate(pat) {
  // User endpoints require an OAuth session; PATs are rejected (401/403).
  // Attempt anyway so a future registry change is picked up; on failure print curl for a logged-in session.
  const body = ovsxRegistrationBody();
  const headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };
  if (pat) headers.Authorization = `Bearer ${pat}`;

  const res = await fetch(OVSX_CREATE, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  const text = await res.text();
  if (res.ok || res.status === 201) {
    console.log(`✓ Open VSX trusted publisher registered (HTTP ${res.status}).`);
    console.log(text);
    return true;
  }
  console.log(`Open VSX API create → HTTP ${res.status} (expected without browser session).`);
  console.log(`  Register in UI: ${OVSX_TRUSTED}`);
  console.log("  Or POST while logged in:");
  console.log(`  curl -X POST '${OVSX_CREATE}' -H 'Content-Type: application/json' \\`);
  console.log(`    -H 'Cookie: SESSION=…' -d '${JSON.stringify(body)}'`);
  return false;
}

function printSummary() {
  console.log(`
=== vibe-themes-vscode trusted publishing ===
  Repo / workflow : ${REPOSITORY} / ${WORKFLOW}
  Marketplace pub : ${PUBLISHER}
  Open VSX        : ${OVSX_NAMESPACE}.${EXTENSION}

  Workflow: .github/workflows/${WORKFLOW}
    vsce publish --oidc
    ovsx publish --trusted-publishing
`);
}

async function main() {
  printSummary();
  const vsPat = process.env.VSCE_PAT || readIdentity("azure-devops.id");
  const ovsxPat = process.env.OVSX_PAT || readIdentity("open-vsx.id");

  const mkt = await configureMarketplace(vsPat);
  await checkOpenVsxExtension();
  const ovsx = await tryOpenVsxCreate(ovsxPat);

  if (!ovsx) openUrl(OVSX_TRUSTED);
  if (!mkt) openUrl(MARKETPLACE_MANAGE);

  if (!mkt || !ovsx) {
    process.exitCode = mkt ? 0 : 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
