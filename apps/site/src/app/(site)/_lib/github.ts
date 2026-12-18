import { cache } from "react";

export const repositoryUrl = "https://github.com/arhamkhnz/tenderlayer";
export const archiveUrl = `${repositoryUrl}/releases`;

type GitHubRelease = {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  name: string | null;
  body: string | null;
  assets: { name: string; state: string; browser_download_url: string }[];
};

function fetchReleases(path: "/latest" | "?per_page=10") {
  return fetch(`https://api.github.com/repos/arhamkhnz/tenderlayer/releases${path}`, {
    headers: { "User-Agent": "TenderLayer-site" },
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(5_000),
  });
}

export async function getLatestRelease(): Promise<GitHubRelease | null> {
  try {
    const response = await fetchReleases("/latest");
    if (!response.ok) return null;

    const release: GitHubRelease = await response.json();
    if (release.draft || release.prerelease || !Number.isFinite(Date.parse(release.published_at))) return null;
    return release;
  } catch {
    return null;
  }
}

export const getPublishedReleases = cache(async (): Promise<GitHubRelease[]> => {
  try {
    const response = await fetchReleases("?per_page=10");
    if (!response.ok) return [];

    const releases: GitHubRelease[] = await response.json();
    return releases
      .filter((item) => !item.draft && item.tag_name && Number.isFinite(Date.parse(item.published_at)))
      .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
  } catch {
    return [];
  }
});

export const getStargazerCount = cache(async (): Promise<number | null> => {
  try {
    const response = await fetch("https://api.github.com/repos/arhamkhnz/tenderlayer", {
      headers: { "User-Agent": "TenderLayer-site" },
      cache: "force-cache",
      next: { revalidate: 21_600 },
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) return null;

    const { stargazers_count: count } = await response.json();
    return typeof count === "number" && Number.isSafeInteger(count) && count >= 0 ? count : null;
  } catch {
    return null;
  }
});
