import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-3xl">
        Privacy Policy
      </h1>
      <p className="mt-6 leading-relaxed text-[var(--muted)]">
        Placeholder for M1. We will not sell personal questionnaire data. Full
        Privacy Policy will ship before payment is enabled.
      </p>
    </main>
  );
}
