import { readFileSync, renameSync, writeFileSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";

import { git, limits, updateHistory } from "../../../scripts/changelog.mjs";

const repository = "arhamkhnz/tenderlayer";
const archive = `https://github.com/${repository}/releases`;
const deploy = Boolean(process.env.SITE_BUILD_NUMBER);
const installers = { apple: "arm64.dmg", intel: "x64.dmg", windows: "x64.exe" };
const legacyInstallers = {
  apple: "macos-arm64.dmg",
  intel: "macos-x64.dmg",
  windows: "windows-x64-setup.exe",
};
const output = new URL("../src/release-data.json", import.meta.url);
const dev = process.env.npm_lifecycle_event === "predev";

class GitHubUnavailable extends Error {}

async function github(path) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "TenderLayer-site",
    "X-GitHub-Api-Version": "2026-03-10",
  };
  if (process.env.GH_TOKEN) headers.Authorization = `Bearer ${process.env.GH_TOKEN}`;

  for (let attempt = 0; ; attempt++) {
    let response;
    try {
      response = await fetch(`https://api.github.com/repos/${repository}${path}`, {
        headers,
        signal: AbortSignal.timeout(15_000),
      });
      if (response.ok) return await response.json();
      throw new Error(`GitHub ${path || "repository"} returned ${response.status}`);
    } catch (error) {
      const retry = response?.headers.get("retry-after");
      const exhausted = response?.headers.get("x-ratelimit-remaining") === "0";
      const seconds = retry
        ? Number(retry)
        : exhausted
          ? Number(response.headers.get("x-ratelimit-reset")) - Date.now() / 1000 + 1
          : 2 ** attempt;
      if (response && response.status < 500 && response.status !== 429 && !retry && !exhausted) throw error;
      if (attempt >= 3 || !Number.isFinite(seconds) || seconds > 60) {
        throw new GitHubUnavailable(`GitHub request failed for ${path || "repository"}`, { cause: error });
      }
      await delay(Math.max(1, seconds) * 1000);
    }
  }
}

function entry(release) {
  const { tag_name: tag, published_at: date } = release;
  if (!/^v\d+\.\d+\.\d+(?:[-+][\w.+-]+)?$/.test(tag) || !date || !Number.isFinite(Date.parse(date))) {
    throw new Error(`Invalid desktop release metadata for ${tag}`);
  }
  return { tag, date: date.slice(0, 10) };
}

// Alpha 22 bundled Tracker notes before the publisher started filtering by application.
function legacyDesktopSubjects() {
  const previous = "v0.1.0-alpha.21";
  const current = "v0.1.0-alpha.22";
  // Keep the release link even in checkouts missing one of these tags.
  if (git("tag", "--list", previous, current).split("\n").length !== 2) return new Set();
  const subjects = git("log", "--no-merges", "--format=%s", `${previous}..${current}`, "--", "apps/desktop");
  return new Set(
    subjects
      .toLowerCase()
      .split("\n")
      .map((subject) => subject.replace(/^[^:]+:\s*/, "")),
  );
}

