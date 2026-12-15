import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-3xl">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Last updated: December 15, 2026</p>

      <div className="mt-8 space-y-8 leading-relaxed text-[var(--muted)]">
        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">1. Agreement</h2>
          <p>
            These Terms govern your use of the HalfJensen website and related
            services (“Service”). By creating an account, starting a
            questionnaire, or paying for a draft, you agree to these Terms and
            our{" "}
            <Link href="/privacy" className="text-[var(--accent)] underline-offset-2 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">2. Not a law firm</h2>
          <p>
            HalfJensen is a document-drafting software product. We do not
            practice law, form an attorney-client relationship, or provide legal
            advice. See our{" "}
            <Link href="/disclaimer" className="text-[var(--accent)] underline-offset-2 hover:underline">
              Disclaimer
            </Link>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">3. Eligibility</h2>
          <p>
            You must be at least 18 years old and able to form a binding
            contract. The Service is offered for US jurisdictions (50 states +
            DC) only at this time.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">4. Accounts &amp; single-player use</h2>
          <p>
            You are responsible for activity under your account. You may
            complete, purchase, generate, and download a draft as a single
            party. Optional partner collaboration features, if offered, do not
            change your responsibility for the accuracy of information you
            provide.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">5. Purchases &amp; entitlements</h2>
          <p>
            Paid features (including draft generation, regenerations, and
            exports) unlock after successful payment. Prices and regeneration
            quotas will be shown at checkout. Unless required by law or stated
            otherwise at purchase, fees are non-refundable once generation has
            begun. Final refund policy will be confirmed before public payment
            launch.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">6. Your content &amp; outputs</h2>
          <p>
            You retain ownership of information you submit. You grant us a
            limited license to process that information to operate the Service
            (including generating drafts). Draft outputs are provided “as is”
            for informational use. You are responsible for reviewing them and
            obtaining counsel before relying on them.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">7. Acceptable use</h2>
          <p>
            Do not misuse the Service, attempt unauthorized access, abuse
            generation quotas, upload unlawful content, or use the Service to
            conceal assets, coerce a partner, or commit fraud. We may suspend
            accounts that violate these Terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">8. Disclaimers &amp; liability</h2>
          <p>
            The Service is provided without warranties of any kind to the
            fullest extent permitted by law. We do not warrant uninterrupted
            availability, error-free drafts, or legal outcomes. To the fullest
            extent permitted by law, HalfJensen’s total liability arising from
            the Service is limited to the amounts you paid us in the twelve
            months before the claim.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">9. Changes</h2>
          <p>
            We may update these Terms. Material changes will be posted on this
            page with an updated date. Continued use after changes become
            effective constitutes acceptance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--foreground)]">10. Contact</h2>
          <p>
            Questions about these Terms: use the contact email published on the
            site when available, or open an issue in the project repository
            during early development.
          </p>
        </section>
      </div>
    </main>
  );
}
