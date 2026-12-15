import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
};

export default function DisclaimerPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16 prose-legal">
      <h1 className="font-[family-name:var(--font-display)] text-3xl">
        Disclaimer
      </h1>
      <div className="mt-6 space-y-4 leading-relaxed text-[var(--muted)]">
        <p>
          HalfJensen provides software that helps you assemble an informational
          draft prenuptial agreement. We are not a law firm, attorney, or
          licensed legal service. Nothing on this site is legal advice.
        </p>
        <p>
          Enforceability of any agreement depends on many factors, including
          jurisdiction, full financial disclosure, fairness, timing relative to
          the wedding, and signing/notarization formalities. Outcomes are not
          guaranteed.
        </p>
        <p>
          We strongly recommend that each party obtain independent legal counsel
          before signing.
        </p>
      </div>
    </main>
  );
}
