import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { load } from "js-yaml";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "out");
const destination = path.resolve("release");
const windows = process.env.BUILD_PLATFORM === "win";
const arch = process.env.BUILD_ARCH;
if (!["mac", "win"].includes(process.env.BUILD_PLATFORM) || !["arm64", "x64"].includes(arch)) {
  throw new Error("Unsupported release platform or architecture");
}
const files = readdirSync(output, { withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => entry.name);
mkdirSync(destination, { recursive: true });

for (const extension of windows ? [".exe"] : [".dmg", ".zip"]) {
  const matches = files.filter((file) => file.endsWith(extension));
  if (matches.length === 0) throw new Error(`Missing ${extension} artifact`);
  for (const file of matches) copyFileSync(path.join(output, file), path.join(destination, file));
}
for (const file of files.filter((file) => file.endsWith(".blockmap"))) {
  copyFileSync(path.join(output, file), path.join(destination, file));
}

const manifests = files.filter((file) => /^(alpha|beta|latest)(-mac)?\.yml$/.test(file));
if (manifests.length !== 1) throw new Error("Expected exactly one update manifest for this build");
const [manifest] = manifests;
if (windows) {
  if (manifest.includes("-mac")) throw new Error("Unexpected macOS manifest in Windows build");
  copyFileSync(path.join(output, manifest), path.join(destination, manifest));
} else {
  if (!manifest.includes("-mac")) throw new Error("Expected a macOS update manifest");
  const metadata = load(readFileSync(path.join(output, manifest), "utf8"));
  // Stage each architecture separately so download-artifact cannot overwrite the other Mac manifest.
  writeFileSync(path.join(destination, manifest.replace(/\.yml$/, `-${arch}.json`)), JSON.stringify(metadata, null, 2));
}
