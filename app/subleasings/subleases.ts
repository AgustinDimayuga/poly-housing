export type Sublease = {
  id: number;
  title: string;
  posterName: string;
  campus: string;
  city: string;
  address: string;
  bedroom: number;
  bathroom: number;
  square_ft: number | null;
  monthly_price: number;
  available_from: string;
  available_to: string | null;
  description: string;
  amenities: string[];
  unit_type: "PRIVATE_ROOM" | "SHARED_ROOM" | "ENTIRE_UNIT";
  roommates_remaining: number;
  furnished: boolean;
  security_deposit: number | null;
  sublet_reason: string | null;
  photo_paths?: string[];
};

export type SubleaseSort = "recent" | "price_asc" | "price_desc" | "move_in";

export type SubleaseFilters = {
  maxPrice?: number;
  homeType?: "room" | "entire";
  bedrooms?: number;
  furnished?: boolean;
  termStart?: string;
  termEnd?: string;
  amenities?: string[];
  search?: string;
  sort?: SubleaseSort;
  page?: number;
  pageSize?: number;
};

export type SubleasesPage = {
  items: Sublease[];
  total: number;
};

export async function getSubleases(
  filters: SubleaseFilters = {}
): Promise<SubleasesPage> {
  const params = new URLSearchParams();

  if (filters.maxPrice !== undefined) {
    params.set("max_price", String(filters.maxPrice));
  }
  if (filters.homeType) {
    params.set("home_type", filters.homeType);
  }
  if (filters.bedrooms !== undefined) {
    params.set("bedrooms", String(filters.bedrooms));
  }
  if (filters.furnished) {
    params.set("furnished", "true");
  }
  if (filters.termStart && filters.termEnd) {
    params.set("term_start", filters.termStart);
    params.set("term_end", filters.termEnd);
  }
  for (const amenity of filters.amenities ?? []) {
    params.append("amenities", amenity);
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
    `${process.env.API_URL}/listings/subleases?${params}`,
    {
      cache: "no-store"
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch subleases (status: ${response.status})`
    );
  }

  return response.json();
}
