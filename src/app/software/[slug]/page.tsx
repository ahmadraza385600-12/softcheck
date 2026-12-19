import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  getAllSoftware,
  getSoftwareBySlug,
  type Software,
} from "@/lib/software";

type SoftwareDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllSoftware().map((software) => ({ slug: software.slug }));
}

export async function generateMetadata({
  params,
}: SoftwareDetailPageProps): Promise<Metadata> {
  "use cache";

  const { slug } = await params;
  const software = getSoftwareBySlug(slug);

  if (!software) {
    return {
      title: "Software not found | SoftCheck",
    };
  }

  return {
    title: `${software.name} | SoftCheck`,
    description: software.shortDescription,
  };
}

export default function SoftwareDetailPage({
  params,
}: SoftwareDetailPageProps) {
  return (
    <main className="flex flex-1 flex-col">
      <Suspense fallback={<SoftwareDetailFallback />}>
        <SoftwareDetail params={params} />
      </Suspense>
    </main>
  );
}

function SoftwareDetailFallback() {
  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-muted">Loading software...</p>
      </div>
    </section>
  );
}

async function SoftwareDetail({
  params,
}: Pick<SoftwareDetailPageProps, "params">) {
  const { slug } = await params;
  const software = getSoftwareBySlug(slug);

  if (!software) {
    notFound();
  }

  const compareHref = `/compare?items=${encodeURIComponent(software.slug)}`;

  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Link
            href="/software"
            className="inline-flex items-center gap-1.5 rounded-full text-sm font-medium text-muted transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path
                fillRule="evenodd"
                d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z"
                clipRule="evenodd"
              />
            </svg>
            Back to all software
          </Link>

          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl lg:text-5xl">
                {software.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-sm font-semibold text-text">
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

                {software.freeTrial && (
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    Free trial
                  </span>
                )}
                {software.worksOffline && (
                  <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted">
                    Works offline
                  </span>
                )}
              </div>

              <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
                {software.shortDescription}
              </p>
            </div>

            <div className="w-full rounded-2xl border border-border bg-background p-6 shadow-sm lg:w-72 lg:shrink-0">
              <p className="text-sm font-medium text-muted">Starting price</p>
              <p className="mt-1 flex items-baseline gap-1.5">
                <span className="text-3xl font-bold tracking-tight text-text">
                  ${software.startingPrice}
                </span>
                <span className="text-sm text-muted">/month</span>
              </p>
              <Link
                href={compareHref}
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Compare
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-8">
          <section
            aria-labelledby="key-features-heading"
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            <h2
              id="key-features-heading"
              className="text-2xl font-bold tracking-tight text-text sm:text-3xl"
            >
              Key features
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {software.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-6 text-text"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="mt-1 h-4 w-4 shrink-0 text-primary"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <SoftwareListCard
              id="pros-heading"
              title="Pros"
              items={software.pros}
              tone="positive"
            />
            <SoftwareListCard
              id="cons-heading"
              title="Cons"
              items={software.cons}
              tone="neutral"
            />
          </div>

          <section
            aria-labelledby="quick-facts-heading"
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            <h2
              id="quick-facts-heading"
              className="text-2xl font-bold tracking-tight text-text sm:text-3xl"
            >
              Quick facts
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">
                  Quick facts about {software.name}
                </caption>
                <tbody className="divide-y divide-border">
                  <tr>
                    <th
                      scope="row"
                      className="w-1/2 py-3.5 pr-4 font-medium text-muted sm:w-1/3"
                    >
                      Category
                    </th>
                    <td className="py-3.5 text-text">{software.category}</td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="py-3.5 pr-4 font-medium text-muted"
                    >
                      Starting price
                    </th>
                    <td className="py-3.5 text-text">
                      ${software.startingPrice}/month
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="py-3.5 pr-4 font-medium text-muted"
                    >
                      Free trial
                    </th>
                    <td className="py-3.5 text-text">
                      {software.freeTrial ? "Yes" : "No"}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="py-3.5 pr-4 font-medium text-muted"
                    >
                      Works offline
                    </th>
                    <td className="py-3.5 text-text">
                      {software.worksOffline ? "Yes" : "No"}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="py-3.5 pr-4 font-medium text-muted"
                    >
                      Platforms
                    </th>
                    <td className="py-3.5 text-text">
                      {software.platforms.join(", ")}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="py-3.5 pr-4 font-medium text-muted"
                    >
                      Rating
                    </th>
                    <td className="py-3.5 text-text">
                      {software.rating.toFixed(1)} out of 5
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}

type SoftwareListCardProps = {
  id: string;
  title: string;
  items: Software["pros"];
  tone: "positive" | "neutral";
};

function SoftwareListCard({ id, title, items, tone }: SoftwareListCardProps) {
  const isPositive = tone === "positive";

  return (
    <section
      aria-labelledby={id}
      className="rounded-2xl border border-border bg-background p-6 sm:p-8"
    >
      <h2
        id={id}
        className="text-xl font-semibold tracking-tight text-text sm:text-2xl"
      >
        {title}
      </h2>
      <ul className="mt-5 flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-sm leading-6 text-text"
          >
            {isPositive ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="mt-1 h-4 w-4 shrink-0 text-primary"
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
                className="mt-1 h-4 w-4 shrink-0 text-muted"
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
    </section>
  );
}
