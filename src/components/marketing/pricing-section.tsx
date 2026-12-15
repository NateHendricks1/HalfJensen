import { StartCta } from "@/components/start-cta";

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="border-t border-[var(--border)] bg-[var(--surface)]/60"
    >
      <div className="mx-auto w-full max-w-5xl px-6 py-20">
        <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
          One draft. One price.
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-[var(--muted)]">
          Pay once before generation. No subscription. Exact launch price TBD —
          expect a one-time fee in the mid hundreds, not a retainer.
        </p>

        <div className="mt-10 grid gap-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <p className="font-[family-name:var(--font-display)] text-5xl tracking-tight text-[var(--accent)]">
              TBD
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              One-time · US prenup draft
            </p>
            <StartCta
              source="pricing"
              className="mt-8 inline-flex h-12 items-center justify-center bg-[var(--accent)] px-6 text-sm font-semibold text-white transition hover:opacity-90"
            />
          </div>

          <div className="space-y-6 text-[var(--muted)]">
            <div>
              <h3 className="font-semibold text-[var(--foreground)]">
                Included
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
                <li>Guided questionnaire for your US state</li>
                <li>Hybrid template + AI-assisted draft</li>
                <li>Inline editing and limited regenerations</li>
                <li>PDF and DOCX export</li>
                <li>Optional partner invite (later; never required)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-[var(--foreground)]">
                Not included
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
                <li>Legal advice or attorney representation</li>
                <li>Court filing, notarization, or e-sign marketplace</li>
                <li>Guaranteed enforceability or specific outcomes</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
