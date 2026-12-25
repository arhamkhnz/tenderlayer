import { readFileSync } from "node:fs";

import { git, releaseNotes } from "../../../scripts/changelog.mjs";

const { GITHUB_REPOSITORY, GITHUB_SHA, RELEASE_TAG, RELEASE_SUMMARY } = process.env;
if (!GITHUB_REPOSITORY || !GITHUB_SHA || !RELEASE_TAG) throw new Error("Missing release context");

// Only published tags reachable from this commit can be the base of a release.
const published = new Set(readFileSync(0, "utf8").split(/\r?\n/));
const tags = git("tag", "--merged", GITHUB_SHA)
  .split("\n")
  .filter((tag) => tag !== RELEASE_TAG && published.has(tag) && /^v\d+\.\d+\.\d+(?:[-+][\w.+-]+)?$/.test(tag));
const previous = tags.length
  ? git("describe", "--tags", "--abbrev=0", ...tags.map((tag) => `--match=${tag}`), GITHUB_SHA)
  : null;
const notes = await releaseNotes("desktop", previous, GITHUB_SHA);
const sections = [];
if (RELEASE_SUMMARY?.trim()) sections.push(RELEASE_SUMMARY.trim());
if (notes) sections.push(notes);
if (!sections.length) sections.push(`Desktop build ${RELEASE_TAG}.`);
if (previous) {
  sections.push(`**Full Changelog**: https://github.com/${GITHUB_REPOSITORY}/compare/${previous}...${RELEASE_TAG}`);
}
console.log(sections.join("\n\n"));
