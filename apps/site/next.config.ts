import type { NextConfig } from "next";

import { fileURLToPath } from "node:url";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
      "*.svg": {
        condition: { query: "?raw" },
        loaders: [fileURLToPath(new URL("./loaders/svg-source.cjs", import.meta.url))],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
