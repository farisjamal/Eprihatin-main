import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";

const forbiddenNames = [
  /^\.env(?:\..+)?$/i,
  /^credentials\.json$/i,
  /^secrets\.json$/i,
  /^settings\.local\.json$/i,
  /\.(?:pem|key|p12|pfx)$/i,
];

const secretPatterns = [
  ["private key", /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ["AWS access key", /AKIA[0-9A-Z]{16}/],
  ["Google API key", /AIza[0-9A-Za-z_-]{35}/],
  ["GitHub token", /(?:gh[pousr]_[A-Za-z0-9_]{30,}|github_pat_[A-Za-z0-9_]{20,})/],
  ["OpenAI API key", /sk-[A-Za-z0-9]{20,}/],
  ["Slack token", /xox[baprs]-[A-Za-z0-9-]{20,}/],
];

const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
  .split("\0")
  .filter(Boolean);

const findings = [];

for (const file of files) {
  const basename = path.basename(file);
  if (forbiddenNames.some((pattern) => pattern.test(basename))) {
    findings.push(`${file}: forbidden sensitive filename`);
    continue;
  }

  if (statSync(file).size > 2 * 1024 * 1024) continue;

  const content = readFileSync(file, "utf8");
  if (content.includes("\0")) continue;

  for (const [label, pattern] of secretPatterns) {
    if (pattern.test(content)) findings.push(`${file}: possible ${label}`);
  }
}

if (findings.length > 0) {
  console.error("Repository safety check failed:\n" + findings.map((item) => `- ${item}`).join("\n"));
  process.exit(1);
}

console.log(`Repository safety check passed for ${files.length} tracked files.`);
