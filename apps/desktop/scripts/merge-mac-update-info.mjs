import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const directory = path.resolve(process.argv[2] ?? "release");
const inputs = readdirSync(directory).filter((file) => /^(alpha|beta|latest)-mac-(arm64|x64)\.json$/.test(file));
const channel = inputs[0]?.split("-mac-")[0];
if (!channel || inputs.length !== 2) throw new Error("Expected both macOS architecture manifests");
const manifests = ["x64", "arm64"].map((arch) => {
  const filename = `${channel}-mac-${arch}.json`;
  if (!inputs.includes(filename)) throw new Error(`Missing ${arch} update manifest`);
  const metadata = JSON.parse(readFileSync(path.join(directory, filename), "utf8"));
  if (typeof metadata.version !== "string" || !Array.isArray(metadata.files) || !metadata.files.length) {
    throw new Error(`Invalid ${arch} update manifest`);
  }
  const base = `TenderLayer-${metadata.version}-${arch}`;
  if (!metadata.files.some((file) => file.url === `${base}.zip`)) {
    throw new Error(`Missing ${arch} ZIP update payload`);
  }
  for (const file of metadata.files) {
    if (
      typeof file.url !== "string" ||
      path.basename(file.url) !== file.url ||
      (file.url !== `${base}.zip` && file.url !== `${base}.dmg`) ||
      typeof file.sha512 !== "string" ||
      typeof file.size !== "number" ||
      !existsSync(path.join(directory, file.url))
    ) {
      throw new Error(`Invalid or missing ${arch} update artifact`);
    }
  }
  return metadata;
});
if (manifests[0].version !== manifests[1].version) throw new Error("Mac update manifest versions differ");
const files = manifests.flatMap((metadata) => metadata.files);
if (new Set(files.map((file) => file.url)).size !== files.length) throw new Error("Duplicate Mac update payloads");
// JSON is valid YAML; electron-updater reads this with its YAML parser.
// Retain x64 legacy fields, while modern clients select their architecture from files[].
writeFileSync(path.join(directory, `${channel}-mac.yml`), JSON.stringify({ ...manifests[0], files }, null, 2));
for (const file of inputs) rmSync(path.join(directory, file));
console.log(`Merged ${channel} macOS update metadata for Intel and Apple Silicon`);
