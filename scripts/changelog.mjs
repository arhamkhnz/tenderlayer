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
  return execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }).trim();
}

export const limits = { releases: 20, days: 90 };

async function history(range, path, pattern = "^$") {
  const options = ["--context", "--no-exec", "--use-branch-tags", "--topo-order", "--tag-pattern", pattern, range];
  if (path) options.push("--include-path", `apps/${path}`);
  const { stdout } = await runGitCliff(options, { cwd: root, stdio: "pipe" });
  return JSON.parse(stdout);
}

async function commits(range, path) {
  return (await history(range, path)).flatMap((release) => release.commits);
}

function groups(commits) {
  const byHeading = Object.groupBy(commits, (commit) => commit.group);
  return headings.flatMap((heading) => {
    const items = (byHeading[heading] ?? []).map(({ message }) => message[0].toUpperCase() + message.slice(1));
    return items.length ? [{ heading, items: [...new Set(items)] }] : [];
  });
}

function markdown(notes) {
  return notes.map(({ heading, items }) => `## ${heading}\n- ${items.join("\n- ")}`).join("\n\n");
}

function revisions(from, to) {
  const resolve = (ref) => git("rev-parse", "--verify", "--end-of-options", `${ref}^{commit}`);
  return from ? `${resolve(from)}..${resolve(to)}` : resolve(to);
}

export async function releaseNotes(area, previous, target) {
  return markdown(groups(await commits(revisions(previous, target), `${area}/**`)));
}

function tags(...patterns) {
  const refs = git(
    "tag",
    "--merged=HEAD",
    "--sort=-creatordate",
    "--format=%(refname:short) %(creatordate:unix)",
    "--list",
    ...patterns,
  );
  return refs
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [tag, seconds] = line.split(" ");
      return { tag, date: new Date(Number(seconds) * 1000).toISOString().slice(0, 10) };
    });
}

// Shared files belong to General only when no application was touched.
async function websiteFilter(range) {
  const apps = new Set((await commits(range, "**")).map(({ id }) => id));
  const site = new Set((await commits(range, "site/**")).map(({ id }) => id));
  return (changes) => ({
    general: changes.filter(({ id }) => !apps.has(id)),
    site: changes.filter(({ id }) => site.has(id)),
  });
}

// Only the preview includes work after the newest tag. Tag 21 bounds the oldest displayed release.
async function trackerHistory(today, preview) {
  const releases = tags("extension-v[0-9]*");
  if (!releases.length) return [];
  const range = revisions(releases[limits.releases]?.tag, preview ? "HEAD" : releases[0].tag);
  const runs = await history(range, "extension/**", "^extension-v[0-9]");
  const byTag = new Map(runs.map((run) => [run.version, run]));
  const entries = releases.slice(0, limits.releases).map(({ tag, date }) => {
    const run = byTag.get(tag);
    const title = `${titles.extension} · ${tag.slice("extension-".length)}`;
    const sha = run?.commit_id ?? git("rev-parse", `${tag}^{commit}`);
    return { tag, date, title, sha, groups: groups(run?.commits ?? []) };
  });
  const pending = byTag.get(null)?.commits;
  if (preview && pending?.length) entries.unshift(unreleased("extension", today, pending));
  return entries;
}

function unreleased(area, date, changes) {
  return { tag: `preview-${area}`, date, title: `${titles[area]} · Unreleased`, groups: groups(changes) };
}

async function websiteHistory(today, includePending) {
  const cutoff = new Date(Date.parse(today) - (limits.days - 1) * 86400000).toISOString().slice(0, 10);
  const deployments = tags("site-v[0-9]*", "site-deploy/*");
  const dates = new Map(deployments.map(({ tag, date }) => [tag, date]));
  const previous = deployments.find(({ date }) => date < cutoff);
  // Before the first deployment marker, the changelog rollout is the starting point.
  const start = previous?.tag || git("log", "-1", "--diff-filter=A", "--format=%P", "--", "scripts/changelog.mjs");
  const end = includePending ? "HEAD" : deployments[0]?.tag;
  if (!end || start === end) return [];
  const range = revisions(start, end);
  // Split before filtering paths: the deployment commit may only touch another app.
  const runs = await history(range, null, "^(site-v[0-9]|site-deploy/)");
  const filter = await websiteFilter(range);
  const days = Object.groupBy(runs, (run) => dates.get(run.version) ?? today);
  const entries = [];
  for (const [date, releases] of Object.entries(days)) {
    if (date < cutoff || date > today) continue;
    const changes = releases.flatMap((run) => run.commits);
    for (const [area, notes] of Object.entries(filter(changes))) {
      const items = groups(notes);
      if (items.length) entries.push({ tag: `${area}-${date}`, date, title: titles[area], groups: items });
    }
  }
  return entries;
}

export async function updateHistory(data, deploy, preview) {
  const today = data.buildDate.slice(0, 10);
  if (preview) {
    const latest = data.changelog[0]?.tag;
    if (latest && git("tag", "--merged=HEAD", "--list", latest)) {
      const pending = await commits(revisions(latest, "HEAD"), "desktop/**");
      if (pending.length) data.changelog.unshift(unreleased("desktop", today, pending));
    }
  }
  data.extension = await trackerHistory(today, preview);
  data.website = await websiteHistory(today, deploy || preview);
}

if (import.meta.main) {
  const [, , from, to = "HEAD"] = process.argv;
  const range = revisions(from || tags("site-v*", "site-deploy/*")[0]?.tag, to);
  const filter = await websiteFilter(range);
  const pending = filter(await commits(range));
  for (const area of ["desktop", "extension"]) {
    const pattern = area === "desktop" ? "v[0-9]*" : "extension-v[0-9]*";
    pending[area] = await commits(revisions(from || tags(pattern)[0]?.tag, to), `${area}/**`);
  }
  const sections = [];
  const developer = [];
  for (const [area, title] of Object.entries(titles)) {
    const notes = groups(pending[area]);
    const body = markdown(notes.filter((group) => group.heading !== "Maintenance"));
    if (body) sections.push(`# ${title}\n\n${body}`);
    for (const item of notes.find((group) => group.heading === "Maintenance")?.items ?? []) {
      developer.push(`- ${title} — ${item}`);
    }
  }
  if (developer.length) sections.push(`# Developer updates (${developer.length})\n\n${developer.join("\n")}`);
  console.log(sections.join("\n\n") || "No pending changes.");
}
