import { Star } from "@keyline-icons/react";
import { Star as StarFilled } from "@keyline-icons/react/fill";

const fallbackStarCount = 4;

export default function GitHubStarCount({
  compact = false,
  starCount,
}: {
  compact?: boolean;
  starCount: number | null;
}) {
  const count = starCount ?? fallbackStarCount;
  const formattedCount = count.toLocaleString("en");
  const accessibleCount = `${formattedCount} ${count === 1 ? "star" : "stars"}`;

  if (compact) {
    const compactCount = new Intl.NumberFormat("en", {
      notation: "compact",
      maximumFractionDigits: 1,
    })
      .format(count)
      .toLowerCase();

    return (
      <>
        <StarFilled data-icon="inline-end" className="translate-y-[-1.5px]" aria-hidden="true" />
        <span className="normal-case tabular-nums" aria-hidden="true">
          {compactCount}
        </span>
        <span className="sr-only">{accessibleCount}</span>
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
        <span className="sr-only">{accessibleCount}</span>
      </span>
    </>
  );
}
