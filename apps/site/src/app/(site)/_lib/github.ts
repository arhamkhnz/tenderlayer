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

const refreshSeconds = 3600;
const latestKey = "https://tenderlayer.com/_cache/desktop-release";
type ReleaseSnapshot = { release: GitHubRelease; fetchedAt: number };

function fetchReleases(path: "/latest" | "?per_page=10", revalidate = refreshSeconds) {
  return fetch(`https://api.github.com/repos/arhamkhnz/tenderlayer/releases${path}`, {
    headers: { "User-Agent": "TenderLayer-site" },
    next: { revalidate },
    signal: AbortSignal.timeout(5_000),
  });
}

export async function getLatestRelease(): Promise<GitHubRelease | null> {
  // Workers can retain a regional fallback beyond the hourly refresh window.
  const edge = await globalThis.caches?.open("desktop-release-v1").catch(() => undefined);
  const previous: ReleaseSnapshot | undefined = await edge
    ?.match(latestKey)
    .then((response) => response?.json())
    .catch(() => undefined);
  if (previous && Date.now() - previous.fetchedAt < refreshSeconds * 1000) return previous.release;

  try {
    const response = await fetchReleases("/latest", edge ? 0 : refreshSeconds);
    if (response.status === 404) {
      await edge?.delete(latestKey).catch(() => false);
      return null;
    }
    if (!response.ok) return previous?.release ?? null;

    const release: GitHubRelease = await response.json();
    if (release.draft || release.prerelease) return null;
    if (
      !/^v\d+\.\d+\.\d+/.test(release.tag_name) ||
      !Number.isFinite(Date.parse(release.published_at)) ||
      !Array.isArray(release.assets)
    ) {
      return previous?.release ?? null;
    }

    if (edge) {
      const snapshot = Response.json(
        { release, fetchedAt: Date.now() },
        { headers: { "Cache-Control": "public, max-age=86400" } },
      );
      await edge.put(latestKey, snapshot).catch(() => undefined);
    }
    return release;
  } catch {
    return previous?.release ?? null;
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
