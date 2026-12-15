import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-3xl">
        Terms of Service
      </h1>
      <p className="mt-6 leading-relaxed text-[var(--muted)]">
        Placeholder for M1. Full Terms will be published before payment is
        enabled.
      </p>
    </main>
  );
}
