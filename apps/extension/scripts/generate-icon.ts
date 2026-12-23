import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export function generateIcon() {
  const source = new URL("../../../packages/ui/src/assets/icon.svg", import.meta.url);
  const svg = readFileSync(source, "utf8");
  // Center the mark with a two-pixel inset at the 16px toolbar size.
  const logo = svg.replace(
    /<svg\b[^>]*\bviewBox=["']([^"']+)["'][^>]*>/,
    '<svg x="12.5%" y="12.5%" width="75%" height="75%" viewBox="$1" color="white">',
  );
  if (logo === svg) throw new Error("The shared TenderLayer icon must be an SVG with a viewBox.");

  // Match rounded-sm on the site's size-9 icon buttons (0.27rem / 2.25rem).
  const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
    <rect width="100%" height="100%" rx="12%" fill="black"/>
    ${logo}
  </svg>`;

  const directory = new URL("../.wxt/", import.meta.url);
  const output = new URL("icon.svg", directory);
  mkdirSync(directory, { recursive: true });
  writeFileSync(output, icon);
  return fileURLToPath(output);
}
