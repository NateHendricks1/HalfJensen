import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-xl tracking-tight text-[var(--foreground)]"
        >
          HalfJensen
        </Link>
        <Link
          href="/start"
          className="text-sm font-medium text-[var(--accent)] hover:opacity-80"
        >
          Start your prenup
        </Link>
      </div>
    </header>
  );
}
