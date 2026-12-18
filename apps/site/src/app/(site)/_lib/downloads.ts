import { cache } from "react";

import { archiveUrl, getLatestRelease } from "./github";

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

export const getDesktopRelease = cache(async () => {
  const release = await getLatestRelease();
  if (!release || !/^v\d+\.\d+\.\d+/.test(release.tag_name)) return null;

  const tag = release.tag_name;
  const version = tag.slice(1);
  const downloads: Download[] = [];
  for (const { suffix, ...build } of builds) {
    const name = `TenderLayer-${version}${suffix}`;
    const asset = release.assets?.find((item) => item.name === name && item.state === "uploaded");
    if (asset?.browser_download_url) downloads.push({ ...build, href: asset.browser_download_url });
  }

  return { tag, version, date: release.published_at, url: `${archiveUrl}/tag/${encodeURIComponent(tag)}`, downloads };
});
