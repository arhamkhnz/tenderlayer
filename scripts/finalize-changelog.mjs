import { readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";

import { readChangelog, releaseUrl } from "./changelog.mjs";

// npm supplies the new version before it writes the workspace package.json.
const area = basename(process.cwd());
const version = process.env.npm_new_version;
if (!version || !["desktop", "extension"].includes(area)) {
  throw new Error("Run npm version in the Desktop or Tracker workspace.");
}

const markdown = readFileSync("CHANGELOG.md", "utf8");
const [pending] = readChangelog(area, { preview: true, markdown });
if (!/^## Unreleased$/m.test(markdown)) throw new Error("Missing ## Unreleased in CHANGELOG.md");
if (markdown.includes(`## [${version}]`) || markdown.includes(`[${version}]:`)) {
  throw new Error(`CHANGELOG.md already contains ${version}`);
}

if (pending?.version === "Unreleased") {
  const newline = markdown.includes("\r\n") ? "\r\n" : "\n";
  const heading = `## [${version}] - ${pending.date}`;
  const link = `[${version}]: ${releaseUrl(area, version)}`;
  const updated = markdown.replace(/^## Unreleased$/m, `## Unreleased${newline}${newline}${heading}`);
  const notes = /^\[/m.test(updated)
    ? updated.replace(/^\[/m, `${link}${newline}[`)
    : `${updated.trimEnd()}${newline}${newline}${link}${newline}`;
  writeFileSync("CHANGELOG.md", notes);
}
