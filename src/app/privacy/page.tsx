import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-3xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Last updated: December 15, 2026</p>

      <div className="mt-8 space-y-8 leading-relaxed text-[var(--muted)]">
        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">1. Overview</h2>
          <p>
            This Policy explains how HalfJensen collects, uses, and shares
            information when you use our website and drafting tools. We do{" "}
            <strong className="font-semibold text-[var(--foreground)]">
              not sell personal questionnaire data
            </strong>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">2. Information we collect</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="text-[var(--foreground)]">Account data</span> —
              email address and authentication identifiers (magic link / OAuth).
            </li>
            <li>
              <span className="text-[var(--foreground)]">Questionnaire &amp; draft data</span>{" "}
              — names, jurisdiction, asset/debt preferences, and generated draft
              content you create.
            </li>
            <li>
              <span className="text-[var(--foreground)]">Payment data</span> —
              processed by Stripe; we receive confirmation and entitlement
              metadata, not full card numbers.
            </li>
            <li>
              <span className="text-[var(--foreground)]">Usage data</span> —
              basic analytics events (e.g. land, start, pay, generate, download)
              and diagnostic logs.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">3. How we use information</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Provide, secure, and improve the Service</li>
            <li>Generate and store drafts you request</li>
            <li>Process payments and enforce entitlements</li>
            <li>Communicate about your account or material product changes</li>
            <li>Comply with law and prevent abuse</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">4. Sharing</h2>
          <p>
            We share data with processors that help us run the Service (hosting,
            database, auth, payments, AI providers for constrained drafting,
            analytics if enabled). They may only process data on our
            instructions. We may disclose information if required by law or to
            protect rights and safety.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">5. Security</h2>
          <p>
            We use TLS in transit and encrypt data at rest with our hosting and
            database providers. No method of transmission or storage is 100%
            secure.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">6. Retention &amp; your choices</h2>
          <p>
            We retain account and draft data while your account is active and as
            needed for legal, security, and accounting purposes. You may request
            export or deletion of personal data (subject to legal retention
            needs). Contact us via the channel listed on the site when
            available.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">7. Children</h2>
          <p>
            The Service is not directed to children under 18. We do not
            knowingly collect their personal information.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">8. Changes</h2>
          <p>
            We may update this Policy and will post the revised version with a
            new date. See also our{" "}
            <Link href="/terms" className="text-[var(--accent)] underline-offset-2 hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/disclaimer" className="text-[var(--accent)] underline-offset-2 hover:underline">
              Disclaimer
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
