import Link from "next/link";
import type { Software } from "@/lib/software";

type SoftwareCardProps = {
  software: Software;
};

export default function SoftwareCard({ software }: SoftwareCardProps) {
  const hasBadges = software.freeTrial || software.worksOffline;

  return (
    <Link
      href={`/software/${software.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-border bg-background p-6 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md hover:shadow-text/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold tracking-tight text-text transition-colors group-hover:text-primary">
          {software.name}
        </h3>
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

      <p className="mt-3 flex-1 text-sm leading-6 text-muted">
        {software.shortDescription}
      </p>

      {hasBadges && (
        <div className="mt-4 flex flex-wrap gap-2">
          {software.freeTrial && (
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
              Free trial
            </span>
          )}
          {software.worksOffline && (
            <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-muted">
              Works offline
            </span>
          )}
        </div>
      )}

      <div className="mt-5 flex items-baseline gap-1.5 border-t border-border pt-4">
        <span className="text-sm text-muted">From</span>
        <span className="text-2xl font-bold tracking-tight text-text">
          ${software.startingPrice}
        </span>
        <span className="text-sm text-muted">/month</span>
      </div>
    </Link>
  );
}
