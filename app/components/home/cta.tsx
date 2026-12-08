import Image from "next/image";
import Link from "next/link";
import Reveal from "./reveal";

export default function Cta() {
  return (
    <section className="shell pb-24 md:pb-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-20 text-center text-white md:py-28">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
            alt=""
            fill
            unoptimized
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-[clamp(2.25rem,5vw,4.5rem)] leading-[1] font-medium tracking-[-0.03em]">
              Your next place in SLO{" "}
              <span className="font-serif font-normal italic">is waiting.</span>
            </h2>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-medium text-ink transition-colors hover:bg-white/90">
                Create a free account
              </Link>
              <Link
                href="/subleasings"
                className="glass-dark inline-flex h-12 items-center justify-center rounded-full px-7 text-sm font-medium ring-1 ring-white/25 transition-colors hover:bg-white/15">
                Browse subleases
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
