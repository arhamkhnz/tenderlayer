import { cache } from "react";

export const repositoryUrl = "https://github.com/arhamkhnz/tenderlayer";

export const getStargazerCount = cache(async (): Promise<number | null> => {
  try {
    const response = await fetch("https://api.github.com/repos/arhamkhnz/tenderlayer", {
      headers: { "User-Agent": "TenderLayer-site" },
      cache: "force-cache",
      next: { revalidate: 21_600 },
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) return null;

    const { stargazers_count: count } = await response.json();
    return typeof count === "number" && Number.isSafeInteger(count) && count >= 0 ? count : null;
  } catch {
    return null;
  }
});
