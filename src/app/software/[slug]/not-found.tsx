import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Software not found | SoftCheck",
};

export default function SoftwareNotFound() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Software not found
        </h1>
        <p className="mt-4 max-w-md text-base text-muted">
          We couldn&apos;t find the software you&apos;re looking for. It may have
          been moved or is no longer listed.
        </p>
        <Link
          href="/software"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Back to all software
        </Link>
      </section>
    </main>
  );
}
