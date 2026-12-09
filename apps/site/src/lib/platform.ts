export type OperatingSystem = "macos" | "windows" | "linux" | "ios" | "android" | "unknown";
export type Architecture = "arm64" | "x64" | "unknown";

export type DownloadPlatform = {
  os: OperatingSystem;
  architecture: Architecture;
};

type UserAgentData = {
  platform: string;
  mobile: boolean;
  getHighEntropyValues?: (hints: string[]) => Promise<{
    architecture?: string;
    bitness?: string;
  }>;
};

type PlatformNavigator = Navigator & { userAgentData?: UserAgentData };

export function detectOperatingSystem({
  userAgent,
  maxTouchPoints = 0,
  userAgentData,
}: {
  userAgent: string;
  maxTouchPoints?: number;
  userAgentData?: Pick<UserAgentData, "platform" | "mobile">;
}): OperatingSystem {
  // Mobile checks must precede Mac and Linux checks, including desktop-mode iPads.
  if (/Android/i.test(userAgent) || userAgentData?.platform === "Android") return "android";
  if (/iPhone|iPad|iPod/i.test(userAgent) || userAgentData?.platform === "iOS") return "ios";
  if (/Mac/i.test(userAgent) && maxTouchPoints > 1) return "ios";

  switch (userAgentData?.platform) {
    case "macOS":
      return "macos";
    case "Windows":
      return "windows";
    case "Linux":
      return userAgentData.mobile ? "unknown" : "linux";
  }

  if (/Windows/i.test(userAgent)) return "windows";
  if (/Macintosh|Mac OS X/i.test(userAgent)) return "macos";
  if (/Linux/i.test(userAgent)) return "linux";
  return "unknown";
}

/** Browser-reported hints for download suggestions; always allow manual selection. */
export async function detectDownloadPlatform(): Promise<DownloadPlatform> {
  if (typeof navigator === "undefined") return { os: "unknown", architecture: "unknown" };

  const browser = navigator as PlatformNavigator;
  const os = detectOperatingSystem(browser);
  const result: DownloadPlatform = { os, architecture: "unknown" };

  if (os !== "macos" && os !== "windows" && os !== "linux") return result;

  const data = browser.userAgentData;
  if (data?.getHighEntropyValues) {
    try {
      const { architecture, bitness } = await data.getHighEntropyValues(["architecture", "bitness"]);
      if (architecture === "arm" && bitness === "64") return { os, architecture: "arm64" };
      if (architecture === "x86" && bitness === "64") return { os, architecture: "x64" };
    } catch {
      // Unsupported or restricted hints must not prevent downloading.
    }
  }

  // Mac user agents commonly say "Intel" on Apple Silicon too. Do not infer from them.
  if (os === "macos") return result;
  if (/aarch64|arm64/i.test(browser.userAgent)) return { os, architecture: "arm64" };
  if (/x86_64|Win64|WOW64|amd64|\bx64\b/i.test(browser.userAgent)) return { os, architecture: "x64" };
  return result;
}
