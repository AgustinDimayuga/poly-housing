import { Listing } from "./listings";

export type ListingSort = "recent" | "price_asc" | "price_desc" | "move_in";

export type ListingFilters = {
  maxPrice?: number;
  bedrooms?: number;
  moveIn?: string;
  search?: string;
  sort?: ListingSort;
};

export async function filterListingsfilters(
  filters: ListingFilters = {}
): Promise<Listing[]> {
  const params = new URLSearchParams();

  if (filters.maxPrice !== undefined) {
    params.set("max_price", String(filters.maxPrice));
  }
  if (filters.bedrooms !== undefined) {
    params.set("bedrooms", String(filters.bedrooms));
  }
  if (filters.moveIn) {
    params.set("move_in", filters.moveIn);
  }
  if (filters.search) {
    params.set("search", filters.search);
  }
  if (filters.sort) {
    params.set("sort", filters.sort);
  }
  const response = await fetch(
    `${process.env.API_URL}/listings/filter?${params}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to load listings (${response.status})`
    );
  }
  return response.json();
}
