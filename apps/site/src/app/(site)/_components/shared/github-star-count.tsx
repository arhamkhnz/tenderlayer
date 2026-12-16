import { Star } from "@keyline-icons/react/fill";

const fallbackStarCount = 4;

export default function GitHubStarCount({ starCount }: { starCount: number | null }) {
  const count = starCount ?? fallbackStarCount;
  const formattedCount = count.toLocaleString("en");
  const accessibleCount = `${formattedCount} ${count === 1 ? "star" : "stars"}`;
  const compactCount = new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  })
    .format(count)
    .toLowerCase();

  return (
    <>
      <Star data-icon="inline-end" className="translate-y-[-1.5px]" aria-hidden="true" />
      <span className="normal-case tabular-nums" aria-hidden="true">
        {compactCount}
      </span>
      <span className="sr-only">{accessibleCount}</span>
    </>
  );
}
