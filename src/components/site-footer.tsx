import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-[var(--muted)]">
        <p className="max-w-3xl leading-relaxed">
          HalfJensen provides informational document drafts only. We are not a
          law firm and do not provide legal advice. Prenuptial agreements should
          be reviewed by independent counsel for each party before signing.
          Enforceability depends on jurisdiction, disclosure, fairness, timing,
          and formalities.
        </p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/disclaimer" className="hover:text-[var(--foreground)]">
            Disclaimer
          </Link>
          <Link href="/terms" className="hover:text-[var(--foreground)]">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-[var(--foreground)]">
            Privacy
          </Link>
        </nav>
        <p className="text-xs">© 2026 HalfJensen</p>
      </div>
    </footer>
  );
}
