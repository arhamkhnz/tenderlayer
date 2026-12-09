import { Star } from "@keyline-icons/react";
import { Star as StarFilled } from "@keyline-icons/react/fill";

import { getStargazerCount } from "../_lib/github";

export default async function GitHubStarCount({ compact = false }: { compact?: boolean }) {
  const starCount = await getStargazerCount();
  if (starCount === null) return null;

  const formattedCount = starCount.toLocaleString("en");

  if (compact) {
    const compactCount = new Intl.NumberFormat("en", {
      notation: "compact",
      maximumFractionDigits: 1,
    })
      .format(starCount)
      .toLowerCase();

    return (
      <>
        <StarFilled data-icon="inline-end" className="translate-y-[-1.5px]" aria-hidden="true" />
        <span className="normal-case tabular-nums" aria-hidden="true">
          {compactCount}
        </span>
        <span className="sr-only">{`${formattedCount} ${starCount === 1 ? "star" : "stars"}`}</span>
      </>
    );
  }

  return (
    <>
      <span className="text-muted-foreground text-sm" aria-hidden="true">
        ·
      </span>
      <span className="inline-flex items-center gap-1 text-muted-foreground text-sm tabular-nums transition-colors group-hover:text-foreground">
        <Star className="size-3.5 shrink-0" aria-hidden="true" />
        <span aria-hidden="true">{formattedCount}</span>
        <span className="sr-only">{`${formattedCount} ${starCount === 1 ? "star" : "stars"}`}</span>
      </span>
    </>
  );
}
