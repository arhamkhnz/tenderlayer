import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export function generateIcon() {
  const source = new URL("../../../packages/ui/src/assets/icon.svg", import.meta.url);
  const svg = readFileSync(source, "utf8");
  // Keep the original geometry and match the site's white mark at 60% of the canvas.
  const logo = svg.replace(
    /<svg\b[^>]*\bviewBox=["']([^"']+)["'][^>]*>/,
    '<svg x="20%" y="20%" width="60%" height="60%" viewBox="$1" color="white">',
  );
  if (logo === svg) throw new Error("The shared TenderLayer icon must be an SVG with a viewBox.");

  const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
    <rect width="100%" height="100%" fill="black"/>
    ${logo}
  </svg>`;

  const directory = new URL("../.wxt/", import.meta.url);
  const output = new URL("icon.svg", directory);
  mkdirSync(directory, { recursive: true });
  writeFileSync(output, icon);
  return fileURLToPath(output);
}
