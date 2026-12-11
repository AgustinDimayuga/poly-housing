"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { MAX_LISTING_ID } from "../shared/constants";

export async function setListingSaved(
  listingId: number,
  saved: boolean
): Promise<{ error?: string }> {
  const token = (await cookies()).get("session")?.value;
  if (!token)
    return { error: "Sign in to update saved listings." };
  if (
    !Number.isInteger(listingId) ||
    listingId < 1 ||
    listingId > MAX_LISTING_ID
  ) {
    return { error: "This listing is unavailable." };
  }

  try {
    const response = await fetch(
      `${process.env.API_URL}/listings/saved/${listingId}`,
      {
        method: saved ? "PUT" : "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    if (response.status === 401)
      return {
        error: "Sign in again to update saved listings."
      };
    if (response.status === 404)
      return { error: "This listing is unavailable." };
    if (!response.ok)
      return {
        error: "Couldn't update saved listings. Try again."
      };
  } catch {
    return {
      error: "Couldn't update saved listings. Try again."
    };
  }

  revalidatePath("/listings");
  revalidatePath("/listing");
  revalidatePath("/subleasings");
  revalidatePath("/saved");
  return {};
}
