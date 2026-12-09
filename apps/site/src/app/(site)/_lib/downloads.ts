export const releasesUrl = "https://github.com/arhamkhnz/tenderlayer/releases/latest";

export type Download = {
  label: string;
  os: "macos" | "windows";
  architecture: "arm64" | "x64";
  href: string;
};

const builds = [
  { label: "Mac · Apple Silicon", os: "macos", architecture: "arm64", suffix: "-macos-arm64.dmg" },
  { label: "Mac · Intel", os: "macos", architecture: "x64", suffix: "-macos-x64.dmg" },
  { label: "Windows · x64", os: "windows", architecture: "x64", suffix: "-windows-x64-setup.exe" },
] as const;

type GitHubRelease = {
  tag_name: string;
  html_url: string;
  assets?: { name: string; browser_download_url: string }[];
};

export async function getLatestRelease(): Promise<GitHubRelease | null> {
  try {
    const response = await fetch("https://api.github.com/repos/arhamkhnz/tenderlayer/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const release = (await response.json()) as GitHubRelease;
    if (!release.tag_name || !release.html_url?.startsWith("https://github.com/arhamkhnz/tenderlayer/releases/tag/")) {
      return null;
    }
    return release;
  } catch {
    return null;
  }
}

export async function getDownloads(): Promise<Download[]> {
  const release = await getLatestRelease();
  return builds.flatMap(({ label, os, architecture, suffix }) => {
    const asset = release?.assets?.find(({ name }) => name.endsWith(suffix));
    if (!asset?.browser_download_url.startsWith("https://github.com/arhamkhnz/tenderlayer/releases/download/")) {
      return [];
    }
    return [{ label, os, architecture, href: asset.browser_download_url }];
  });
}
