#!/usr/bin/env node
/**
 * Verifies cross-repo consistency across the PerryLink NC License Family
 * (Hub `nc-licenses` + 7 sibling repos: agplnc, bync, euplnc, gpl2nc, gplnc, lgplnc, mplnc).
 *
 * Usage: node scripts/verify-family.mjs [--sibling-root ..]
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const rootArgIdx = process.argv.indexOf("--sibling-root");
const hubRoot = path.resolve(import.meta.dirname, "..");
const siblingRoot = rootArgIdx >= 0
  ? path.resolve(hubRoot, process.argv[rootArgIdx + 1])
  : path.resolve(hubRoot, "..");

const FAMILY = [
  { repo: "gplnc", spdx: "LicenseRef-PerryLink-GPLNC-1.0" },
  { repo: "agplnc", spdx: "LicenseRef-PerryLink-AGPLNC-1.0" },
  { repo: "gpl2nc", spdx: "LicenseRef-PerryLink-GPL2NC-1.0" },
  { repo: "mplnc", spdx: "LicenseRef-PerryLink-MPLNC-1.0" },
  { repo: "lgplnc", spdx: "LicenseRef-PerryLink-LGPLNC-1.0", extra: ["GPLNC-1.0.txt"] },
  { repo: "euplnc", spdx: "LicenseRef-PerryLink-EUPLNC-1.0" },
  { repo: "bync", spdx: "LicenseRef-PerryLink-BYNC-1.0" },
];

const hubReadme = fs.readFileSync(path.join(hubRoot, "README.md"), "utf8");
let failures = 0;

function check(cond, msg) {
  if (!cond) {
    console.error(`[FAIL] ${msg}`);
    failures++;
  } else {
    console.log(`[PASS] ${msg}`);
  }
}

for (const item of FAMILY) {
  check(hubReadme.includes(item.spdx), `Hub README lists ${item.spdx}`);
  check(hubReadme.includes(`PerryLink/${item.repo}`), `Hub README references PerryLink/${item.repo}`);

  const repoDir = path.join(siblingRoot, item.repo);
  if (!fs.existsSync(repoDir)) {
    console.log(`[SKIP] sibling checkout not present locally: ${item.repo}`);
    continue;
  }

  for (const reqFile of ["LICENSE", "NOTICE", "README.md", ...(item.extra || [])]) {
    const p = path.join(repoDir, reqFile);
    check(fs.existsSync(p), `${item.repo}/${reqFile} exists`);
  }

  const noticePath = path.join(repoDir, "NOTICE");
  if (fs.existsSync(noticePath)) {
    const notice = fs.readFileSync(noticePath, "utf8");
    check(notice.includes("MITNC-1.0"), `${item.repo}/NOTICE retains MITNC-1.0 attribution`);
  }

  const licPath = path.join(repoDir, "LICENSE");
  if (fs.existsSync(licPath)) {
    const sha = crypto.createHash("sha256").update(fs.readFileSync(licPath)).digest("hex").slice(0, 12);
    console.log(`[INFO] ${item.repo}/LICENSE sha256=${sha}...`);
  }
}

if (failures > 0) {
  console.error(`\nConsistency check failed with ${failures} error(s).`);
  process.exit(1);
}
console.log("\nAll NC family consistency checks passed.");
