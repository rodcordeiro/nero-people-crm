#!/usr/bin/env node
/** Stitch the People CRM Profile seam (ADR 0004). No packages. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TIER_RE = /^\*\*Tier:\*\*\s+(stub|moderate|full)\s*$/m;
const CITATION_RE =
  /\[Source: \[\[[^\]]+\]\] \| \d{4}-\d{2}-\d{2} \| confidence: (high|medium|low)\]/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;
const UUID_RE =
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const ABS_PATH_RE = /([A-Za-z]:\\|\/Users\/|\/home\/)/;
const REQUIRED_HEADINGS = [
  "## Compiled Truth",
  "## Timeline",
  "## Open Threads",
];
const BULLET_RE = /^[-*]\s+\S/;

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function errorsFor(filePath, { isTemplate }) {
  const name = path.basename(filePath);
  const text = fs.readFileSync(filePath, "utf8");
  const found = [];
  if (!isTemplate) {
    if (UUID_RE.test(name)) found.push(`${name}: UUID in filename`);
    if (!SLUG_RE.test(name)) {
      found.push(`${name}: filename is not an ASCII hyphenated slug`);
    }
  }
  if (ABS_PATH_RE.test(text)) found.push(`${name}: absolute filesystem path`);
  if (!TIER_RE.test(text)) {
    found.push(`${name}: missing visible **Tier:** stub|moderate|full`);
  }
  for (const heading of REQUIRED_HEADINGS) {
    if (!text.includes(heading)) found.push(`${name}: missing ${heading}`);
  }
  if (isTemplate) return found;
  const bodies = sectionBodies(text);
  for (const section of ["Compiled Truth", "Timeline", "Open Threads"]) {
    const body = bodies[section] ?? "";
    for (const line of body.split(/\r?\n/)) {
      if (BULLET_RE.test(line) && !CITATION_RE.test(line)) {
        found.push(`${name}: ${section} bullet without Citation`);
      }
    }
  }
  return found;
}

function sectionBodies(text) {
  const parts = text.split(/^## /m);
  const bodies = {};
  for (const part of parts.slice(1)) {
    const nl = part.indexOf("\n");
    const name = (nl === -1 ? part : part.slice(0, nl)).trim();
    bodies[name] = nl === -1 ? "" : part.slice(nl + 1);
  }
  return bodies;
}

function runAll() {
  const problems = [];
  const template = path.join(repoRoot, "skill", "references", "template.md");
  if (!fs.existsSync(template)) problems.push("missing skill/references/template.md");
  else problems.push(...errorsFor(template, { isTemplate: true }));

  const profilesDir = path.join(repoRoot, "fixtures", "profiles");
  if (!fs.existsSync(profilesDir)) problems.push("missing fixtures/profiles/");
  else {
    const files = fs
      .readdirSync(profilesDir)
      .filter((n) => n.endsWith(".md"))
      .map((n) => path.join(profilesDir, n));
    if (files.length === 0) problems.push("no fixtures in fixtures/profiles/");
    for (const file of files) problems.push(...errorsFor(file, { isTemplate: false }));
  }

  const invalidDir = path.join(repoRoot, "fixtures", "invalid");
  if (fs.existsSync(invalidDir)) {
    for (const name of fs.readdirSync(invalidDir).filter((n) => n.endsWith(".md"))) {
      const bad = errorsFor(path.join(invalidDir, name), { isTemplate: false });
      if (bad.length === 0) {
        problems.push(`${name}: expected stitch failure, passed`);
      }
    }
  }

  if (problems.length) {
    console.log("FAIL");
    console.log(problems.join("\n"));
    return 1;
  }
  console.log("PASS");
  return 0;
}

function main(argv) {
  if (argv.includes("--all")) return runAll();
  const isTemplate = argv.includes("--template");
  const paths = argv.filter((a) => !a.startsWith("--"));
  if (paths.length === 0) {
    console.error("pass profile paths or --all");
    return 2;
  }
  const problems = [];
  for (const p of paths) {
    problems.push(...errorsFor(path.resolve(p), { isTemplate }));
  }
  if (problems.length) {
    console.log("FAIL");
    console.log(problems.join("\n"));
    return 1;
  }
  console.log("PASS");
  return 0;
}

process.exit(main(process.argv.slice(2)));
