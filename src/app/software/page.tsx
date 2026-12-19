import Link from "next/link";
import { Suspense } from "react";
import SoftwareCard from "@/components/SoftwareCard";
import { filterSoftware, type SoftwareSortBy } from "@/lib/software";

type SoftwarePageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

function getSingleValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function resolveSort(value: string): SoftwareSortBy {
  return value === "price" ? "price" : "rating";
}

type SoftwareFilters = {
  searchText: string;
  freeTrial: boolean;
  offline: boolean;
  maxPrice?: number;
};

function parseMaxPrice(value: string): number | undefined {
  const normalized = value.trim();

  if (!normalized) {
    return undefined;
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function buildSoftwareHref(
  sortBy: SoftwareSortBy,
  filters: SoftwareFilters,
): string {
  const params = new URLSearchParams();

  if (filters.searchText) {
    params.set("q", filters.searchText);
  }

  params.set("sort", sortBy);

  if (filters.freeTrial) {
    params.set("freeTrial", "1");
  }

  if (filters.offline) {
    params.set("offline", "1");
  }

  if (filters.maxPrice !== undefined) {
    params.set("maxPrice", String(filters.maxPrice));
  }

  return `/software?${params.toString()}`;
}

function buildClearFiltersHref(searchText: string): string {
  if (!searchText) {
    return "/software";
  }

  return `/software?${new URLSearchParams({ q: searchText }).toString()}`;
}

export default function SoftwarePage({ searchParams }: SoftwarePageProps) {
  return (
    <main className="flex flex-1 flex-col">
      <Suspense fallback={<SoftwareDirectoryFallback />}>
        <SoftwareDirectory searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

function SoftwareDirectoryFallback() {
  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
          All POS software
        </h1>
        <p className="mt-6 text-muted">Loading software...</p>
      </div>
    </section>
  );
}

async function SoftwareDirectory({ searchParams }: SoftwarePageProps) {
  const params = await searchParams;
  const searchText = getSingleValue(params.q).trim();
  const sortBy = resolveSort(getSingleValue(params.sort));
  const freeTrial = getSingleValue(params.freeTrial) === "1";
  const offline = getSingleValue(params.offline) === "1";
  const maxPrice = parseMaxPrice(getSingleValue(params.maxPrice));
  const filters: SoftwareFilters = {
    searchText,
    freeTrial,
    offline,
    maxPrice,
  };
  const results = filterSoftware({
    search: searchText,
    freeTrial: freeTrial || undefined,
    worksOffline: offline || undefined,
    maxPrice,
    sortBy,
  });
  const clearFiltersHref = buildClearFiltersHref(searchText);
  const resultsLabel = `${results.length} ${
    results.length === 1 ? "result" : "results"
  }`;

  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
            All POS software
          </h1>

          <form
            action="/software"
            method="get"
            role="search"
            className="mt-6 w-full max-w-2xl"
          >
            <label htmlFor="software-search" className="sr-only">
              Search POS software
            </label>
            <div className="flex flex-col gap-2 rounded-2xl border border-border bg-background p-2 shadow-sm transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 sm:flex-row sm:rounded-full">
              <input
                id="software-search"
                type="search"
                name="q"
                defaultValue={searchText}
                placeholder="Search by name, category, or feature"
                className="min-w-0 flex-1 rounded-full bg-transparent px-4 py-3 text-base text-text placeholder:text-muted focus:outline-none"
              />
              <input type="hidden" name="sort" value={sortBy} />
              {freeTrial && (
                <input type="hidden" name="freeTrial" value="1" />
              )}
              {offline && <input type="hidden" name="offline" value="1" />}
              {maxPrice !== undefined && (
                <input type="hidden" name="maxPrice" value={maxPrice} />
              )}
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <form
          action="/software"
          method="get"
          aria-label="Filter software"
          className="rounded-2xl border border-border bg-surface p-4 sm:p-5"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:gap-5 lg:pb-2.5">
              <label className="inline-flex items-center gap-2 text-sm font-medium text-text">
                <input
                  type="checkbox"
                  name="freeTrial"
                  value="1"
                  defaultChecked={freeTrial}
                  className="h-4 w-4 rounded border-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
                Free trial
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-medium text-text">
                <input
                  type="checkbox"
                  name="offline"
                  value="1"
                  defaultChecked={offline}
                  className="h-4 w-4 rounded border-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
                Works offline
              </label>
            </div>

            <div className="flex w-full flex-col gap-1.5 lg:max-w-xs">
              <label
                htmlFor="filter-max-price"
                className="text-sm font-medium text-text"
              >
                Max price per month (USD)
              </label>
              <input
                id="filter-max-price"
                type="number"
                name="maxPrice"
                min="0"
                step="1"
                defaultValue={maxPrice ?? ""}
                placeholder="e.g. 100"
                className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-text placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {searchText && <input type="hidden" name="q" value={searchText} />}
            <input type="hidden" name="sort" value={sortBy} />

            <div className="flex flex-col gap-3 sm:flex-row lg:ml-auto">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Apply filters
              </button>
              <Link
                href={clearFiltersHref}
                className="inline-flex items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Clear filters
              </Link>
            </div>
          </div>
        </form>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-muted">{resultsLabel}</p>

          <nav
            aria-label="Sort software"
            className="flex flex-wrap items-center gap-2"
          >
            <span className="text-sm text-muted">Sort by:</span>
            <Link
              href={buildSoftwareHref("rating", filters)}
              aria-current={sortBy === "rating" ? "true" : undefined}
              className={`inline-flex items-center rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                sortBy === "rating"
                  ? "border-primary bg-primary text-background"
                  : "border-border bg-background text-text hover:border-primary/50 hover:text-primary"
              }`}
            >
              Highest rated
            </Link>
            <Link
              href={buildSoftwareHref("price", filters)}
              aria-current={sortBy === "price" ? "true" : undefined}
              className={`inline-flex items-center rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                sortBy === "price"
                  ? "border-primary bg-primary text-background"
                  : "border-border bg-background text-text hover:border-primary/50 hover:text-primary"
              }`}
            >
              Lowest price
            </Link>
          </nav>
        </div>

        {results.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {results.map((software) => (
              <SoftwareCard key={software.id} software={software} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-border bg-surface px-6 py-16 text-center">
            <h2 className="text-xl font-semibold tracking-tight text-text">
              No matching software found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
              Try a different search term or clear the search to see all POS
              software.
            </p>
            <Link
              href={buildSoftwareHref(sortBy, {
                ...filters,
                searchText: "",
              })}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Clear search
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
