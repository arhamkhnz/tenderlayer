import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { runGitCliff } from "git-cliff";

const root = fileURLToPath(new URL("../", import.meta.url));
const titles = {
  general: "General improvements",
  desktop: "Desktop",
  extension: "Tracker Extension",
  site: "Website",
};
const headings = ["What's new", "Fixes", "Performance", "Improvements", "Maintenance"];

export function git(...args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
}

async function history(pattern, ...args) {
  const options = ["--context", "--no-exec", "--use-branch-tags", "--topo-order", "--tag-pattern", pattern, ...args];
  const { stdout } = await runGitCliff(options, { cwd: root, stdio: "pipe" });
  return JSON.parse(stdout);
}

async function matching(path, ...args) {
  const releases = await history("^$", "--include-path", `apps/${path}`, ...args);
  return releases.flatMap((release) => release.commits);
}

// Split at deployment tags before filtering. A tag can point to a commit outside apps/site.
// An exclusion glob alone still matches shared files in commits that also modified an app.
async function siteHistory(...args) {
  const releases = await history("^(site-v[0-9]|site-deploy/)", ...args);
  const website = new Set((await matching("site/**", ...args)).map(({ id }) => id));
  const apps = new Set((await matching("**", ...args)).map(({ id }) => id));
  return releases.map(({ version, commits }) => ({
    version,
    site: commits.filter(({ id }) => website.has(id)),
    general: commits.filter(({ id }) => !apps.has(id)),
  }));
}

function groups(commits = []) {
  const byHeading = Object.groupBy(commits, (commit) => commit.group);
  return headings
    .filter((heading) => byHeading[heading])
    .map((heading) => {
      const items = byHeading[heading].map(({ message }) => message[0].toUpperCase() + message.slice(1));
      return { heading, items: [...new Set(items)] };
    });
}

function markdown(notes) {
  return notes.map(({ heading, items }) => `## ${heading}\n- ${items.join("\n- ")}`).join("\n\n");
}

function revisions(from, to) {
  const resolve = (ref) => git("rev-parse", "--verify", "--end-of-options", `${ref}^{commit}`);
  return from ? `${resolve(from)}..${resolve(to)}` : resolve(to);
}

export async function desktopNotes(previous, target) {
  return markdown(groups(await matching("desktop/**", revisions(previous, target))));
}

// git-cliff reports commit time. Website entries use the annotated deployment tag's UTC date.
function deploymentDate(tag) {
  if (tag.startsWith("site-deploy/")) return tag.split("/")[1];
  const seconds = git("tag", "--list", tag, "--format=%(taggerdate:unix)");
  if (!seconds) throw new Error(`Missing deployment date on ${tag}`);
  return new Date(Number(seconds) * 1000).toISOString().slice(0, 10);
}

export async function projectHistory(today, preview = false) {
  const entries = [];
  function add(area, commits, date = today, tag = `preview-${area}`, name = titles[area], sha) {
    const notes = groups(commits);
    if (notes.length || tag.startsWith("extension-v")) entries.push({ area, date, tag, name, groups: notes, sha });
  }

  const desktop = git("tag", "--merged=HEAD", "--sort=-creatordate", "--list", "v[0-9]*").split("\n")[0];
  // Start at rollout instead of announcing the entire website history on the first deployment.
  const parent = git("log", "--diff-filter=A", "--format=%P", "--", "scripts/changelog.mjs").split("\n").at(-1);
  const deployments = await siteHistory(revisions(parent || desktop, "HEAD"));
  for (const { version, general, site } of deployments.slice(0, 31)) {
    const day = version ? deploymentDate(version) : today;
    const run = version
      ?.split("/")
      .at(-1)
      .replace(/^site-/, "");
    add("general", general, day, run && `general-${run}`);
    add("site", site, day, run && `site-${run}`);
  }

  // Tracker tags always point to commits changing apps/extension/package.json.
  const tracker = await history("^extension-v[0-9]", "--include-path", "apps/extension/**");
  const recent = tracker.filter(({ version }) => version).slice(0, 10);
  for (const { version, timestamp, commits, commit_id: sha } of recent) {
    const day = new Date(timestamp * 1000).toISOString().slice(0, 10);
    add("extension", commits, day, version, `Tracker Extension · ${version.replace("extension-", "")}`, sha);
  }
  if (preview) {
    const pending = await matching("desktop/**", revisions(desktop, "HEAD"));
    const extension = tracker.find(({ version }) => !version)?.commits;
    add("extension", extension, today, undefined, "Tracker Extension · Unreleased");
    add("desktop", pending, today, undefined, "Desktop · Unreleased");
  }
  return entries;
}

if (import.meta.main) {
  const [, , from, to = "HEAD"] = process.argv;
  const pending = {};
  if (from) {
    const range = revisions(from, to);
    const site = await siteHistory(range);
    for (const area of ["general", "site"]) pending[area] = groups(site.flatMap((release) => release[area]));
    for (const area of ["desktop", "extension"]) pending[area] = groups(await matching(`${area}/**`, range));
  } else {
    for (const entry of await projectHistory(new Date().toISOString().slice(0, 10), true)) {
      if (entry.tag.startsWith("preview-")) pending[entry.area] = entry.groups;
    }
  }
  const sections = [];
  const developer = [];
  for (const [area, title] of Object.entries(titles)) {
    const notes = pending[area] ?? [];
    const body = markdown(notes.filter((group) => group.heading !== "Maintenance"));
    if (body) sections.push(`# ${title}\n\n${body}`);
    for (const item of notes.find((group) => group.heading === "Maintenance")?.items ?? []) {
      developer.push(`- ${title} — ${item}`);
    }
  }
  if (developer.length) sections.push(`# Developer updates (${developer.length})\n\n${developer.join("\n")}`);
  console.log(sections.join("\n\n") || "No pending changes.");
}
