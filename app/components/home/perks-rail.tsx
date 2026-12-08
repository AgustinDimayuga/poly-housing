import Image from "next/image";
import Link from "next/link";
import Reveal from "./reveal";

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

const perks = [
  { caption: "Bikeable to campus", tag: "Location", image: img("1449158743715-0a90ebb6d2d8") },
  { caption: "Quarter-length subleases", tag: "Subleases", image: img("1600210492486-724fe5c67fb0") },
  { caption: "Room for the whole group", tag: "Roommates", image: img("1600585154340-be6161a56a0c") },
  { caption: "Every cost up front", tag: "Pricing", image: img("1556912172-45b7abe8b7e1") },
  { caption: "Reviews from past tenants", tag: "Reviews", image: img("1586023492125-27b2c045efd7") },
  { caption: "Search by move-in date", tag: "Planning", image: img("1460317442991-0ec209397118") },
  { caption: "Owners who say yes to students", tag: "Eligibility", image: img("1611892440504-42a792e24d32") }
];

export default function PerksRail() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-white py-24 md:py-32">
      {/* faint street grid behind the heading */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[70%] opacity-[0.35] [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <Reveal className="shell relative text-center">
        <h2 className="mx-auto max-w-3xl text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] font-medium tracking-[-0.03em]">
          Get more out of your{" "}
          <span className="font-serif font-normal italic">first lease.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          From the first search to move-in day, every listing is built
          around how students actually rent: groups, quarters and budgets.
        </p>
        <Link
          href="/signup"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-7 text-sm font-medium text-white transition-colors hover:bg-ink-soft">
          Join now
        </Link>
      </Reveal>

      <div className="group relative mt-16 md:mt-20">
        <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused] md:gap-5">
          {[...perks, ...perks].map((p, i) => (
            <figure
              key={i}
              aria-hidden={i >= perks.length}
              className={`relative aspect-[3/4] w-60 shrink-0 overflow-hidden rounded-[1.75rem] bg-sand md:w-72 ${i % 2 ? "mt-10" : ""}`}>
              <Image
                src={p.image}
                alt=""
                fill
                unoptimized
                sizes="288px"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16 text-sm text-white">
                <span className="font-medium">{p.caption}</span>
                <span className="shrink-0 text-white/60">{p.tag}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
