import type { Metadata } from "next";
import Link from "next/link";
import Button from "../components/button";
import Footer from "../components/browse-listings/footer";
import Icon from "../components/browse-listings/icon-glyph";
import SubleaseCard from "../components/subleasings/sublease-card";
import SubleaseFilters from "../components/subleasings/sublease-filters";
import { subleases } from "../components/subleasings/data";

export const metadata: Metadata = {
  title: "Student subleases in SLO | PolyHousing",
  description:
    "Explore student-posted rooms and homes in San Luis Obispo for the quarter or summer."
};

export default function SubleasingsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="shell pt-10 pb-24 md:pt-16">
        <section
          aria-labelledby="subleases-title"
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4 text-brand">Student to student</p>
            <h1
              id="subleases-title"
              className="max-w-3xl text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1] font-medium tracking-[-0.035em]">
              A place for the quarter.{" "}
              <span className="font-serif font-normal italic">Or the summer.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              Explore student-posted rooms and homes with clear
              start and end dates.
            </p>
          </div>
          <Link
            href="/posting"
            className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink-soft md:self-auto">
            <Icon name="plus" className="size-4" />
            Post a sublease
          </Link>
        </section>
        <SubleaseFilters />
        <section
          aria-labelledby="opportunities-title"
          className="mt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2
              id="opportunities-title"
              className="text-xl font-medium tracking-tight">
              18 student-posted opportunities
            </h2>
            <button
              type="button"
              className="flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm ring-1 ring-line ring-inset">
              Sort: Recently posted
              <Icon name="chevron" className="size-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-5 min-[600px]:grid-cols-2 lg:grid-cols-3">
            {subleases.map((sublease) => (
              <SubleaseCard
                key={sublease.id}
                sublease={sublease}
              />
            ))}
          </div>
        </section>
        <aside
          aria-label="Sublease reminder"
          className="mt-10 flex flex-col gap-5 rounded-[1.75rem] bg-forest p-6 text-white sm:flex-row sm:items-center sm:justify-between md:p-8">
          <p className="flex items-start gap-4 text-sm leading-relaxed text-white/80 sm:items-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="size-6 shrink-0 text-accent">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v6m0-10v1" />
            </svg>
            Before committing, confirm dates, costs and the
            original lease’s sublease policy. Landlord approval
            may be required.
          </p>
          <button
            type="button"
            className="h-11 shrink-0 rounded-full bg-white px-5 text-sm font-medium text-ink transition-colors hover:bg-white/90">
            Sublease checklist
          </button>
        </aside>
        <div className="mt-10 flex justify-center">
          <Button variant="white">Load more subleases</Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
