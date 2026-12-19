import { Suspense } from "react";
import CheckupMatchCard from "@/components/CheckupMatchCard";
import {
  CHECKUP_PLATFORMS,
  scoreSoftware,
  type CheckupAnswers,
  type CheckupPlatform,
} from "@/lib/checkup";

type CheckupPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const NEED_OPTIONS: Array<{ value: string; label: string }> = [
  { value: "inventory", label: "Inventory" },
  { value: "barcode", label: "Barcode" },
  { value: "printer", label: "Printer" },
  { value: "reports", label: "Reports" },
];

// Query parameters the GET form submits; their presence means the form
// has been submitted and results should be shown.
const SUBMITTED_PARAM_KEYS = ["budget", "offline", "trial", "platform", "needs"];

export default function CheckupPage({ searchParams }: CheckupPageProps) {
  return (
    <main className="flex flex-1 flex-col">
      <Suspense fallback={<CheckupFallback />}>
        <CheckupContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

function CheckupFallback() {
  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
          POS Check-up
        </h1>
        <p className="mt-6 text-muted">Loading check-up...</p>
      </div>
    </section>
  );
}

function getSingleValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function getMultiValue(value: string | string[] | undefined): string[] {
  const values = Array.isArray(value) ? value : value ? [value] : [];

  return values.map((entry) => entry.trim()).filter(Boolean);
}

function parseBudget(value: string): number | undefined {
  const normalized = value.trim();

  if (!normalized) {
    return undefined;
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function resolvePlatform(value: string): CheckupPlatform | "" {
  return (CHECKUP_PLATFORMS as readonly string[]).includes(value)
    ? (value as CheckupPlatform)
    : "";
}

async function CheckupContent({ searchParams }: CheckupPageProps) {
  const params = await searchParams;
  const submitted = SUBMITTED_PARAM_KEYS.some((key) => key in params);

  const budget = parseBudget(getSingleValue(params.budget));
  const needsOffline = getSingleValue(params.offline) === "1";
  const wantsFreeTrial = getSingleValue(params.trial) === "1";
  const platform = resolvePlatform(getSingleValue(params.platform));
  const needs = getMultiValue(params.needs);

  const answers: CheckupAnswers = {
    maxBudget: budget,
    needsOffline,
    wantsFreeTrial,
    platform,
    needs,
  };
  const matches = submitted ? scoreSoftware(answers) : [];

  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
            POS Check-up
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Answer a few quick questions about your budget and must-haves, and
            we will rank the POS systems that fit your business.
          </p>

          <form
            action="/checkup"
            method="get"
            className="mt-8 rounded-2xl border border-border bg-background p-4 sm:p-5"
          >
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="checkup-budget"
                  className="text-sm font-medium text-text"
                >
                  Monthly budget (USD)
                </label>
                <input
                  id="checkup-budget"
                  type="number"
                  name="budget"
                  min="0"
                  step="1"
                  defaultValue={budget ?? ""}
                  placeholder="e.g. 75"
                  className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-text placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="checkup-platform"
                  className="text-sm font-medium text-text"
                >
                  Platform
                </label>
                <select
                  id="checkup-platform"
                  name="platform"
                  defaultValue={platform}
                  className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Any</option>
                  {CHECKUP_PLATFORMS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div role="group" aria-labelledby="checkup-requirements-label">
                <p
                  id="checkup-requirements-label"
                  className="text-sm font-medium text-text"
                >
                  Requirements
                </p>
                <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
                  <label className="inline-flex items-center gap-2 text-sm font-medium text-text">
                    <input
                      type="checkbox"
                      name="offline"
                      value="1"
                      defaultChecked={needsOffline}
                      className="h-4 w-4 rounded border-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    />
                    I need it to work offline
                  </label>
                  <label className="inline-flex items-center gap-2 text-sm font-medium text-text">
                    <input
                      type="checkbox"
                      name="trial"
                      value="1"
                      defaultChecked={wantsFreeTrial}
                      className="h-4 w-4 rounded border-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    />
                    I want a free trial
                  </label>
                </div>
              </div>

              <div role="group" aria-labelledby="checkup-needs-label">
                <p
                  id="checkup-needs-label"
                  className="text-sm font-medium text-text"
                >
                  Features you need
                </p>
                <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2">
                  {NEED_OPTIONS.map((option) => (
                    <label
                      key={option.value}
                      className="inline-flex items-center gap-2 text-sm font-medium text-text"
                    >
                      <input
                        type="checkbox"
                        name="needs"
                        value={option.value}
                        defaultChecked={needs.includes(option.value)}
                        className="h-4 w-4 rounded border-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
                >
                  Get my matches
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {submitted && (
        <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold tracking-tight text-text">
              Your top matches
            </h2>
            <p className="text-sm leading-6 text-muted">
              Ranked from best fit to weakest fit based on your answers.
            </p>
          </div>

          {matches.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {matches.map((match, index) => (
                <CheckupMatchCard
                  key={match.software.id}
                  match={match}
                  rank={index}
                />
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm leading-6 text-muted">
              No matches to show yet. Adjust your answers and try again.
            </p>
          )}
        </section>
      )}
    </>
  );
}
