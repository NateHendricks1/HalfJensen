import Link from "next/link";
import { LandBeacon } from "@/components/land-beacon";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-16 sm:py-24">
      <LandBeacon />
      <p className="mb-4 font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--foreground)] sm:text-6xl">
        HalfJensen
      </p>
      <h1 className="max-w-2xl font-[family-name:var(--font-display)] text-2xl leading-snug text-[var(--foreground)] sm:text-4xl">
        Put it in writing before life gets weird.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
        A guided prenup draft for your state — done in an afternoon, not a
        billing cycle.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Link
          href="/start"
          className="inline-flex h-12 items-center justify-center bg-[var(--accent)] px-6 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Start your prenup
        </Link>
        <p className="text-sm text-[var(--muted)]">
          US only · Draft only · Not legal advice
        </p>
      </div>
    </main>
  );
}
