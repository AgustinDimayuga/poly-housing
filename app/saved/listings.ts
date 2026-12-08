import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Listing } from "../listings/listings";

export async function getSavedListings(): Promise<Listing[]> {
  const token = (await cookies()).get("session")?.value;
  if (!token) redirect("/login");

  const response = await fetch(
    `${process.env.API_URL}/listings/saved`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store"
    }
  );
  if (response.status === 401) redirect("/login");
  if (!response.ok)
    throw new Error(
      `Could not load saved listings (${response.status}).`
    );
  return response.json();
}
