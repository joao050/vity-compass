"use strict";

const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { buildAgensiZip } = require("../scripts/build-agensi-zip.cjs");

const REPO_ROOT = path.resolve(__dirname, "..");

function makeTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "vity-compass-agensi-test-"));
}

test("Slice 1: buildAgensiZip writes a standard POSIX zip extractable via tar with the 5 required files", (t) => {
  const tmpDir = makeTempDir();
  t.after(() => fs.rmSync(tmpDir, { recursive: true, force: true }));

  const outZip = path.join(tmpDir, "vity-compass-agensi.zip");
  const extractDir = path.join(tmpDir, "extracted");
  fs.mkdirSync(extractDir, { recursive: true });

  const result = buildAgensiZip({ repoRoot: REPO_ROOT, outPath: outZip });

  assert.equal(result.zipPath, outZip);
  assert.equal(fs.existsSync(outZip), true, "Expected output .zip file to be created");

  const expectedEntries = [
    "LICENSE",
    "SKILL.md",
    "references/AGENTS.md",
    "references/user_profile.example.md",
    "scripts/calibrate-history.cjs",
  ];
  assert.deepEqual([...result.entries].sort(), expectedEntries);

  // Extract with independent system libarchive (bsdtar) to prove standard POSIX PKZIP validity
  execFileSync("tar", ["-xf", outZip, "-C", extractDir]);

  for (const relPath of expectedEntries) {
    const extractedFile = path.join(extractDir, ...relPath.split("/"));
    assert.equal(fs.existsSync(extractedFile), true, `Missing extracted entry: ${relPath}`);
  }

  assert.equal(
    fs.readFileSync(path.join(extractDir, "scripts", "calibrate-history.cjs"), "utf8"),
    fs.readFileSync(path.join(REPO_ROOT, "scripts", "calibrate-history.cjs"), "utf8")
  );
  assert.equal(
    fs.readFileSync(path.join(extractDir, "references", "AGENTS.md"), "utf8"),
    fs.readFileSync(path.join(REPO_ROOT, "rules", "AGENTS.md"), "utf8")
  );
});

test("Slice 2: packaged root SKILL.md has Agensi-ready frontmatter, root-relative paths, GitHub funnel, and zero scanner red flags", (t) => {
  const tmpDir = makeTempDir();
  t.after(() => fs.rmSync(tmpDir, { recursive: true, force: true }));

  const outZip = path.join(tmpDir, "vity-compass-agensi.zip");
  const extractDir = path.join(tmpDir, "extracted");
  fs.mkdirSync(extractDir, { recursive: true });

  buildAgensiZip({ repoRoot: REPO_ROOT, outPath: outZip });
  execFileSync("tar", ["-xf", outZip, "-C", extractDir]);

  const skillMd = fs.readFileSync(path.join(extractDir, "SKILL.md"), "utf8");

  // 1. Valid frontmatter with vity-compass name and Google Antigravity positioning in description
  assert.match(skillMd, /^---\r?\n[\s\S]*?^name:\s*vity-compass\s*$/m);
  assert.match(skillMd, /^description:[\s\S]*?Google Antigravity[\s\S]*?^---/m);

  // 2. Root-relative bundle paths (no ../ parent path traversal)
  assert.equal(skillMd.includes("../"), false, "Packaged SKILL.md must not contain ../ parent traversal links");
  assert.equal(skillMd.includes("scripts/calibrate-history.cjs"), true);
  assert.equal(skillMd.includes("references/AGENTS.md"), true);
  assert.equal(skillMd.includes("references/user_profile.example.md"), true);

  // 3. GitHub full-plugin funnel link
  assert.equal(skillMd.includes("https://github.com/joao050/vity-compass"), true);

  // 4. Security scanner hygiene (no internal BypassSandbox flag strings)
  assert.equal(/BypassSandbox/i.test(skillMd), false, "Packaged SKILL.md must not mention BypassSandbox");
});

test("Slice 3: running build-agensi-zip.cjs via CLI builds the target zip archive and prints summary", (t) => {
  const tmpDir = makeTempDir();
  t.after(() => fs.rmSync(tmpDir, { recursive: true, force: true }));

  const customOut = path.join(tmpDir, "cli-out", "vity-compass-agensi.zip");
  const scriptPath = path.join(REPO_ROOT, "scripts", "build-agensi-zip.cjs");

  const stdout = execFileSync(process.execPath, [scriptPath, "--out", customOut], {
    encoding: "utf8",
  });

  assert.equal(fs.existsSync(customOut), true, "CLI should write the .zip file to --out path");
  assert.match(stdout, /\[vity-compass\] Built Agensi bundle/);

  const listing = execFileSync("tar", ["-tf", customOut], { encoding: "utf8" })
    .trim()
    .split(/\r?\n/)
    .sort();
  assert.deepEqual(listing, [
    "LICENSE",
    "SKILL.md",
    "references/AGENTS.md",
    "references/user_profile.example.md",
    "scripts/calibrate-history.cjs",
  ]);
});


