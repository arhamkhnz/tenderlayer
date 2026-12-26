import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { basename, dirname } from "node:path";

const apps = { desktop: "Desktop", extension: "Tracker", site: "Website" };
const repo = "https://github.com/arhamkhnz/tenderlayer";

function releaseTag(area, version) {
  return `${area === "desktop" ? "" : "extension-"}v${version}`;
}

export function releaseUrl(area, version) {
  return `${repo}/releases/tag/${releaseTag(area, version)}`;
}

function printComparison(area, version) {
  const tag = releaseTag(area, version);
  const prefix = releaseTag(area, "");
  // The workflow checks out the release commit. Tracker has already tagged it.
  const previous = execFileSync(
    "git",
    ["describe", "--tags", "--first-parent", "--abbrev=0", "--always", `--match=${prefix}[0-9]*`, `--exclude=${tag}`],
    { encoding: "utf8" },
  ).trim();
  // With no matching tag, --always returns a commit hash.
  if (previous.startsWith(prefix)) {
    console.log(`\n**Full Changelog**: [${previous}...${tag}](${repo}/compare/${previous}...${tag})`);
  }
}

const headings = {
  Added: "What's new",
  Improved: "Improvements",
  Fixed: "Fixes",
  Performance: "Performance",
  Removed: "Removed",
  Security: "Security",
};

// The same small Markdown format drives GitHub releases, the site and pre-commit checks.
export function readChangelog(area, { preview = false, markdown } = {}) {
  if (!Object.hasOwn(apps, area)) throw new Error("Expected desktop, extension or site");
  const path = `apps/${area}/CHANGELOG.md`;
  const source = markdown ?? readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  const entries = [];
  const links = new Map();
  let entry;
  let group;

  for (const [index, raw] of source.split(/\r?\n/).entries()) {
    const line = raw.trim();
    const fail = (message) => {
      throw new Error(`${path}:${index + 1}: ${message}`);
    };
    if (!index && line !== "# Changelog") fail("Expected # Changelog");
    if (!index || !line) continue;
    const link = line.match(/^\[([^\]]+)\]: (\S+)$/);
    if (link) {
      if (links.has(link[1])) fail("Duplicate release link");
      links.set(link[1], link[2]);
    } else if (line.startsWith("## ")) {
      const match = line.match(/^## \[(\d+\.\d+\.\d+(?:[-+][\w.+-]+)?)\] - (\d{4}-\d\d-\d\d)$/);
      const pending = area !== "site" && line === "## Unreleased";
      const version = pending ? "Unreleased" : (match?.[1] ?? null);
      const date = area === "site" ? line.slice(3) : match?.[2];
      if (pending && entries.length) fail("Unreleased must come first");
      if (!pending && (!/^\d{4}-\d\d-\d\d$/.test(date) || new Date(date).toJSON()?.slice(0, 10) !== date)) {
        fail(area === "site" ? "Expected ## YYYY-MM-DD" : "Expected ## [version] - YYYY-MM-DD");
      }
      if (entries.some((other) => (other.version ?? other.date) === (version ?? date))) fail("Duplicate entry");
      entry = { version, date: date ?? new Date().toISOString().slice(0, 10), groups: [] };
      entries.push(entry);
      group = undefined;
    } else if (entry && line.startsWith("### ")) {
      const name = line.slice(4);
      if (!Object.hasOwn(headings, name)) fail(`Unknown heading: ${name}`);
      if (entry.groups.some(({ heading }) => heading === headings[name])) fail("Duplicate heading");
      group = { heading: headings[name], items: [] };
      entry.groups.push(group);
    } else if (group && line.startsWith("- ")) {
      group.items.push(line.slice(2));
    } else {
      fail("Expected a release, category or bullet. See CONTRIBUTING.md");
    }
  }

  for (const item of entries) {
    if (item.version && item.version !== "Unreleased") {
      item.url = links.get(item.version);
      item.tag = releaseTag(area, item.version);
      if (item.url !== releaseUrl(area, item.version)) {
        throw new Error(`${path}: Check the link for ${item.version}`);
      }
    }
    item.groups = item.groups.filter(({ items }) => items.length);
  }
  return entries.filter(({ version, groups }) => groups.length && (preview || version !== "Unreleased"));
}

if (import.meta.main) {
  const [, , area, version] = process.argv;
  if (!area || area === "--check") {
    const files = process.argv.slice(3);
    for (const app of files.length ? files.map((file) => basename(dirname(file))) : Object.keys(apps))
      readChangelog(app);
    console.log("Changelogs checked.");
  } else {
    if (!version) throw new Error("Provide a version, Unreleased or a website date");
    const entry = readChangelog(area, { preview: true }).find((item) => (item.version ?? item.date) === version);
    if (entry) {
      console.log(entry.groups.map(({ heading, items }) => `## ${heading}\n\n- ${items.join("\n- ")}`).join("\n\n"));
    } else if (version === "Unreleased" || area === "site") {
      console.log("No changes recorded.");
    } else {
      console.log(`TenderLayer ${apps[area]} v${version}.`);
    }
    if (process.argv[4] === "--compare" && area !== "site" && version !== "Unreleased") {
      printComparison(area, version);
    }
  }
}
