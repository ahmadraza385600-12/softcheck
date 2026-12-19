import Link from "next/link";
import type { CheckupMatch } from "@/lib/checkup";

const RANK_LABELS = ["1st", "2nd", "3rd"];

type CheckupMatchCardProps = {
  match: CheckupMatch;
  /** Zero-based position of the match in the results (0 = best fit). */
  rank: number;
};

export default function CheckupMatchCard({
  match,
  rank,
}: CheckupMatchCardProps) {
  const { software, reasons } = match;
  const rankLabel = RANK_LABELS[rank] ?? `${rank + 1}th`;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-background p-6 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md hover:shadow-text/10">
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
          {rankLabel} match
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 text-sm font-semibold text-text">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4 text-primary"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.176 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z" />
          </svg>
          <span>{software.rating.toFixed(1)}</span>
          <span className="sr-only"> out of 5</span>
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold tracking-tight text-text">
        <Link
          href={`/software/${software.slug}`}
          className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {software.name}
        </Link>
      </h3>

      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="text-sm text-muted">From</span>
        <span className="text-2xl font-bold tracking-tight text-text">
          ${software.startingPrice}
        </span>
        <span className="text-sm text-muted">/month</span>
      </div>

      <ul className="mt-4 flex flex-1 flex-col gap-2">
        {reasons.map((reason) => (
          <li
            key={reason}
            className="flex items-start gap-2 text-sm leading-6 text-muted"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="mt-1 h-3.5 w-3.5 shrink-0 text-primary"
            >
              <path
                fillRule="evenodd"
                d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                clipRule="evenodd"
              />
            </svg>
            <span>{reason}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-3 border-t border-border pt-4">
        <Link
          href={`/software/${software.slug}`}
          className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          View details
        </Link>
        <Link
          href={`/compare?items=${encodeURIComponent(software.slug)}`}
          className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Compare
        </Link>
      </div>
    </article>
  );
}
