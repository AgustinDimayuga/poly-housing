type PricingItem = {
  label: string;
  amount: string;
};

export type ListingPricingProps = {
  rentLabel: string;
  baseRent: string;
  availability: string;
  estimatedMonthlyTotal: string;
  estimateDescription: string;
  includedCosts: PricingItem[];
  separateCosts: PricingItem[];
  fees: PricingItem[];
  note?: string;
};

export default function ListingPricing({
  rentLabel,
  baseRent,
  availability,
  estimatedMonthlyTotal,
  estimateDescription,
  includedCosts,
  separateCosts,
  fees,
  note
}: ListingPricingProps) {
  return (
    <section
      aria-labelledby="listing-pricing-title"
<<<<<<< HEAD
      className="rounded-2xl border border-border-inputs bg-white p-6 text-signup-title-green">
      <h2
        id="listing-pricing-title"
        className="text-xl font-bold">
=======
      className="surface p-6 md:p-8">
      <h2
        id="listing-pricing-title"
        className="text-2xl font-medium tracking-tight">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
        Know what you’ll pay
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
<<<<<<< HEAD
          <p className="text-xs uppercase text-under-input">
            {rentLabel}
          </p>
          <p className="mt-3 text-3xl font-bold">{baseRent}</p>
          <p className="mt-4 text-sm font-semibold">
            {availability}
          </p>
        </div>
        <div className="rounded-xl bg-mini-labels p-5">
          <p className="text-xs uppercase">
            Estimated monthly total
          </p>
          <p className="mt-3 text-3xl font-bold">
            {estimatedMonthlyTotal}
          </p>
          <p className="mt-3 text-sm">{estimateDescription}</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-border-inputs pt-6 md:grid-cols-2">
=======
          <p className="eyebrow text-muted">
            {rentLabel}
          </p>
          <p className="mt-3 text-4xl font-medium tracking-tight">{baseRent}</p>
          <p className="mt-4 inline-flex rounded-full bg-sand px-3 py-1 text-sm font-medium">
            {availability}
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-forest p-6 text-white">
          <p className="eyebrow text-white/60">
            Estimated monthly total
          </p>
          <p className="mt-3 text-4xl font-medium tracking-tight">
            {estimatedMonthlyTotal}
          </p>
          <p className="mt-3 text-sm text-white/65">{estimateDescription}</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-line pt-6 md:grid-cols-2">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
        <div>
          <h3 className="text-sm font-semibold">
            Included in rent
          </h3>
          <dl className="mt-3 space-y-3 text-sm">
            {includedCosts.map(({ label, amount }) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4">
                <dt>{label}</dt>
                <dd className="shrink-0 text-right font-semibold">
                  {amount}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="text-sm font-semibold">
            Paid separately by residents
          </h3>
          <dl className="mt-3 space-y-3 text-sm">
            {separateCosts.map(({ label, amount }) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4">
                <dt>{label}</dt>
                <dd className="shrink-0 text-right font-semibold">
                  {amount}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {fees.length > 0 && (
<<<<<<< HEAD
        <dl className="mt-6 space-y-5 border-t border-border-inputs pt-6 text-sm">
=======
        <dl className="mt-6 space-y-4 border-t border-line pt-6 text-sm">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
          {fees.map(({ label, amount }) => (
            <div
              key={label}
              className="flex items-baseline justify-between gap-4">
              <dt>{label}</dt>
              <dd className="text-right font-semibold">
                {amount}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {note && (
<<<<<<< HEAD
        <p className="mt-6 text-xs leading-relaxed text-under-input">
=======
        <p className="mt-6 text-xs leading-relaxed text-muted">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
          {note}
        </p>
      )}
    </section>
  );
}
