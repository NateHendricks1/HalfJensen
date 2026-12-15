const rows = [
  {
    label: "Typical cost",
    traditional: "$2,500–$10,000+",
    halfjensen: "One-time draft fee (TBD)",
  },
  {
    label: "Timeline",
    traditional: "Weeks of back-and-forth",
    halfjensen: "Aim for one sitting",
  },
  {
    label: "Starting point",
    traditional: "Blank engagement letter",
    halfjensen: "Guided answers → editable draft",
  },
  {
    label: "Revisions",
    traditional: "Billable rounds",
    halfjensen: "Inline edit + regen quota",
  },
  {
    label: "What you walk away with",
    traditional: "Counsel-ready agreement",
    halfjensen: "Solid first draft to take to counsel",
  },
];

export function ComparisonSection() {
  return (
    <section id="compare" className="border-t border-[var(--border)]">
      <div className="mx-auto w-full max-w-5xl px-6 py-20">
        <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
          Quicker than a retainer. Smarter than a blank template.
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-[var(--muted)]">
          HalfJensen is a drafting tool — not a substitute for independent
          lawyers when you&apos;re ready to sign.
        </p>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="py-3 pr-4 font-semibold text-[var(--foreground)]">
                  &nbsp;
                </th>
                <th className="py-3 pr-4 font-semibold text-[var(--muted)]">
                  Traditional lawyer path
                </th>
                <th className="py-3 font-semibold text-[var(--accent)]">
                  HalfJensen
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-[var(--border)]">
                  <th className="py-4 pr-4 align-top font-medium text-[var(--foreground)]">
                    {row.label}
                  </th>
                  <td className="py-4 pr-4 align-top text-[var(--muted)]">
                    {row.traditional}
                  </td>
                  <td className="py-4 align-top text-[var(--foreground)]">
                    {row.halfjensen}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
