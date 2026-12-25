import { readFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";

const target = process.argv[2];
const buildNumber = process.env.SITE_BUILD_NUMBER;
if (!buildNumber || !["export", "production"].includes(target)) {
  throw new Error("Set SITE_BUILD_NUMBER and specify export or production");
}

const origin = "https://tenderlayer.com";
const routes = ["/", "/downloads", "/changelog", "/about", "/docs", "/privacy", "/privacy/extension", "/roadmap"];
const { release, changelog } = JSON.parse(await readFile("src/release-data.json", "utf8"));
const build = `${release.version}+build.${buildNumber}`;

function checkPage(route, html) {
  const head = html.split("</head>", 1)[0];
  if (!head.includes(`<meta name="tenderlayer-build" content="${build}"`)) {
    throw new Error(`Expected site build ${build}, received stale or missing build metadata`);
  }
  const canonical = route === "/" ? origin : origin + route;
  if (!head.includes(`<link rel="canonical" href="${canonical}"`)) {
    throw new Error(`Expected canonical URL ${canonical}`);
  }
  if (!html.includes("<main") || !html.includes("</main>")) {
    throw new Error("Missing or incomplete main content");
  }
  if (route === "/" && !html.includes('href="/downloads"')) {
    throw new Error("Missing homepage download link");
  }

  // Prereleases can lead the changelog while downloads stay on the regular channel.
  if (route === "/downloads") {
    for (const platform of ["apple", "intel", "windows"]) {
      if (!html.includes(`href="${release.urls[platform]}"`)) {
        throw new Error(`Missing ${platform} installer link for ${release.tag}`);
      }
    }
  }
  if (route === "/changelog") {
    for (const { tag, url } of changelog) {
      if (!html.includes(`id="${tag}"`)) throw new Error(`Missing changelog entry for ${tag}`);
      if (url && !html.includes(`href="${url}"`)) throw new Error(`Missing changelog link for ${tag}`);
    }
  }
}

async function checkProduction(route) {
  const response = await fetch(origin + route, {
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });
  if (response.status !== 200) throw new Error(`HTTP ${response.status}`);
  checkPage(route, await response.text());
}

for (const route of routes) {
  const attempts = target === "production" ? 5 : 1;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      if (target === "production") {
        await checkProduction(route);
      } else {
        const file = route === "/" ? "/index" : route;
        checkPage(route, await readFile(`out${file}.html`, "utf8"));
      }
      console.log(`Verified ${target} ${route} (build ${build})`);
      break;
    } catch (error) {
      console.warn(`${target} ${route} (attempt ${attempt}/${attempts}): ${error.message}`);
      if (attempt === attempts) throw error;
      await delay(5000);
    }
  }
}
