export default function Loading() {
  return (
    <main className="flex flex-1 flex-col">
      <section
        role="status"
        className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8"
      >
        <span
          aria-hidden="true"
          className="h-6 w-6 rounded-full border-2 border-primary/30 border-t-primary motion-safe:animate-spin"
        />
        <p className="mt-4 text-base text-muted">Loading...</p>
        <span className="sr-only">Loading page content, please wait.</span>
      </section>
    </main>
  );
}
