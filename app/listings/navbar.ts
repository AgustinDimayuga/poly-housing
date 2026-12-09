import { Listing } from "./listings";

export type ListingSort = "recent" | "price_asc" | "price_desc" | "move_in";

export type ListingFilters = {
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  minSqft?: number;
  maxSqft?: number;
  types?: string[];
  amenities?: string[];
  moveIn?: string;
  search?: string;
  sort?: ListingSort;
  page?: number;
  pageSize?: number;
};

export type ListingsPage = {
  items: Listing[];
  total: number;
};

export async function filterListingsfilters(
  filters: ListingFilters = {}
): Promise<ListingsPage> {
  const params = new URLSearchParams();

  if (filters.minPrice !== undefined) {
    params.set("min_price", String(filters.minPrice));
  }
  if (filters.maxPrice !== undefined) {
    params.set("max_price", String(filters.maxPrice));
  }
  if (filters.bedrooms !== undefined) {
    params.set("bedrooms", String(filters.bedrooms));
  }
  if (filters.bathrooms !== undefined) {
    params.set("bathrooms", String(filters.bathrooms));
  }
  if (filters.minSqft !== undefined) {
    params.set("min_sqft", String(filters.minSqft));
  }
  if (filters.maxSqft !== undefined) {
    params.set("max_sqft", String(filters.maxSqft));
  }
  for (const type of filters.types ?? []) {
    params.append("type", type);
  }
  for (const amenity of filters.amenities ?? []) {
    params.append("amenities", amenity);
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
  if (filters.page !== undefined) {
    params.set("page", String(filters.page));
  }
  if (filters.pageSize !== undefined) {
    params.set("page_size", String(filters.pageSize));
  }
  const response = await fetch(
    `${process.env.API_URL}/listings?${params}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to load listings (${response.status})`
    );
  }
  return response.json();
}
