const faqs = [
  {
    q: "Is this legal advice?",
    a: "No. HalfJensen is not a law firm and does not provide legal advice. You get an informational draft tailored to your answers and jurisdiction framing. Each party should consult independent counsel before signing.",
  },
  {
    q: "Which jurisdictions do you support?",
    a: "MVP covers all 50 US states and DC. Canada is not supported at launch.",
  },
  {
    q: "How long does it take?",
    a: "Most couples can finish the questionnaire and review a draft in one sitting. Generation is designed to complete in under a minute once you pay.",
  },
  {
    q: "Can I edit the agreement?",
    a: "Yes. Review clause by clause, edit inline, and regenerate from updated answers within your purchase quota. Export as PDF and DOCX.",
  },
  {
    q: "Do both partners need accounts?",
    a: "No. You can complete, pay, generate, and download alone. Partner invite is optional later and never blocks download. We still recommend independent counsel for each party before signing.",
  },
  {
    q: "Is my data secure? Do you sell it?",
    a: "Data is encrypted in transit (TLS) and at rest once storage is fully wired. We do not sell personal questionnaire data. See Privacy for retention and deletion.",
  },
  {
    q: "Will a court accept this?",
    a: "We do not guarantee enforceability or court acceptance. That depends on jurisdiction, disclosure, fairness, timing, and formalities — another reason independent counsel matters.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="border-t border-[var(--border)] bg-[var(--surface)]/60">
      <div className="mx-auto w-full max-w-5xl px-6 py-20">
        <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
          FAQ
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-[var(--muted)]">
          Straight answers. No fake lawyer vibes.
        </p>

        <dl className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {faqs.map((item) => (
            <div key={item.q} className="grid gap-3 py-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
              <dt className="font-semibold text-[var(--foreground)]">{item.q}</dt>
              <dd className="leading-relaxed text-[var(--muted)]">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
