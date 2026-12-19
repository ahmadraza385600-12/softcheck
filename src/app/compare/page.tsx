import Link from "next/link";
import { Suspense } from "react";
import {
  getAllSoftware,
  getSoftwareBySlug,
  type Software,
} from "@/lib/software";

const MAX_COMPARE_ITEMS = 3;

type ComparePageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default function ComparePage({ searchParams }: ComparePageProps) {
  return (
    <main className="flex flex-1 flex-col">
      <Suspense fallback={<CompareFallback />}>
        <CompareContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

function CompareFallback() {
  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Compare POS software
        </h1>
        <p className="mt-6 text-muted">Loading comparison...</p>
      </div>
    </section>
  );
}

function splitItemValues(value: string | string[] | undefined): string[] {
  const values = Array.isArray(value) ? value : value ? [value] : [];

  return values
    .flatMap((entry) => entry.split(","))
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function resolveSelectedSoftware(
  value: string | string[] | undefined,
): Software[] {
  const uniqueSlugs = [...new Set(splitItemValues(value))];
  const selected: Software[] = [];

  for (const slug of uniqueSlugs) {
    const software = getSoftwareBySlug(slug);

    if (software) {
      selected.push(software);
    }

    if (selected.length === MAX_COMPARE_ITEMS) {
      break;
    }
  }

  return selected;
}

async function CompareContent({ searchParams }: ComparePageProps) {
  const params = await searchParams;
  const allSoftware = getAllSoftware();
  const selected = resolveSelectedSoftware(params.items);
  const selectedSlugs = selected.map((software) => software.slug);
  const lowestPrice =
    selected.length > 0
      ? Math.min(...selected.map((software) => software.startingPrice))
      : 0;
  const highestRating =
    selected.length > 0
      ? Math.max(...selected.map((software) => software.rating))
      : 0;

  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
            Compare POS software
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Choose two or three options to compare pricing, features, and
            ratings side by side.
          </p>

          <form
            action="/compare"
            method="get"
            className="mt-8 rounded-2xl border border-border bg-background p-4 sm:p-5"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto] lg:items-end">
              {[0, 1, 2].map((index) => (
                <div key={index} className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`compare-item-${index}`}
                    className="text-sm font-medium text-text"
                  >
                    {index === 2
                      ? "Third software (optional)"
                      : `Software ${index + 1}`}
                  </label>
                  <select
                    id={`compare-item-${index}`}
                    name="items"
                    required={index < 2}
                    defaultValue={selectedSlugs[index] ?? ""}
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">
                      {index === 2 ? "No third software" : "Select software"}
                    </option>
                    {allSoftware.map((software) => (
                      <option key={software.id} value={software.slug}>
                        {software.name}
                      </option>
                    ))}
                  </select>
                </div>
              ))}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
              >
                Compare
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {selected.length < 2 ? (
          <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center">
            <h2 className="text-xl font-semibold tracking-tight text-text">
              Choose at least 2 software to compare
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
              Pick two or three options from the dropdowns above to see their
              pricing, features, and ratings side by side.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border bg-background">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Side-by-side comparison of selected POS software
                </caption>
                <thead>
                  <tr className="border-b border-border bg-surface">
                    <th
                      scope="col"
                      className="w-40 min-w-40 px-5 py-4 text-sm font-semibold text-muted"
                    >
                      Feature
                    </th>
                    {selected.map((software) => (
                      <th
                        key={software.id}
                        scope="col"
                        className="min-w-56 px-5 py-4 align-top"
                      >
                        <Link
                          href={`/software/${software.slug}`}
                          className="text-base font-semibold tracking-tight text-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          {software.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <th
                      scope="row"
                      className="bg-surface px-5 py-4 align-top text-sm font-medium text-muted"
                    >
                      Starting price per month
                    </th>
                    {selected.map((software) => {
                      const isBest = software.startingPrice === lowestPrice;

                      return (
                        <td key={software.id} className={valueCellClass(isBest)}>
                          <span className="inline-flex flex-wrap items-center gap-2">
                            <span className="font-semibold">
                              ${software.startingPrice}/month
                            </span>
                            {isBest && <BestMarker />}
                          </span>
                        </td>
                      );
                    })}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="bg-surface px-5 py-4 align-top text-sm font-medium text-muted"
                    >
                      Rating
                    </th>
                    {selected.map((software) => {
                      const isBest = software.rating === highestRating;

                      return (
                        <td key={software.id} className={valueCellClass(isBest)}>
                          <span className="inline-flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 font-semibold">
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="h-4 w-4 text-primary"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.176 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z" />
                              </svg>
                              {software.rating.toFixed(1)}
                              <span className="sr-only"> out of 5</span>
                            </span>
                            {isBest && <BestMarker />}
                          </span>
                        </td>
                      );
                    })}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="bg-surface px-5 py-4 align-top text-sm font-medium text-muted"
                    >
                      Free trial
                    </th>
                    {selected.map((software) => (
                      <td
                        key={software.id}
                        className={valueCellClass(software.freeTrial)}
                      >
                        <span className="inline-flex flex-wrap items-center gap-2">
                          <span>{software.freeTrial ? "Yes" : "No"}</span>
                          {software.freeTrial && <BestMarker />}
                        </span>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="bg-surface px-5 py-4 align-top text-sm font-medium text-muted"
                    >
                      Works offline
                    </th>
                    {selected.map((software) => (
                      <td
                        key={software.id}
                        className={valueCellClass(software.worksOffline)}
                      >
                        <span className="inline-flex flex-wrap items-center gap-2">
                          <span>{software.worksOffline ? "Yes" : "No"}</span>
                          {software.worksOffline && <BestMarker />}
                        </span>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="bg-surface px-5 py-4 align-top text-sm font-medium text-muted"
                    >
                      Platforms
                    </th>
                    {selected.map((software) => (
                      <td
                        key={software.id}
                        className="px-5 py-4 align-top text-sm leading-6 text-text"
                      >
                        {software.platforms.join(", ")}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="bg-surface px-5 py-4 align-top text-sm font-medium text-muted"
                    >
                      Key features
                    </th>
                    {selected.map((software) => (
                      <td
                        key={software.id}
                        className="px-5 py-4 align-top text-sm leading-6 text-text"
                      >
                        <ComparisonList
                          items={software.features}
                          tone="positive"
                        />
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="bg-surface px-5 py-4 align-top text-sm font-medium text-muted"
                    >
                      Pros
                    </th>
                    {selected.map((software) => (
                      <td
                        key={software.id}
                        className="px-5 py-4 align-top text-sm leading-6 text-text"
                      >
                        <ComparisonList
                          items={software.pros}
                          tone="positive"
                        />
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="bg-surface px-5 py-4 align-top text-sm font-medium text-muted"
                    >
                      Cons
                    </th>
                    {selected.map((software) => (
                      <td
                        key={software.id}
                        className="px-5 py-4 align-top text-sm leading-6 text-text"
                      >
                        <ComparisonList
                          items={software.cons}
                          tone="neutral"
                        />
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

function valueCellClass(isBest: boolean): string {
  return `px-5 py-4 align-top text-sm text-text${
    isBest ? " bg-primary/5" : ""
  }`;
}

function BestMarker() {
  return (
    <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
      Best
    </span>
  );
}

type ComparisonListProps = {
  items: string[];
  tone: "positive" | "neutral";
};

function ComparisonList({ items, tone }: ComparisonListProps) {
  const isPositive = tone === "positive";

  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          {isPositive ? (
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
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="mt-1 h-3.5 w-3.5 shrink-0 text-muted"
            >
              <path
                fillRule="evenodd"
                d="M5 10a.75.75 0 0 1 .75-.75h8.5a.75.75 0 0 1 0 1.5h-8.5A.75.75 0 0 1 5 10Z"
                clipRule="evenodd"
              />
            </svg>
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
