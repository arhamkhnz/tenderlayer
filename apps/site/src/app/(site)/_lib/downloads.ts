import { release } from "@/release-data.json";

export type Download = {
  label: string;
  os: "macos" | "windows";
  architecture: "arm64" | "x64";
  href: string;
};

const { apple, intel, windows } = release.urls;

export const desktop = {
  tag: release.tag,
  version: release.version,
  date: release.date,
  isAlpha: release.version.includes("-alpha"),
  downloads: [
    { label: "Mac · Apple Silicon", os: "macos", architecture: "arm64", href: apple },
    { label: "Mac · Intel", os: "macos", architecture: "x64", href: intel },
    { label: "Windows · x64", os: "windows", architecture: "x64", href: windows },
  ] satisfies Download[],
};
