import Link from "next/link";
import type { Listing } from "../../listings/listings";
import ListingCard from "../browse-listings/listing-card";
import Icon from "../browse-listings/icon-glyph";

export default function SavedListings({
  listings
}: {
  listings: Listing[];
}) {
  if (listings.length === 0) {
    return (
      <div className="surface mt-8 grid justify-items-center gap-3 px-6 py-14 text-center">
        <Icon name="bookmark" className="size-8 text-brand" />
        <h2 className="text-xl font-medium">
          No saved listings yet
        </h2>
        <p className="text-sm text-muted">
          Use the bookmark on a listing to save it here.
        </p>
        <Link
          href="/listings"
          className="mt-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-ink-soft">
          Browse listings
        </Link>
      </div>
    );
  }
  return (
    <div className="mt-8 grid grid-cols-1 gap-5 min-[540px]:grid-cols-2 lg:grid-cols-3">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} saved />
      ))}
    </div>
  );
}
