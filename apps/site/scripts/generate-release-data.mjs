import { readFileSync, renameSync, writeFileSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";

import { readChangelog } from "../../../scripts/changelog.mjs";

const repository = "arhamkhnz/tenderlayer";
const archive = `https://github.com/${repository}/releases`;
const deploy = Boolean(process.env.SITE_BUILD_NUMBER);
const installers = { apple: "arm64.dmg", intel: "x64.dmg", windows: "x64.exe" };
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

function installerUrl(tag, name, url, draft = false) {
  const href = decodeURIComponent(url);
  const expected = `${archive}/download/${tag}/${name}`;
  if (href === expected) return url;

  // GitHub may use an untagged-* URL until publication. Stage the final link only.
  if (draft && href.replace(/\/download\/untagged-[a-f0-9]+\//, `/download/${tag}/`) === expected) {
    return `${archive}/download/${encodeURIComponent(tag)}/${encodeURIComponent(name)}`;
  }
  throw new Error(`Unexpected GitHub download URL for ${name}`);
}

function desktop(release) {
  const { tag, date } = entry(release);
  const version = tag.slice(1);
  const urls = {};
  for (const [platform, suffix] of Object.entries(installers)) {
    const name = `TenderLayer-${version}-${suffix}`;
    const asset = release.assets.find((file) => file.name === name);
    if (asset?.state !== "uploaded" || !(asset.size > 0) || !asset.browser_download_url) {
      throw new Error(`Missing or invalid GitHub installer: ${name}`);
    }
    urls[platform] = installerUrl(tag, name, asset.browser_download_url, release.draft);
  }
  return { tag, version, date, urls };
}

async function snapshot(buildDate) {
  const { stargazers_count: stars } = await github("");
  if (!Number.isSafeInteger(stars) || stars < 0) throw new Error("Invalid GitHub star count");

  // Only the explicit release candidate may enter a staged site. A write token can see unrelated drafts.
  const id = deploy ? process.env.SITE_DRAFT_ID : undefined;
  let draft;
  let release;
  if (id) {
    if (!/^\d+$/.test(id)) throw new Error("Invalid draft ID");
    const item = await github(`/releases/${id}`);
    if (item.draft !== true || typeof item.prerelease !== "boolean" || item.tag_name !== process.env.RELEASE_TAG) {
      throw new Error("Unexpected desktop release candidate");
    }
    const candidate = { ...item, published_at: buildDate };
    draft = entry(candidate);
    if (!candidate.prerelease) release = desktop(candidate);
  }
  // Prereleases belong in the changelog only. Downloads always follow the regular channel.
  if (!release) {
    const latest = await github("/releases/latest");
    if (latest.draft !== false || latest.prerelease !== false) throw new Error("Invalid latest release");
    release = desktop(latest);
  }

  return { source: id ? "draft" : "github", stars, release, draft };
}

function changelog() {
  function releases(area, name) {
    return readChangelog(area, { preview: dev }).map(({ tag, version, date, groups, url }) => ({
      tag: tag ?? `preview-${area}`,
      title: `${name} · ${tag ? "v" : ""}${version}`,
      date,
      groups,
      url,
    }));
  }

  return [
    ...releases("desktop", "Desktop"),
    ...releases("extension", "Tracker Extension"),
    ...readChangelog("site").map(({ date, groups }) => ({ tag: `site-${date}`, date, title: "Website", groups })),
  ];
}

function previousSnapshot() {
  try {
    const data = JSON.parse(readFileSync(output, "utf8"));
    if (data.source !== "github" || !Number.isSafeInteger(data.stars) || data.stars < 0) return null;
    const { tag, version, date, urls } = data.release;
    if (tag !== `v${version}`) return null;
    entry({ tag_name: tag, published_at: date });
    for (const [platform, suffix] of Object.entries(installers)) {
      installerUrl(tag, `TenderLayer-${version}-${suffix}`, urls[platform]);
    }
    return { source: data.source, stars: data.stars, release: data.release };
  } catch {
    return null;
  }
}

async function generate() {
  const buildDate = new Date().toISOString();
  let data;
  try {
    data = await snapshot(buildDate);
  } catch (error) {
    if (!dev || process.env.CI || !(error instanceof GitHubUnavailable)) throw error;
    data = previousSnapshot();
    if (!data) throw error;
    console.warn(`${error.message}. Using cached release ${data.release.tag} for local development.`);
  }
  data.buildDate = buildDate;
  data.changelog = changelog();
  // A running dev server should never read a partially written snapshot.
  const temporary = new URL(`./release-data.${process.pid}.tmp`, output);
  writeFileSync(temporary, JSON.stringify(data, null, 2) + "\n");
  renameSync(temporary, output);
  console.log(`GitHub: ${data.release.tag}, ${data.changelog.length} entries, ${data.stars} stars`);
}

await generate();
