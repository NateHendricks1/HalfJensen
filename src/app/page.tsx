import { LandBeacon } from "@/components/land-beacon";
import { ComparisonSection } from "@/components/marketing/comparison-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { PricingSection } from "@/components/marketing/pricing-section";
import { StartCta } from "@/components/start-cta";

export default function Home() {
  return (
    <>
      <LandBeacon />

      <section className="relative isolate min-h-[calc(100svh-4.25rem)] overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,#cfe8df_0%,transparent_50%),radial-gradient(ellipse_at_90%_20%,#e8e0d2_0%,transparent_45%),linear-gradient(180deg,transparent_60%,var(--background)_100%)]" />
          <div className="absolute -right-16 top-16 h-[28rem] w-[22rem] rotate-6 border border-[var(--border)] bg-[var(--surface)]/70 shadow-[0_40px_80px_-40px_rgba(28,25,20,0.35)] sm:right-[8%] sm:w-[26rem]">
            <div className="space-y-3 p-8 opacity-40">
              <div className="h-2 w-1/3 bg-[var(--foreground)]/20" />
              <div className="h-2 w-full bg-[var(--foreground)]/10" />
              <div className="h-2 w-5/6 bg-[var(--foreground)]/10" />
              <div className="h-2 w-full bg-[var(--foreground)]/10" />
              <div className="mt-8 h-2 w-2/3 bg-[var(--accent)]/25" />
              <div className="h-2 w-full bg-[var(--foreground)]/10" />
              <div className="h-2 w-4/5 bg-[var(--foreground)]/10" />
            </div>
          </div>
        </div>

        <div className="mx-auto flex min-h-[calc(100svh-4.25rem)] w-full max-w-5xl flex-col justify-center px-6 py-16 sm:py-20">
          <p className="font-[family-name:var(--font-display)] text-5xl tracking-tight text-[var(--foreground)] sm:text-7xl">
            HalfJensen
          </p>
          <h1 className="mt-6 max-w-2xl font-[family-name:var(--font-display)] text-2xl leading-snug text-[var(--foreground)] sm:text-4xl">
            Put it in writing before life gets weird.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
            A guided prenup draft for your state — done in an afternoon, not a
            billing cycle.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <StartCta
              source="hero"
              className="inline-flex h-12 items-center justify-center bg-[var(--accent)] px-6 text-sm font-semibold text-white transition hover:opacity-90"
            />
            <p className="text-sm text-[var(--muted)]">
              US only · Draft only · Not legal advice
            </p>
          </div>
        </div>
      </section>

      <PricingSection />
      <ComparisonSection />
      <FaqSection />

      <section className="border-t border-[var(--border)]">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-6 px-6 py-20 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
              Prenups before the plot twist.
            </h2>
            <p className="mt-2 max-w-xl text-[var(--muted)]">
              Start alone whenever you&apos;re ready. Partner accounts are
              optional — never a gate.
            </p>
          </div>
          <StartCta
            source="footer_cta"
            className="inline-flex h-12 shrink-0 items-center justify-center bg-[var(--accent)] px-6 text-sm font-semibold text-white transition hover:opacity-90"
          />
        </div>
      </section>
    </>
  );
}
