
import Link from "next/link";
import Footer from "../components/browse-listings/footer";
import Icon from "../components/browse-listings/icon-glyph";
import ListingCard from "../components/browse-listings/listing-card";
import SearchBar from "../components/browse-listings/search-bar";
import Preferences from "../components/browse-listings/preferences";
import SortSelect from "../components/browse-listings/sort-select";
import { getSavedListings } from "../saved/listings";
import { requireUser } from "../shared/auth";

import { filterListingsfilters, type ListingSort } from "./navbar";
// import { SearchParams } from "next/dist/server/request/search-params";

type SearchParams = Promise<{ // NEXT.js automatically reads and parses into the page and we define it here (search it up or Ask Miguel )
  max_price?: string;
  bedrooms?: string;
  move_in?: string;
  search?:string;
  page?: string;
  sort?: string;
}>;

const SORTS: ListingSort[] = ["recent", "price_asc", "price_desc", "move_in"];

const PAGE_SIZE = 12;


export default async function BrowseListingsPage({searchParams,} : { searchParams : SearchParams}) {
  await requireUser(); // logged-out users get sent to /login
   const sp = await searchParams;
   const sort = SORTS.includes(sp.sort as ListingSort)
     ? (sp.sort as ListingSort)
     : "recent";

  const baseFilters = {
    maxPrice: sp.max_price ? Number(sp.max_price) : undefined,
    bedrooms: sp.bedrooms ? Number(sp.bedrooms) : undefined,
    moveIn: sp.move_in || undefined,
    search: sp.search || undefined,
    sort,
  };

  // clamp so ?page=999 or ?page=abc doesn't break anything
  const requestedPage = Number(sp.page);
  const initialPage = Number.isInteger(requestedPage) && requestedPage >= 1 ? requestedPage : 1;

  const [{ items, total }, savedListings] = await Promise.all([
    filterListingsfilters({ ...baseFilters, page: initialPage, pageSize: PAGE_SIZE }),
    getSavedListings(),
  ]);
  const savedIds = new Set(savedListings.map((listing) => listing.id));

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(initialPage, totalPages);

  // requested page was out of range (e.g. filters changed since the link was made) - refetch the clamped page
  const visible = currentPage === initialPage
    ? items
    : (await filterListingsfilters({ ...baseFilters, page: currentPage, pageSize: PAGE_SIZE })).items;

  const start = (currentPage - 1) * PAGE_SIZE;
  // keeps the active filters when changing pages
  const pageHref = (page: number) => {
  const params = new URLSearchParams();
  if (sp.search) params.set("search", sp.search);
  if (sp.max_price) params.set("max_price", sp.max_price);
  if (sp.bedrooms) params.set("bedrooms", sp.bedrooms);
  if (sp.move_in) params.set("move_in", sp.move_in);
  if (sort !== "recent") params.set("sort", sort);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `?${qs}` : "?";
  };


  // const total = listings.length; // get the total number of listings
  // const visible = listings.slice(0,6); // get the first 6 listings to display

  return (
    <div className="flex min-h-screen flex-col">
      <main className="shell max-w-[1520px] pt-10 pb-24 md:pt-16">

        {/* title part of the page (with search bar) */}
        <section aria-labelledby="browse-title">
          <p className="eyebrow mb-4 text-brand">
            Off campus. On your terms.
          </p>
            <h1
            id="browse-title"
            className="text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1] font-medium tracking-[-0.035em]">
            Find your next place{" "}
            <span className="font-serif font-normal italic">in SLO.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Housing that welcomes students, with move-in dates
            that fit your plans.
          </p>
        </section>
        <SearchBar current={{
          search: sp.search ?? "",
          maxPrice: sp.max_price ?? "",
          bedrooms: sp.bedrooms ?? "",
          moveIn: sp.move_in ?? "",
        }}/>

         {/* end of the title and search bar */}


        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <Preferences current={{
            maxPrice: sp.max_price ?? "",
            bedrooms: sp.bedrooms ?? "",
            moveIn: sp.move_in ?? "",
            search: sp.search ?? ""
          }}/>
          <section
            className="min-w-0"
            aria-label="Housing results">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-medium tracking-tight">
                  {total} homes for Fall 2027
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {total === 0 ? "No homes found" : `showing ${start + 1}-${start + visible.length} of ${total} in San Luis Obispo`} </p>
              </div>
              <SortSelect current={sort} />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 min-[540px]:grid-cols-2 xl:grid-cols-3">
              {visible.map((listing) => (
                <ListingCard key={listing.id} listing={listing} saved={savedIds.has(listing.id)} />
              ))}
            </div>
            {totalPages > 1 && (
            <nav
              aria-label="Results pages"
              className="mt-12 flex flex-wrap justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Link
                  key={page}
                  href={pageHref(page)}
                  aria-current={page === currentPage ? "page" : undefined}
                  className={`grid size-11 place-items-center rounded-full text-sm font-medium transition-colors ${
                    page === currentPage
                      ? "bg-ink text-white"
                      : "bg-white ring-1 ring-line ring-inset hover:bg-sand"
                  }`}>
                  {page}
                </Link>
              ))}
              {currentPage < totalPages && (
                <Link
                  href={pageHref(currentPage + 1)}
                  className="flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium ring-1 ring-line ring-inset hover:bg-sand">
                  Next
                  <Icon
                    name="arrow"
                    className="size-4"
                  />
                </Link>
              )}
            </nav>
          )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
