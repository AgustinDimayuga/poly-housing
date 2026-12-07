import Reveal from "./reveal";

const lines = [
  { label: "Base rent", amount: "$3,600" },
  { label: "Water, sewer & trash", amount: "Included" },
  { label: "Electricity & gas", amount: "~$130" },
  { label: "Internet", amount: "~$60" }
];

export default function Costs() {
  return (
    <section className="relative overflow-hidden bg-forest py-24 text-white md:py-32">
      {/* diagonal street-map texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(35deg,white_0_1px,transparent_1px_46px),repeating-linear-gradient(-55deg,white_0_1px,transparent_1px_92px)]"
      />
      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1fr_auto_1fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow mb-5 text-white/50">Transparent pricing</p>
          <h2 className="text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.02] font-medium tracking-[-0.03em]">
            Know what
            <br />
            you&apos;ll{" "}
            <span className="font-serif font-normal text-accent italic">
              really
            </span>{" "}
            pay.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto w-full max-w-[340px]">
          <div className="relative rounded-[2.5rem] bg-white/10 p-2.5 ring-1 ring-white/15">
            <div className="rounded-[2rem] bg-paper p-6 text-ink">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Cedar House</p>
                <span className="rounded-full bg-sand px-2.5 py-1 text-[11px] font-medium">
                  3 bd · 2 ba
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">1248 Cedar St · Anholm</p>

              <dl className="mt-6 space-y-3 text-sm">
                {lines.map((l) => (
                  <div key={l.label} className="flex justify-between gap-4">
                    <dt className="text-muted">{l.label}</dt>
                    <dd className="font-medium">{l.amount}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 rounded-2xl bg-ink p-4 text-white">
                <p className="text-[11px] tracking-wider text-white/60 uppercase">
                  Est. monthly total
                </p>
                <p className="mt-1 text-3xl font-medium tracking-tight">
                  $3,790
                </p>
                <p className="mt-1 text-xs text-white/60">
                  ≈ $1,263 each with 3 roommates
                </p>
              </div>
            </div>

            <div className="absolute top-24 -left-6 max-w-[200px] rounded-2xl rounded-bl-md bg-brand px-4 py-3 text-sm shadow-xl sm:-left-16">
              Is water included in rent?
            </div>
            <div className="absolute -right-4 bottom-28 max-w-[180px] rounded-2xl rounded-br-md bg-white px-4 py-3 text-sm text-ink shadow-xl sm:-right-14">
              Yes. Water, sewer &amp; trash.
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="max-w-sm text-lg leading-relaxed text-white/70">
            Every listing breaks down rent, utilities, deposits and fees,
            so you and your roommates can split the bill before you sign,
            not after.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-white/80">
            {["Utilities estimated per home", "Deposits & application fees listed", "Per-roommate split at a glance"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-accent" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
