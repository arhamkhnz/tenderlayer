import type { Configuration } from "electron-builder";

const macRelease = process.env.TENDERLAYER_MAC_RELEASE === "true";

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
  publish: null,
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
