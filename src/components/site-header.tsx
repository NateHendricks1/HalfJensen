import Link from "next/link";
import { StartCta } from "@/components/start-cta";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-xl tracking-tight text-[var(--foreground)]"
        >
          HalfJensen
        </Link>
        <nav className="flex items-center gap-5 text-sm text-[var(--muted)]">
          <Link href="/#pricing" className="hidden hover:text-[var(--foreground)] sm:inline">
            Pricing
          </Link>
          <Link href="/#faq" className="hidden hover:text-[var(--foreground)] sm:inline">
            FAQ
          </Link>
          <StartCta
            source="header"
            className="font-medium text-[var(--accent)] hover:opacity-80"
          />
        </nav>
      </div>
    </header>
  );
}
