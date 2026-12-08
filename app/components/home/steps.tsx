import Reveal from "./reveal";

const steps = [
  {
    title: "Search by move-in date",
    body: "Filter by budget, bedrooms and the quarter you need, not just what's open today."
  },
  {
    title: "Compare with your group",
    body: "See the full monthly cost, past-tenant reviews and photos of every room in one place."
  },
  {
    title: "Reach out directly",
    body: "Message owners, realtors and students without a middleman, then apply when you're ready."
  }
];

export default function Steps() {
  return (
    <section className="shell py-24 md:py-36">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 className="max-w-xl text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] font-medium tracking-[-0.03em]">
          Three steps to your{" "}
          <span className="font-serif font-normal italic">next key.</span>
        </h2>
        <p className="max-w-sm text-muted">
          Most students start looking two quarters ahead. Here&apos;s how
          Poly Housing keeps it simple.
        </p>
      </Reveal>

      <ol className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.1} className="surface flex h-full flex-col p-8">
              <span className="font-serif text-6xl text-brand italic">
                0{i + 1}
              </span>
              <h3 className="mt-10 text-xl font-medium tracking-tight">
                {s.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
