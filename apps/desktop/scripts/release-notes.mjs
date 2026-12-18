import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const { GITHUB_REPOSITORY, GITHUB_SHA, RELEASE_TAG, RELEASE_SUMMARY } = process.env;
if (!GITHUB_REPOSITORY || !GITHUB_SHA || !RELEASE_TAG) throw new Error("Missing release context");

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

// Only published tags reachable from this commit can be the base of a release.
const published = new Set(readFileSync(0, "utf8").split(/\r?\n/));
const tags = git("tag", "--merged", GITHUB_SHA)
  .split("\n")
  .filter((tag) => tag !== RELEASE_TAG && published.has(tag) && /^v\d+\.\d+\.\d+(?:[-+][\w.+-]+)?$/.test(tag));
const previous = tags.length
  ? git("describe", "--tags", "--abbrev=0", ...tags.map((tag) => `--match=${tag}`), GITHUB_SHA)
  : null;
const range = previous ? `${previous}..${GITHUB_SHA}` : GITHUB_SHA;
const subjects = git("log", "--no-merges", "--format=%s", range, "--", ".", ":(exclude)apps/site").split("\n");

const categories = new Map([
  ["feat", "What's new"],
  ["fix", "Fixes"],
  ["perf", "Performance"],
  ["refactor", "Improvements"],
  ["chore", "Maintenance"],
  ["build", "Maintenance"],
]);
const groups = new Map([...categories.values()].map((heading) => [heading, []]));
const seen = new Set();
for (const subject of subjects) {
  const match = /^(\w+)(?:\(([^)]+)\))?!?:\s+(.+)$/.exec(subject);
  if (!match) continue;
  const [, type, scope, message] = match;
  const group = groups.get(categories.get(type));
  if (!group || ["site", "ci", "docs"].includes(scope)) continue;
  if (/^(?:bump (?:desktop )?version\b|release (?:v?\d|alpha\.|beta\.))/i.test(message)) continue;
  const text = message.trim();
  if (!text || seen.has(text.toLowerCase())) continue;
  seen.add(text.toLowerCase());
  group.push(`- ${text[0].toUpperCase()}${text.slice(1)}`);
}

const sections = [];
if (RELEASE_SUMMARY?.trim()) sections.push(RELEASE_SUMMARY.trim());
for (const [heading, items] of groups) {
  if (items.length) sections.push(`## ${heading}\n${items.join("\n")}`);
}
if (!sections.length) sections.push(`Desktop build ${RELEASE_TAG}.`);
if (previous) {
  sections.push(`**Full Changelog**: https://github.com/${GITHUB_REPOSITORY}/compare/${previous}...${RELEASE_TAG}`);
}
console.log(sections.join("\n\n"));
