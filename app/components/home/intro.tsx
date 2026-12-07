import Image from "next/image";
import Link from "next/link";
import Icon from "../browse-listings/icon-glyph";
import Reveal from "./reveal";

const paths = [
  {
    title: "Homes & apartments",
    body: "Year-long leases from owners and realtors who welcome student applicants, with the full cost listed up front.",
    href: "/listings",
    cta: "Browse homes",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1400&q=80",
    alt: "Single-story house with a front lawn"
  },
  {
    title: "Subleases",
    body: "Rooms posted by other students for a quarter, a summer or a semester abroad, with clear start and end dates.",
    href: "/subleasings",
    cta: "Browse subleases",
    image:
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1400&q=80",
    alt: "Bright bedroom with neutral bedding"
  }
];

export default function Intro() {
  return (
    <section className="shell py-24 md:py-36">
      <Reveal className="grid gap-8 md:grid-cols-2 md:gap-16">
        <h2 className="text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] font-medium tracking-[-0.03em]">
          Finding a place near campus shouldn&apos;t feel like a{" "}
          <span className="font-serif font-normal text-brand italic">
            second major.
          </span>
        </h2>
        <div className="flex flex-col justify-end gap-6 md:pb-2">
          <p className="text-lg leading-relaxed text-muted">
            Poly Housing is built by Cal Poly students to make the San
            Luis Obispo housing search simpler. Browse student-friendly
            homes, find quarter-length subleases and connect directly with
            owners, realtors and other students.
          </p>
          <p className="eyebrow text-ink/50">About Poly Housing</p>
        </div>
      </Reveal>

      <div className="mt-16 grid gap-5 md:mt-24 md:grid-cols-2">
        {paths.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <Link
              href={p.href}
              className="group block overflow-hidden rounded-[2rem] bg-sand">
              <div className="p-7 md:p-10">
                <div className="flex items-start justify-between gap-6">
                  <h3 className="text-3xl font-medium tracking-tight md:text-4xl">
                    {p.title}
                  </h3>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:-rotate-45">
                    <Icon name="arrow" className="size-5" />
                  </span>
                </div>
                <p className="mt-4 max-w-md leading-relaxed text-muted">
                  {p.body}
                </p>
              </div>
              <div className="relative mx-3 mb-3 aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-sm font-medium">
                  {p.cta}
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
