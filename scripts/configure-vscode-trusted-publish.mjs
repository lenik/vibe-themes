#!/usr/bin/env node
/**
 * Configure Trusted Publishing for vibe-themes-vscode on both markets.
 *
 * Marketplace and Open VSX register policies in their web UIs (no public
 * create API). This script:
 *   1. Prints the exact values to enter
 *   2. Tries the Marketplace federatedcredentials API when a schema is known
 *   3. Opens the two settings pages
 *
 * Register against workflow: publish-vscode.yml (repo lenik/vibe-themes)
 *
 *   node scripts/configure-vscode-trusted-publish.mjs
 */
import { readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const REPO_OWNER = "lenik";
const REPO_NAME = "vibe-themes";
const WORKFLOW = "publish-vscode.yml";
const PUBLISHER = "Lenik";
const OVSX_NAMESPACE = "lenik";
const EXTENSION = "vibe-themes-vscode";
const POLICY_NAME = "vibe-themes publish-vscode";

const MARKETPLACE_MANAGE = `https://marketplace.visualstudio.com/manage/publishers/${PUBLISHER}`;
const OVSX_TRUSTED = "https://open-vsx.org/user-settings/trusted-publishers";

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

async function tryMarketplaceFederatedCredential(pat) {
  if (!pat) {
    console.log("Marketplace API: no ~/.identity/azure-devops.id — skip API attempt.");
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
  const listedBody = await listed.text();
  console.log(`Marketplace list federatedcredentials → HTTP ${listed.status}`);
  if (listed.ok) {
    try {
      const data = JSON.parse(listedBody);
      const values = data.value || data;
      if (Array.isArray(values) && values.length) {
        console.log(`Already has ${values.length} federated credential(s):`);
        console.log(JSON.stringify(values, null, 2));
        return true;
      }
    } catch {
      console.log(listedBody.slice(0, 400));
    }
  }

  // Documented UI fields; API body still evolving — try the shape that matches the manage form.
  const candidates = [
    {
      name: POLICY_NAME,
      policy: {
        gitHubActionsCriteria: {
          repositoryOwner: REPO_OWNER,
          repositoryName: REPO_NAME,
          workflowFilename: WORKFLOW,
        },
      },
    },
    {
      name: POLICY_NAME,
      policy: {
        Criteria: {
          RepositoryOwner: REPO_OWNER,
          RepositoryName: REPO_NAME,
          WorkflowFilename: WORKFLOW,
        },
      },
    },
  ];

  for (const body of candidates) {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        Accept: "application/json;api-version=7.2-preview.1",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    console.log(`Marketplace create attempt → HTTP ${res.status}: ${text.slice(0, 240)}`);
    if (res.ok || res.status === 201) {
      console.log("✓ Marketplace Trusted Publishing policy created via API.");
      return true;
    }
  }
  console.log(
    "Marketplace API create failed — use the Trusted Publishing page in the manage UI.",
  );
  return false;
}

async function checkOpenVsxExtension() {
  const res = await fetch(
    `https://open-vsx.org/api/${OVSX_NAMESPACE}/${EXTENSION}`,
    { headers: { Accept: "application/json" } },
  );
  if (!res.ok) {
    console.log(`Open VSX: extension ${OVSX_NAMESPACE}.${EXTENSION} not found (HTTP ${res.status}).`);
    return;
  }
  const data = await res.json();
  console.log(
    `Open VSX: ${data.namespace}.${data.name}@${data.version} is live (required before registering).`,
  );
}

function printChecklist() {
  console.log(`
=== Values to enter on both markets ===
  Repository owner : ${REPO_OWNER}
  Repository       : ${REPO_NAME}
  Workflow file    : ${WORKFLOW}
  Environment      : (leave empty)
  Extension        : ${OVSX_NAMESPACE}.${EXTENSION}
  Marketplace pub  : ${PUBLISHER}

Marketplace:
  ${MARKETPLACE_MANAGE}
  → Trusted Publishing → Create
  Policy name: ${POLICY_NAME}

Open VSX:
  ${OVSX_TRUSTED}
  → namespace ${OVSX_NAMESPACE} → GitHub Actions
  Extension: ${EXTENSION}

Workflow: .github/workflows/${WORKFLOW}
  uses vsce publish --oidc + ovsx publish --trusted-publishing
`);
}

async function main() {
  printChecklist();
  await checkOpenVsxExtension();
  const vsPat = process.env.VSCE_PAT || readIdentity("azure-devops.id");
  await tryMarketplaceFederatedCredential(vsPat);
  console.log("Opening manage pages …");
  openUrl(MARKETPLACE_MANAGE);
  openUrl(OVSX_TRUSTED);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
