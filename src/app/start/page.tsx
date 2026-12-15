import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Start",
};

export default function StartPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
        Start your prenup
      </h1>
      <p className="mt-4 leading-relaxed text-[var(--muted)]">
        Auth and the questionnaire land in the next milestones. You&apos;ll
        answer guided questions alone (single-player), pay once, then generate
        and download a draft — no partner account required.
      </p>
      <p className="mt-6 rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--muted)]">
        HalfJensen is not a law firm and does not provide legal advice. Before
        signing, each party should consult independent counsel.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block text-sm font-medium text-[var(--accent)] hover:opacity-80"
      >
        ← Back home
      </Link>
    </main>
  );
}
