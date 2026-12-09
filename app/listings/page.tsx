
import { Suspense } from "react";
import Footer from "../components/browse-listings/footer";
import ListingsResults from "../components/browse-listings/listings-results";
import ListingsResultsSkeleton from "../components/browse-listings/listings-results-skeleton";
import SearchBar from "../components/browse-listings/search-bar";
import Preferences from "../components/browse-listings/preferences";
import { getSavedListings } from "../saved/listings";
import { requireUser } from "../shared/auth";

import { type ListingSort } from "./navbar";
// import { SearchParams } from "next/dist/server/request/search-params";

type SearchParams = Promise<{ // NEXT.js automatically reads and parses into the page and we define it here (search it up or Ask Miguel )
  min_price?: string;
  max_price?: string;
  bedrooms?: string;
  bathrooms?: string;
  min_sqft?: string;
  max_sqft?: string;
  type?: string | string[];
  amenities?: string | string[];
  move_in?: string;
  search?:string;
  page?: string;
  sort?: string;
}>;

function toArray(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

const SORTS: ListingSort[] = ["recent", "price_asc", "price_desc", "move_in"];

export default async function BrowseListingsPage({searchParams,} : { searchParams : SearchParams}) {
  await requireUser(); // logged-out users get sent to /login
   const sp = await searchParams;
   const defaultSort: ListingSort = sp.move_in ? "move_in" : "recent";
   const sort = SORTS.includes(sp.sort as ListingSort)
     ? (sp.sort as ListingSort)
     : defaultSort;

  const savedListings = await getSavedListings();
  const savedIds = new Set(savedListings.map((listing) => listing.id));

  // changing this key forces the results Suspense boundary to remount
  // (instead of silently keeping the previous page's cards on screen)
  // so the skeleton shows immediately on sort/filter/page changes
  const resultsKey = `${sp.search ?? ""}|${sp.min_price ?? ""}|${sp.max_price ?? ""}|${sp.bedrooms ?? ""}|${sp.bathrooms ?? ""}|${sp.min_sqft ?? ""}|${sp.max_sqft ?? ""}|${toArray(sp.type).join(",")}|${toArray(sp.amenities).join(",")}|${sp.move_in ?? ""}|${sort}|${sp.page ?? ""}`;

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
            minPrice: sp.min_price ?? "",
            maxPrice: sp.max_price ?? "",
            bedrooms: sp.bedrooms ?? "",
            bathrooms: sp.bathrooms ?? "",
            minSqft: sp.min_sqft ?? "",
            maxSqft: sp.max_sqft ?? "",
            types: toArray(sp.type),
            amenities: toArray(sp.amenities),
            moveIn: sp.move_in ?? "",
            search: sp.search ?? ""
          }}/>
          <section
            className="min-w-0"
            aria-label="Housing results">
            <Suspense key={resultsKey} fallback={<ListingsResultsSkeleton />}>
              <ListingsResults sp={sp} sort={sort} defaultSort={defaultSort} savedIds={savedIds} />
            </Suspense>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
