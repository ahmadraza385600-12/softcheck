import Link from "next/link";
import SoftwareCard from "@/components/SoftwareCard";
import { getTopRated } from "@/lib/software";

const STEPS = [
  {
    number: 1,
    title: "Search or browse",
    description: "Find POS software that fits your business.",
  },
  {
    number: 2,
    title: "Compare side by side",
    description: "See price, features and ratings together.",
  },
  {
    number: 3,
    title: "Take the check-up",
    description: "Answer a few questions and get the best matches.",
  },
] as const;

export default function Home() {
  const topRated = getTopRated(3);

  return (
    <main className="flex flex-1 flex-col">
      <section className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
            Find the right POS software for your business
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted sm:text-lg">
            Compare reviews, features, and pricing to choose a point-of-sale
            system that fits how you sell.
          </p>

          <form
            action="/software"
            method="get"
            role="search"
            className="mt-8 w-full max-w-xl"
          >
            <label htmlFor="software-search" className="sr-only">
              Search POS software
            </label>
            <div className="flex flex-col gap-2 rounded-2xl border border-border bg-background p-2 shadow-sm transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 sm:flex-row sm:rounded-full">
              <input
                id="software-search"
                type="search"
                name="q"
                placeholder="Search by name, category, or feature"
                className="min-w-0 flex-1 rounded-full bg-transparent px-4 py-3 text-base text-text placeholder:text-muted focus:outline-none"
              />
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

      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">
          Top rated software
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {topRated.map((software) => (
            <SoftwareCard key={software.id} software={software} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">
            How it works
          </h2>
          <ol className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {STEPS.map((step) => (
              <li
                key={step.number}
                className="rounded-2xl border border-border bg-background p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-text">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="max-w-2xl text-2xl font-bold tracking-tight text-text sm:text-3xl">
            Ready to find the right POS software?
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
            Browse every listing and compare the options that fit your business.
          </p>
          <Link
            href="/software"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Browse all software
          </Link>
        </div>
      </section>
    </main>
  );
}
