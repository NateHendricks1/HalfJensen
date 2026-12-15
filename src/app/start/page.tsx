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
        Next up: sign in and answer a short guided questionnaire. You can finish
        alone — pay once, generate your draft, and download PDF/DOCX without a
        partner account.
      </p>
      <p className="mt-6 border border-[var(--border)] bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--muted)]">
        HalfJensen is not a law firm and does not provide legal advice. Before
        signing, each party should consult independent counsel. Auth and the
        full questionnaire ship in the next milestones; this page confirms your
        intent to start.
      </p>
      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <Link
          href="/#pricing"
          className="font-medium text-[var(--accent)] hover:opacity-80"
        >
          See pricing
        </Link>
        <Link href="/disclaimer" className="text-[var(--muted)] hover:text-[var(--foreground)]">
          Read disclaimer
        </Link>
        <Link href="/" className="text-[var(--muted)] hover:text-[var(--foreground)]">
          ← Back home
        </Link>
      </div>
    </main>
  );
}
