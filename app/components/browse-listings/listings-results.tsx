import ListingCard from "./listing-card";
import PaginationNav from "./pagination-nav";
import SortSelect from "./sort-select";
import { filterListingsfilters, type ListingSort } from "../../listings/navbar";

const PAGE_SIZE = 12;

type Params = {
  max_price?: string;
  bedrooms?: string;
  move_in?: string;
  search?: string;
  page?: string;
};

export default async function ListingsResults({
  sp,
  sort,
  savedIds
}: {
  sp: Params;
  sort: ListingSort;
  savedIds: Set<number>;
}) {
  const baseFilters = {
    maxPrice: sp.max_price ? Number(sp.max_price) : undefined,
    bedrooms: sp.bedrooms ? Number(sp.bedrooms) : undefined,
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
    if (sp.max_price) params.set("max_price", sp.max_price);
    if (sp.bedrooms) params.set("bedrooms", sp.bedrooms);
    if (sp.move_in) params.set("move_in", sp.move_in);
    if (sort !== "recent") params.set("sort", sort);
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
        <SortSelect current={sort} />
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
