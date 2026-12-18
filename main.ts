// Pizza + Fridge: entrants (fix)
// Copies BOUNTY.json into the output folder so the house can read
// which of gemsen's sponsor bounties to count entrants from.
// Standard library only, no network, deterministic output.
import { copyFileSync, mkdirSync, readFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Codex review catch: an empty env value must fall back too, not just unset.
const botDir =
  process.env.MAKEFUN_BOT_DIR || dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const sourcePath = join(botDir, "BOUNTY.json");
const targetPath = join(outputDir, "BOUNTY.json");

function fail(message: string): never {
  console.error(`BOUNTY.json invalid: ${message}`);
  process.exit(1);
}

const raw = readFileSync(sourcePath, "utf8");
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("not valid JSON");
}
if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("top level must be a JSON object");
}
const record = parsed as Record<string, unknown>;
if ("url" in record) {
  fail("use the bounties list, not a single url");
}
const bounties = record.bounties;
if (!Array.isArray(bounties)) {
  fail("bounties must be a list");
}
if (bounties.length < 1 || bounties.length > 100) {
  fail(`bounties must name 1 to 100 bounties, got ${bounties.length}`);
}

const bountyAddress = /^https:\/\/make\.fun\/bounty\/[a-z0-9][a-z0-9-]*$/;
const seen = new Set<string>();
for (const item of bounties) {
  if (typeof item !== "string") {
    fail("every bounty must be a string address");
  }
  if (item.includes("<") || item.includes(">") || item.includes("placeholder")) {
    fail(`placeholder left in bounty address: ${item}`);
  }
  if (!bountyAddress.test(item)) {
    fail(`not a make.fun bounty address: ${item}`);
  }
  if (seen.has(item)) {
    fail(`duplicate bounty address: ${item}`);
  }
  seen.add(item);
}

// The one job that counts: hand BOUNTY.json to the grader via /output.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
chmodSync(targetPath, 0o644);

console.log(
  `BOUNTY.json copied to ${targetPath} naming ${bounties.length} bounties:`,
);
for (const item of bounties) {
  console.log(`- ${item}`);
}
