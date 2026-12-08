import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type ReviewDraft = {
  id: number;
  moveIn: string;
  moveOut: string | null;
  arrangement: "shared" | "alone" | "family";
  rent: string;
  overallRating: number;
  condRating: number | null;
  landlordRating: number | null;
  maintRating: number | null;
  title: string;
  review: string;
  budget: string;
  advice: string;
  displayName: string;
  anonymous: boolean;
};

export async function getOwnReview(
  listingId: number
): Promise<ReviewDraft | null> {
  const token = (await cookies()).get("session")?.value;
  if (!token) redirect("/login");

  const response = await fetch(
    `${process.env.API_URL}/reviews/${listingId}/mine`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store"
    }
  );

  if (response.status === 401) redirect("/login");
  if (!response.ok)
    throw new Error("Could not load your review.");
  return response.json();
}
