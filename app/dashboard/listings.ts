import "server-only";

import { cookies } from "next/headers";

export type MyListing = {
  id: number;
  title: string;
  address: string;
  city: string;
  campus: string;
  type: string;
  status: string;
  monthly_price: number;
  bedroom: number;
  bathroom: number;
  available_from: string;
  available_to: string | null;
  posted_at: string;
  photo_paths: string[];
  saved_count: number;
  review_count: number;
  avg_rating: number | null;
};

export type MyListingsOverview = {
  total_listings: number;
  active_listings: number;
  total_saved: number;
  review_count: number;
  avg_rating: number | null;
  listings: MyListing[];
};

export async function getMyListings(): Promise<MyListingsOverview> {
  const token = (await cookies()).get("session")?.value;
  if (!token) throw new Error("Not signed in.");

  const response = await fetch(`${process.env.API_URL}/listings/mine`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(
      `Failed to load your listings (status: ${response.status})`
    );
  }

  return response.json();
}
