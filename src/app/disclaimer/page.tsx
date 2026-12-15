import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer",
};

export default function DisclaimerPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-3xl">
        Disclaimer
      </h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Last updated: December 15, 2026</p>

      <div className="mt-8 space-y-5 leading-relaxed text-[var(--muted)]">
        <p>
          HalfJensen provides software that helps you assemble an informational
          draft prenuptial (or, later, postnuptial) agreement based on your
          questionnaire answers and jurisdiction content packs. We are not a
          law firm, attorney, bar association, or licensed legal service.
        </p>
        <p>
          <strong className="font-semibold text-[var(--foreground)]">
            Nothing on this site is legal advice.
          </strong>{" "}
          Do not treat generated text, plain-language summaries, checklists, or
          educational pages as advice about your rights, duties, or likelihood
          of enforceability.
        </p>
        <p>
          Enforceability of any agreement depends on many factors outside our
          control, including jurisdiction, full and fair financial disclosure,
          substantive fairness, timing relative to the wedding or marriage,
          capacity, absence of coercion, and signing/notarization formalities.
          We do not guarantee that any court will accept a document produced
          with HalfJensen, or any particular financial outcome.
        </p>
        <p>
          We strongly recommend that{" "}
          <strong className="font-semibold text-[var(--foreground)]">
            each party obtain independent legal counsel
          </strong>{" "}
          before signing. A single-party download does not mean the other party
          should skip counsel.
        </p>
        <p>
          If you describe situations involving coercion, hidden assets, or
          criminal activity, we may refuse to generate or continue assisting.
        </p>
        <p>
          By using HalfJensen, you acknowledge this disclaimer and our{" "}
          <Link href="/terms" className="text-[var(--accent)] underline-offset-2 hover:underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-[var(--accent)] underline-offset-2 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
