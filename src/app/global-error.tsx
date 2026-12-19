"use client";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

// This component replaces the root layout, so Tailwind and globals.css are
// not available. Colors mirror the theme tokens in globals.css with fallbacks.
export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem 1rem",
          backgroundColor: "var(--color-background, #ffffff)",
          color: "var(--color-text, #1f2937)",
          fontFamily:
            "var(--font-inter, ui-sans-serif, system-ui, sans-serif)",
          lineHeight: 1.6,
          textAlign: "center",
        }}
      >
        <main style={{ maxWidth: "28rem" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "1.875rem",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Something went wrong
          </h1>
          <button
            type="button"
            onClick={reset}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "1.5rem",
              padding: "0.75rem 1.5rem",
              borderRadius: "9999px",
              border: "none",
              backgroundColor: "var(--color-primary, #2563eb)",
              color: "var(--color-background, #ffffff)",
              fontSize: "0.875rem",
              fontWeight: 600,
              fontFamily: "inherit",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