// Read the publisher's Markdown without regenerating or reclassifying published changes.
function desktopEntry(release) {
  const { tag, date } = entry(release);
  const [notes, compare] = (release.body ?? "").replaceAll("\r", "").split(/^\*\*Full Changelog\*\*:/m);
  const base = compare?.match(/\/compare\/(v[\w.+-]+?)\.\.\./)?.[1];
  const [intro, ...sections] = notes.split(/^## /m);
  const description = intro.trim() || undefined;
  const subjects = tag === "v0.1.0-alpha.22" ? legacyDesktopSubjects() : null;
  const groups = sections.flatMap((section) => {
    const [heading, ...lines] = section.split("\n");
    const items = lines
      .filter((line) => /^[-*] /.test(line))
      .map((line) => line.slice(2).trim())
      .filter((item) => !/^\w+\((site|extension)\)!?:/i.test(item))
      .filter((item) => item && (!subjects || subjects.has(item.toLowerCase())));
    return items.length ? [{ heading: heading.trim(), items: [...new Set(items)] }] : [];
  });
  return { tag, date, title: `Desktop · ${tag}`, base, description, groups };
}

function desktop(release) {
  const { tag, date } = entry(release);
  const version = tag.slice(1);
  // Existing releases keep their original filenames. New drafts must use the shorter names.
  const legacy =
    !release.draft && release.assets.some((file) => file.name === `TenderLayer-${version}-${legacyInstallers.apple}`);
  const urls = {};
  for (const [platform, suffix] of Object.entries(legacy ? legacyInstallers : installers)) {
    const name = `TenderLayer-${version}-${suffix}`;
    const asset = release.assets.find((file) => file.name === name);
    if (asset?.state !== "uploaded" || !(asset.size > 0) || !asset.browser_download_url) {
      throw new Error(`Missing or invalid GitHub installer: ${name}`);
    }
    const href = decodeURIComponent(asset.browser_download_url);
    const expected = `${archive}/download/${tag}/${name}`;
    // A draft can have a temporary untagged-* path until GitHub creates its tag.
    // Stage only the final URL, which the deployment checks again after publication.
    const normalized = release.draft ? href.replace(/\/download\/untagged-[a-f0-9]+\//, `/download/${tag}/`) : href;
    if (normalized !== expected) {
      throw new Error(`Unexpected GitHub download URL for ${name}`);
    }
    urls[platform] =
      href === expected
        ? asset.browser_download_url
        : `${archive}/download/${encodeURIComponent(tag)}/${encodeURIComponent(name)}`;
  }
  return { tag, version, date, urls };
}

async function snapshot() {
  const { stargazers_count: stars } = await github("");
  if (!Number.isSafeInteger(stars) || stars < 0) throw new Error("Invalid GitHub star count");

  // Only the explicit release candidate may enter a staged site. A write token can see unrelated drafts.
  const id = deploy ? process.env.SITE_DRAFT_ID : undefined;
  const history = new Map();
  let release;
  if (id) {
    if (!/^\d+$/.test(id)) throw new Error("Invalid draft ID");
    const draft = await github(`/releases/${id}`);
    if (draft.draft !== true || typeof draft.prerelease !== "boolean" || draft.tag_name !== process.env.RELEASE_TAG) {
      throw new Error("Unexpected desktop release candidate");
    }
    const candidate = { ...draft, published_at: new Date().toISOString() };
    history.set(candidate.tag_name, candidate);
    if (!candidate.prerelease) release = desktop(candidate);
  }
  // Prereleases belong in the changelog only. Downloads always follow the regular channel.
  if (!release) {
    const latest = await github("/releases/latest");
    if (latest.draft !== false || latest.prerelease !== false) throw new Error("Invalid latest release");
    release = desktop(latest);
  }

  for (let page = 1; history.size < limits.releases; page++) {
    const items = await github(`/releases?per_page=30&page=${page}`);
    if (!Array.isArray(items)) throw new Error("Invalid GitHub release list");
    for (const item of items) {
      if (item.draft || !/^v\d/.test(item.tag_name)) continue;
      if (item.draft !== false || typeof item.prerelease !== "boolean") throw new Error("Invalid release flags");
      history.set(item.tag_name, item);
    }
    if (items.length < 30) break;
  }
  if (history.size === (id ? 1 : 0)) throw new Error("Empty GitHub changelog");
  const changelog = [...history.values()]
    .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
    .slice(0, limits.releases)
    .map(desktopEntry);
  return { source: id ? "draft" : "github", stars, release, changelog };
}

function previousSnapshot() {
  try {
    const data = JSON.parse(readFileSync(output, "utf8"));
    if (data.source !== "github" || !Number.isSafeInteger(data.stars) || data.stars < 0) return null;
    const { tag, version, date, urls } = data.release;
    if (tag !== `v${version}`) return null;
    entry({ tag_name: tag, published_at: date });
    const prefix = `${archive}/download/${tag}/TenderLayer-${version}-`;
    const legacy = decodeURIComponent(urls.apple) === prefix + legacyInstallers.apple;
    for (const [platform, suffix] of Object.entries(legacy ? legacyInstallers : installers)) {
      const expected = prefix + suffix;
      if (decodeURIComponent(urls[platform]) !== expected) return null;
    }
    if (!Array.isArray(data.changelog) || !data.changelog.length) return null;
    const changelog = data.changelog.filter(({ tag }) => tag.startsWith("v")).slice(0, limits.releases);
    if (!changelog.every((item) => Array.isArray(item.groups))) return null;
    return { source: data.source, stars: data.stars, release: data.release, changelog };
  } catch {
    return null;
  }
}

async function generate() {
  const buildDate = new Date().toISOString();
  let data;
  try {
    data = await snapshot();
  } catch (error) {
    if (!dev || process.env.CI || !(error instanceof GitHubUnavailable)) throw error;
    data = previousSnapshot();
    if (!data) throw error;
    console.warn(`${error.message}. Using cached release ${data.release.tag} for local development.`);
  }
  data.buildDate = buildDate;
  await updateHistory(data, deploy, dev && process.env.CHANGELOG_PREVIEW === "1");
  // A running dev server should never read a partially written snapshot.
  const temporary = new URL(`./release-data.${process.pid}.tmp`, output);
  writeFileSync(temporary, JSON.stringify({ ...data, limits }, null, 2) + "\n");
  renameSync(temporary, output);
  console.log(`GitHub: ${data.release.tag}, ${data.changelog.length} entries, ${data.stars} stars`);
}

await generate();
