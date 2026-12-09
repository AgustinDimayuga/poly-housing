import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/browse-listings/footer";
import Icon from "../components/browse-listings/icon-glyph";
import PaginationNav from "../components/browse-listings/pagination-nav";
import SearchBar from "../components/browse-listings/search-bar";
import SortSelect from "../components/browse-listings/sort-select";
import SubleaseCard from "../components/subleasings/sublease-card";
import SubleasePreferences from "../components/subleasings/sublease-preferences";
import { getSavedListings } from "../saved/listings";
import { requireUser } from "../shared/auth";
import { getSubleases, type SubleaseSort } from "./subleases";
import { findTerm } from "./terms";

export const metadata: Metadata = {
  title: "Student subleases in SLO | PolyHousing",
  description:
    "Explore student-posted rooms and homes in San Luis Obispo for the quarter or summer."
};

type SearchParams = Promise<{
  home_type?: string;
  max_price?: string;
  bedrooms?: string;
  term?: string;
  furnished?: string;
  amenities?: string | string[];
  search?: string;
  sort?: string;
  page?: string;
}>;

const SORTS: SubleaseSort[] = [
  "recent",
  "price_asc",
  "price_desc",
  "move_in"
];

const PAGE_SIZE = 12;

export default async function SubleasingsPage({
  searchParams
}: {
  searchParams: SearchParams;
}) {
  await requireUser(); // logged-out users get sent to /login
  const sp = await searchParams;
  const homeType: "room" | "entire" | undefined =
    sp.home_type === "room" || sp.home_type === "entire"
      ? sp.home_type
      : undefined;
  const term = findTerm(sp.term);
  const sort = SORTS.includes(sp.sort as SubleaseSort)
    ? (sp.sort as SubleaseSort)
    : "recent";
  const selectedAmenities = sp.amenities
    ? Array.isArray(sp.amenities)
      ? sp.amenities
      : [sp.amenities]
    : [];

  const baseFilters = {
    maxPrice: sp.max_price ? Number(sp.max_price) : undefined,
    homeType,
    bedrooms: sp.bedrooms ? Number(sp.bedrooms) : undefined,
    furnished: sp.furnished === "yes",
    termStart: term?.start,
    termEnd: term?.end,
    amenities: selectedAmenities,
    search: sp.search ?? "",
    sort
  };

  // clamp so ?page=999 or ?page=abc doesn't break anything
  const requestedPage = Number(sp.page);
  const initialPage =
    Number.isInteger(requestedPage) && requestedPage >= 1
      ? requestedPage
      : 1;

  const [{ items, total }, savedListings] = await Promise.all([
    getSubleases({
      ...baseFilters,
      page: initialPage,
      pageSize: PAGE_SIZE
    }),
    getSavedListings()
  ]);
  const savedIds = new Set(savedListings.map((listing) => listing.id));

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(initialPage, totalPages);

  // requested page was out of range (e.g. filters changed since the link was made) - refetch the clamped page
  const subleases =
    currentPage === initialPage
      ? items
      : (
          await getSubleases({
            ...baseFilters,
            page: currentPage,
            pageSize: PAGE_SIZE
          })
        ).items;

  const start = (currentPage - 1) * PAGE_SIZE;
  // keeps the active filters when changing pages
  const pageHref = (page: number) => {
    const params = new URLSearchParams();
    if (sp.home_type) params.set("home_type", sp.home_type);
    if (sp.max_price) params.set("max_price", sp.max_price);
    if (sp.bedrooms) params.set("bedrooms", sp.bedrooms);
    if (sp.term) params.set("term", sp.term);
    if (sp.furnished) params.set("furnished", sp.furnished);
    for (const amenity of selectedAmenities) {
      params.append("amenities", amenity);
    }
    if (sp.search) params.set("search", sp.search);
    if (sort !== "recent") params.set("sort", sort);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return qs ? `/subleasings?${qs}` : "/subleasings";
  };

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
            href="/subleasings/post"
            className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink-soft md:self-auto">
            <Icon name="plus" className="size-4" />
            Post a sublease
          </Link>
        </section>

        <SearchBar
          action="/subleasings"
          current={{ search: sp.search ?? "" }}
        />

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <SubleasePreferences
            current={{
              homeType: homeType ?? "",
              maxPrice: sp.max_price ?? "",
              bedrooms: sp.bedrooms ?? "",
              term: term?.value ?? "",
              furnished: sp.furnished ?? "",
              amenities: selectedAmenities,
              search: sp.search ?? ""
            }}
          />
          <section
            className="min-w-0"
            aria-label="Sublease results">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-medium tracking-tight">
                  {total} student-posted{" "}
                  {total === 1 ? "opportunity" : "opportunities"}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {total === 0
                    ? "No subleases found"
                    : `showing ${start + 1}-${start + subleases.length} of ${total} in San Luis Obispo`}
                </p>
              </div>
              <SortSelect current={sort} />
            </div>
            {subleases.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-5 min-[600px]:grid-cols-2 xl:grid-cols-3">
                {subleases.map((sublease) => (
                  <SubleaseCard
                    key={sublease.id}
                    sublease={sublease}
                    saved={savedIds.has(sublease.id)}
                  />
                ))}
              </div>
            ) : (
              <p className="surface mt-6 p-8 text-center text-sm text-muted">
                No subleases match your filters.{" "}
                <Link
                  href="/subleasings"
                  className="font-medium text-ink underline">
                  Clear filters
                </Link>{" "}
                or{" "}
                <Link
                  href="/subleasings/post"
                  className="font-medium text-ink underline">
                  post one
                </Link>
                .
              </p>
            )}
            {totalPages > 1 && (
              <PaginationNav
                pages={Array.from({ length: totalPages }, (_, i) => ({
                  page: i + 1,
                  href: pageHref(i + 1)
                }))}
                currentPage={currentPage}
                nextHref={
                  currentPage < totalPages
                    ? pageHref(currentPage + 1)
                    : null
                }
              />
            )}
          </section>
        </div>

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
          <Link
            href="/subleasings/guide"
            className="inline-flex h-11 shrink-0 items-center rounded-full bg-white px-5 text-sm font-medium text-ink transition-colors hover:bg-white/90">
            Sublease checklist
          </Link>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
