import { readFileSync } from "node:fs";

import type { Configuration } from "electron-builder";

const macRelease = process.env.TENDERLAYER_MAC_RELEASE === "true";
const updateFeed = process.env.TENDERLAYER_UPDATE_FEED === "true";
const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")) as { version: string };
const prerelease = version.split("+")[0]?.split("-")[1]?.split(".")[0];
if (updateFeed && prerelease && prerelease !== "alpha" && prerelease !== "beta") {
  throw new Error("Update releases must use stable, alpha, or beta versions");
}
const channel = prerelease === "alpha" || prerelease === "beta" ? prerelease : "latest";

if (macRelease) {
  if (process.platform !== "darwin") throw new Error("macOS releases must be built on macOS");

  // electron-builder v26 can silently skip notarization when credentials are absent.
  for (const name of ["CSC_LINK", "CSC_KEY_PASSWORD", "APPLE_API_KEY", "APPLE_API_KEY_ID", "APPLE_API_ISSUER"]) {
    if (!process.env[name]) throw new Error(`Missing macOS release credential: ${name}`);
  }
}

const config: Configuration = {
  appId: "com.electron.tenderlayer",
  productName: "TenderLayer",
  directories: {
    output: "out",
    buildResources: "assets",
  },
  files: ["dist/**", "drizzle/**", "package.json"],
  asar: true,
  asarUnpack: ["**/*.node"],
  allowMissingDependencies: false,
  publish: updateFeed ? { provider: "github", owner: "arhamkhnz", repo: "tenderlayer", channel } : null,
  electronFuses: {
    runAsNode: false,
    enableCookieEncryption: true,
    enableNodeOptionsEnvironmentVariable: false,
    enableNodeCliInspectArguments: false,
    grantFileProtocolExtraPrivileges: false,
    enableEmbeddedAsarIntegrityValidation: true,
    onlyLoadAppFromAsar: true,
  },
  mac: {
    target: ["dmg", "zip"],
    icon: "assets/tenderlayer.icon",
    artifactName: "TenderLayer-${version}-macos-${arch}.${ext}",
    category: "public.app-category.business",
    // Keep local builds ad hoc; release builds discover the imported Developer ID certificate.
    identity: macRelease ? undefined : "-",
    forceCodeSigning: macRelease,
    hardenedRuntime: macRelease,
    entitlements: "assets/entitlements.mac.plist",
    entitlementsInherit: "assets/entitlements.mac.plist",
    notarize: macRelease,
  },
  win: {
    target: ["nsis"],
    signExecutable: false,
    // Windows releases are unsigned for now; update downloads still verify their checksums.
    verifyUpdateCodeSignature: false,
    icon: "assets/tenderlayer.ico",
    artifactName: "TenderLayer-${version}-windows-${arch}-setup.${ext}",
  },
  nsis: {
    oneClick: true,
    perMachine: false,
  },
  linux: {
    target: ["deb", "rpm"],
    icon: "assets/tenderlayer-macos-legacy.png",
    category: "Office",
  },
};

export default config;
