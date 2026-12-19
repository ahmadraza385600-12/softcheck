import { cacheLife } from "next/cache";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Software", href: "/software" },
  { label: "Compare", href: "/compare" },
  { label: "Check-up", href: "/checkup" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-primary transition-colors hover:text-primary-hover"
            >
              SoftCheck
            </Link>
            <p className="mt-2 text-sm text-muted">
              Clear POS software reviews and comparisons for smarter business
              decisions.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <p className="text-sm text-muted">
            &copy; {currentYear} SoftCheck. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
