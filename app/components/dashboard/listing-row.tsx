import Link from "next/link";
import Bubble from "../bubble";
import Icon from "../browse-listings/icon-glyph";
import {
  formatDate,
  formatPrice,
  listingEditHref,
  listingHref
} from "../../listings/format";
import type { MyListing } from "../../dashboard/listings";
import ImageWithSkeleton from "../image-with-skeleton";
import DeleteListingButton from "./delete-listing-button";

const statusStyles: Record<string, string> = {
  SHOWING: "bg-brand/15 text-forest",
  APPLICATION: "bg-accent/20 text-[#8a6210]",
  PENDING: "bg-sand text-muted"
};

const statusLabels: Record<string, string> = {
  SHOWING: "Showing",
  APPLICATION: "Application",
  PENDING: "Pending"
};

export default function DashboardListingRow({
  listing
}: {
  listing: MyListing;
}) {
  const photo = listing.photo_paths[0]
    ? `/api/listing-photos/${listing.id}/0`
    : null;

  return (
    <li className="surface relative flex flex-col gap-4 p-4 has-[[aria-expanded=true]]:z-20 sm:flex-row sm:items-center sm:p-5">
      <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden rounded-2xl bg-sand sm:w-32">
        {photo ? (
          <ImageWithSkeleton
            src={photo}
            alt={listing.title}
            fill
            unoptimized
            sizes="128px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted">
            <Icon name="home" className="size-6" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${statusStyles[listing.status] ?? "bg-sand text-muted"}`}>
            {statusLabels[listing.status] ?? listing.status}
          </span>
          <Bubble variant="Message">{listing.type}</Bubble>
        </div>
        <h3 className="mt-2 truncate text-[15px] font-medium">
          <Link
            href={listingHref(listing.id)}
            className="after:absolute after:inset-0">
            {listing.title}
          </Link>
        </h3>
        <p className="truncate text-sm text-muted">
          {listing.address}, {listing.city}
        </p>
        <p className="mt-1 text-sm">
          {listing.bedroom ? `${listing.bedroom} beds` : "Studio"} ·{" "}
          {listing.bathroom} {listing.bathroom === 1 ? "bath" : "baths"}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
          <Icon name="calendar" className="size-3.5 text-brand" />
          Posted {formatDate(listing.posted_at.slice(0, 10))}
        </p>
      </div>

      <div className="relative z-10 flex shrink-0 flex-row flex-wrap items-center gap-5 border-t border-line pt-4 sm:flex-col sm:items-end sm:gap-2 sm:border-t-0 sm:pt-0">
        <p className="text-xl font-medium tracking-tight">
          {formatPrice(listing.monthly_price)}
          <span className="text-xs font-normal text-muted"> /mo</span>
        </p>
        <div className="flex items-center gap-3 text-xs text-muted">
          <span className="flex items-center gap-1">
            <Icon name="bookmark" className="size-3.5" />
            {listing.saved_count}
          </span>
          {listing.review_count > 0 ? (
            <Bubble
              variant="Review"
              rating={listing.avg_rating ?? 0}
              reviews={listing.review_count}>
              Resident rating
            </Bubble>
          ) : (
            <span>No reviews yet</span>
          )}
        </div>
        <div className="relative z-10 flex items-center gap-2">
          <Link
            href={listingEditHref(listing.id)}
            className="rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-line ring-inset hover:bg-sand">
            {listing.type === "SUBLEASE"
              ? "Edit sublease"
              : "Edit listing"}
          </Link>
          <DeleteListingButton
            listingId={listing.id}
            listingType={listing.type}
          />
        </div>
      </div>
    </li>
  );
}
