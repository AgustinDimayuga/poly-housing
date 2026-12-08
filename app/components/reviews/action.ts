"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { listingHref } from "../../listings/format";

export async function postReview(
  listingId: number,
  editing: boolean,
  _previousState: { error?: string },
  formData: FormData
): Promise<{ error?: string }> {
  const token = (await cookies()).get("session")?.value;
  if (!token) return { error: "Sign in to submit a review." };

  const text = (name: string) =>
    String(formData.get(name) ?? "").trim();
  const checked = (name: string) => formData.get(name) === "on";
  const rating = (name: string) =>
    text(name) ? Number(text(name)) : null;
  const moveIn = text("moveIn");
  const currentResident = checked("currentResident");
  const moveOut = currentResident ? "" : text("moveOut");
  const month = /^\d{4}-(0[1-9]|1[0-2])$/;

  if (
    !month.test(moveIn) ||
    (!currentResident && !month.test(moveOut))
  ) {
    return {
      error:
        "Enter your move-in month and, if applicable, your move-out month."
    };
  }
  if (moveOut && moveOut < moveIn)
    return { error: "Move-out cannot be before move-in." };
  if (
    !rating("overallRating") ||
    !text("title") ||
    !text("review")
  ) {
    return {
      error: "Enter an overall rating, a title, and a review."
    };
  }
  if (!checked("livedHere") || !checked("guidelinesAccepted")) {
    return {
      error:
        "Confirm that you lived here and that your review follows the guidelines."
    };
  }

  try {
    const response = await fetch(
      `${process.env.API_URL}/reviews/${editing ? `${listingId}/mine` : ""}`,
      {
        method: editing ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          listingId,
          moveIn: `${moveIn}-01`,
          moveOut: moveOut ? `${moveOut}-01` : null,
          arrangement: text("arrangement"),
          rent: text("monthlyRent"),
          overallRating: rating("overallRating"),
          condRating: rating("condRating"),
          landlordRating: rating("landlordRating"),
          maintRating: rating("maintRating"),
          title: text("title"),
          review: text("review"),
          budget: text("budget"),
          advice: text("advice"),
          displayName: text("displayName"),
          anonymous: checked("anonymous"),
          livedHere: true,
          guidelinesAccepted: true
        })
      }
    );

    if (response.status === 401)
      return {
        error:
          "Your session expired. Sign in again to submit your review."
      };
    if (response.status === 404)
      return {
        error: editing
          ? "Your review is no longer available."
          : "This listing is no longer available."
      };
    if (response.status === 409)
      return { error: "You already reviewed this listing." };
    if (response.status === 422)
      return {
        error:
          "Check your rating, dates, and review length, then try again."
      };
    if (!response.ok)
      return {
        error: "Your review could not be saved. Try again."
      };
  } catch {
    return {
      error:
        "The review service could not be reached. Try again."
    };
  }
  revalidatePath("/listing");
  revalidatePath("/reviews");
  redirect(`${listingHref(listingId)}#listing-reviews-title`);
}
