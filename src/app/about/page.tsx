import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | SoftCheck",
  description:
    "Learn what SoftCheck does, how the sample listings are reviewed, and how to browse, compare, and check up POS software.",
};

const WHAT_WE_DO = [
  {
    title: "Find",
    description:
      "Search and browse a small directory of POS systems, filtered by price, platform, and features.",
  },
  {
    title: "Compare",
    description:
      "Put two or three systems side by side to compare price, rating, offline support, and features.",
  },
  {
    title: "Check-up",
    description:
      "Answer a few questions about your budget and must-haves to get your top three matches.",
  },
] as const;

const REVIEW_POINTS = [
  "We compare price, features, offline support, and supported platforms for every listing.",
  "Ratings and reviews on this site are sample data for the demo, not live evaluations.",
  "We do not accept payment for rankings or placement.",
  "Every listing shows the same fields, so you can open the details page and judge the fit yourself.",
] as const;

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="border-b border-border bg-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
            About SoftCheck
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            A small demo directory that helps small businesses find, compare,
            and check up POS software in one place.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-12">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">
              What SoftCheck does
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
              SoftCheck helps small businesses find, compare, and check up POS
              software. Browse the listings, put a few systems side by side,
              or answer a short questionnaire to see which options fit your
              budget, platform, and must-have features. Everything you need to
              make a first shortlist lives on this site.
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {WHAT_WE_DO.map((item) => (
                <li
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface p-6"
                >
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                    {item.title}
                  </span>
                  <p className="mt-4 text-sm leading-6 text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">
              How we review
            </h2>
            <ul className="mt-6 flex max-w-3xl flex-col gap-4">
              {REVIEW_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-base leading-7 text-muted"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="mt-1.5 h-4 w-4 shrink-0 text-primary"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-surface px-6 py-10 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Browse the software
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-muted">
              Open the full directory to search, filter, and read the sample
              listings for yourself.
            </p>
            <Link
              href="/software"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Browse all software
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
