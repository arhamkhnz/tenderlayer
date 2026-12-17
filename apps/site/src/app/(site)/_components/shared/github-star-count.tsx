import { Suspense } from "react";

import { Star } from "@keyline-icons/react/fill";

import { getStargazerCount } from "../../_lib/github";

export default function GitHubStarCount() {
  return (
    <>
      <Star data-icon="inline-end" className="translate-y-[-1.5px]" aria-hidden="true" />
      <Suspense fallback={<span aria-hidden="true">–</span>}>
        <StarCount />
      </Suspense>
    </>
  );
}

async function StarCount() {
  const count = await getStargazerCount();
  if (count === null) return null;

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
      <span className="normal-case tabular-nums" aria-hidden="true">
        {compactCount}
      </span>
      <span className="sr-only">{accessibleCount}</span>
    </>
  );
}
