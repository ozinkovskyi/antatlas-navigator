#!/usr/bin/env node
// Bundle size budget. Fails if any single chunk exceeds its threshold.
// Run after `npm run build`. Wire into CI to prevent regression.

import { readdirSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ASSETS_DIR = "dist/client/assets";

// Per-chunk budgets in KB-gzipped. Tighten these as the bundle shrinks.
const BUDGETS_KB_GZ = [
  { match: /^index-.+\.js$/, max: 100, name: "main entry" },
  { match: /^react-vendor-.+\.js$/, max: 80, name: "react-vendor" },
  { match: /^AntColonyHero-.+\.js$/, max: 60, name: "colony lazy chunk" },
  { match: /^mixpanel.*\.js$/, max: 130, name: "mixpanel lazy chunk" },
  { match: /^Privacy-.+\.js$/, max: 20, name: "privacy lazy chunk" },
  { match: /^Terms-.+\.js$/, max: 20, name: "terms lazy chunk" },
  { match: /^index-.+\.css$/, max: 30, name: "main css" },
];

const failures = [];
const seen = [];

const files = readdirSync(ASSETS_DIR);
for (const file of files) {
  const match = BUDGETS_KB_GZ.find((b) => b.match.test(file));
  if (!match) continue;
  const path = join(ASSETS_DIR, file);
  const content = readFileSync(path);
  const gzSize = gzipSync(content).length;
  const gzKb = gzSize / 1024;
  const status = gzKb > match.max ? "FAIL" : "OK";
  seen.push({ name: match.name, file, gzKb, max: match.max, status });
  if (status === "FAIL") {
    failures.push(`${match.name} (${file}): ${gzKb.toFixed(2)} KB gz > budget ${match.max} KB`);
  }
}

const tableRows = seen.map((s) =>
  `  ${s.status.padEnd(4)} ${s.name.padEnd(22)} ${s.gzKb.toFixed(2).padStart(7)} KB gz / ${s.max} KB max`,
);
console.log("Bundle budget report:");
console.log(tableRows.join("\n"));

if (failures.length > 0) {
  console.error("\nBudget exceeded:\n  " + failures.join("\n  "));
  process.exit(1);
}
console.log("\nAll bundles within budget.");
