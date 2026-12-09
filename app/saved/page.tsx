import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Footer from "../components/browse-listings/footer";
import SavedListings from "../components/saved/saved-listings";
import { requireUser } from "../shared/auth";
import { getSavedListings } from "./listings";

export const metadata: Metadata = {
  title: "Saved listings | PolyHousing"
};

export default async function SavedPage() {
  const user = await requireUser();
  if (user.role === "REALTOR") redirect("/listings");

  const listings = await getSavedListings();
  return (
    <div className="flex flex-1 flex-col">
      <main className="shell flex-1 pt-10 pb-24 md:pt-16">
        <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] leading-none font-medium tracking-[-0.035em]">
          Saved listings
        </h1>
        {listings.length > 0 && (
          <p className="mt-3 text-muted">
            {listings.length}{" "}
            {listings.length === 1 ? "home" : "homes"} saved
          </p>
        )}
        <SavedListings listings={listings} />
      </main>
      <Footer />
    </div>
  );
}
