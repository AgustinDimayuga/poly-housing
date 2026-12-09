import ListingCard from "./listing-card";
import PaginationNav from "./pagination-nav";
import SortSelect from "./sort-select";
import { filterListingsfilters, type ListingSort } from "../../listings/navbar";

const PAGE_SIZE = 12;

type Params = {
  min_price?: string;
  max_price?: string;
  bedrooms?: string;
  bathrooms?: string;
  min_sqft?: string;
  max_sqft?: string;
  type?: string | string[];
  amenities?: string | string[];
  move_in?: string;
  search?: string;
  page?: string;
};

function toArray(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

export default async function ListingsResults({
  sp,
  sort,
  defaultSort = "recent",
  savedIds
}: {
  sp: Params;
  sort: ListingSort;
  defaultSort?: ListingSort;
  savedIds: Set<number>;
}) {
  const baseFilters = {
    minPrice: sp.min_price ? Number(sp.min_price) : undefined,
    maxPrice: sp.max_price ? Number(sp.max_price) : undefined,
    bedrooms: sp.bedrooms ? Number(sp.bedrooms) : undefined,
    bathrooms: sp.bathrooms ? Number(sp.bathrooms) : undefined,
    minSqft: sp.min_sqft ? Number(sp.min_sqft) : undefined,
    maxSqft: sp.max_sqft ? Number(sp.max_sqft) : undefined,
    types: toArray(sp.type),
    amenities: toArray(sp.amenities),
    moveIn: sp.move_in || undefined,
    search: sp.search || undefined,
    sort
  };

  // clamp so ?page=999 or ?page=abc doesn't break anything
  const requestedPage = Number(sp.page);
  const initialPage =
    Number.isInteger(requestedPage) && requestedPage >= 1
      ? requestedPage
      : 1;

  const { items, total } = await filterListingsfilters({
    ...baseFilters,
    page: initialPage,
    pageSize: PAGE_SIZE
  });

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(initialPage, totalPages);

  // requested page was out of range (e.g. filters changed since the link was made) - refetch the clamped page
  const visible =
    currentPage === initialPage
      ? items
      : (
          await filterListingsfilters({
            ...baseFilters,
            page: currentPage,
            pageSize: PAGE_SIZE
          })
        ).items;

  const start = (currentPage - 1) * PAGE_SIZE;
  // keeps the active filters when changing pages
  const pageHref = (page: number) => {
    const params = new URLSearchParams();
    if (sp.search) params.set("search", sp.search);
    if (sp.min_price) params.set("min_price", sp.min_price);
    if (sp.max_price) params.set("max_price", sp.max_price);
    if (sp.bedrooms) params.set("bedrooms", sp.bedrooms);
    if (sp.bathrooms) params.set("bathrooms", sp.bathrooms);
    if (sp.min_sqft) params.set("min_sqft", sp.min_sqft);
    if (sp.max_sqft) params.set("max_sqft", sp.max_sqft);
    for (const type of toArray(sp.type)) params.append("type", type);
    for (const amenity of toArray(sp.amenities)) params.append("amenities", amenity);
    if (sp.move_in) params.set("move_in", sp.move_in);
    if (sort !== defaultSort) params.set("sort", sort);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return qs ? `?${qs}` : "?";
  };

  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-medium tracking-tight">
            {total} homes for Fall 2027
          </h2>
          <p className="mt-1 text-sm text-muted">
            {total === 0
              ? "No homes found"
              : `showing ${start + 1}-${start + visible.length} of ${total} in San Luis Obispo`}
          </p>
        </div>
        <SortSelect current={sort} defaultValue={defaultSort} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 min-[540px]:grid-cols-2 xl:grid-cols-3">
        {visible.map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            saved={savedIds.has(listing.id)}
          />
        ))}
      </div>
      {totalPages > 1 && (
        <PaginationNav
          pages={Array.from({ length: totalPages }, (_, i) => ({
            page: i + 1,
            href: pageHref(i + 1)
          }))}
          currentPage={currentPage}
          nextHref={
            currentPage < totalPages ? pageHref(currentPage + 1) : null
          }
        />
      )}
    </>
  );
}
