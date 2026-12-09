import { version } from "@desktop/package.json";

export const appVersion = version;
export const releaseTag = `v${appVersion}`;
export const releasesUrl = `https://github.com/arhamkhnz/tenderlayer/releases/tag/${releaseTag}`;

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

export function getDownloads(): Download[] {
  return builds.map(({ label, os, architecture, suffix }) => ({
    label,
    os,
    architecture,
    href: `https://github.com/arhamkhnz/tenderlayer/releases/download/${releaseTag}/TenderLayer-${appVersion}${suffix}`,
  }));
}
