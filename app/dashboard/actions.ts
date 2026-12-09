"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

export async function deleteMyListing(
  listingId: number
): Promise<{ success: true } | { error: string }> {
  if (!Number.isInteger(listingId) || listingId < 1) {
    return { error: "Check the listing and try again." };
  }

  const token = (await cookies()).get("session")?.value;
  if (!token) return { error: "Sign in to delete this listing." };

  try {
    const response = await fetch(
      `${process.env.API_URL}/listings/${listingId}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    if (response.status === 401)
      return {
        error: "Your session expired. Sign in again."
      };
    if (response.status === 404)
      return {
        error:
          "This listing is unavailable or you don't have permission to delete it."
      };
    if (!response.ok)
      return { error: "Couldn't delete this listing. Try again." };

    for (const path of [
      "/dashboard",
      "/listing",
      "/listings",
      "/subleasings",
      "/saved"
    ]) {
      revalidatePath(path);
    }
    return { success: true };
  } catch {
    return {
      error: "Couldn't reach the listing service. Try again."
    };
  }
}
