import Image from "next/image";
import Link from "next/link";
import Icon from "./icon-glyph";
import { number } from "./data";

import type { Listing } from "../../listings/listings";
import { formatDate, listingHref } from "../../listings/format";

// Older listings without uploads use a stand-in photo by id.
const placeholderPhotos = [
  "1570129477492-45c003edd2be",
  "1600585154340-be6161a56a0c",
  "1449158743715-0a90ebb6d2d8",
  "1600210492486-724fe5c67fb0",
  "1460317442991-0ec209397118",
  "1586023492125-27b2c045efd7"
].map(
  (id) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`
);

export default function ListingCard({listing}: {listing: Listing}) {
  const title = `${listing.bedroom} bed ${listing.type}`;
  const photo = listing.photo_paths?.length
    ? `/api/listing-photos/${listing.id}/0`
    : placeholderPhotos[listing.id % placeholderPhotos.length];
  return (
    <article className="group surface relative flex flex-col overflow-hidden p-2 transition-transform duration-300 ">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-sand">
        <Image
          src={photo}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 540px) 100vw, (max-width: 1100px) 45vw, 30vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <button
          type="button"
          disabled
          aria-label={`Save ${title}`}
          className="glass absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full text-ink">
          <Icon name="bookmark" className="size-4" />
        </button>
        <span className="glass absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-medium text-ink">
          Students welcome
        </span>
      </div>
      <div className="flex flex-1 flex-col px-3 pt-4 pb-3">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-2xl font-medium tracking-tight">
            ${number(listing.monthly_price)}
            <span className="text-sm font-normal text-muted"> / mo</span>
          </p>
          <span className="text-xs text-muted capitalize">{listing.type}</span>
        </div>
        <h3 className="mt-1.5 text-[15px] font-medium capitalize">
          <Link href={listingHref(listing.id)} className="after:absolute after:inset-0">
            {listing.address}, {listing.city}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">
          {listing.bedroom ? `${listing.bedroom} beds` : "Studio"} ·{" "}
          {listing.bathroom} {listing.bathroom === 1 ? "bath" : "baths"}
          {listing.square_ft !== null && ` · ${number(listing.square_ft)} sq ft`}
        </p>
        <p className="mt-3 mb-4 line-clamp-2 text-xs leading-relaxed text-muted">
          {listing.description}
        </p>
        <p className="mt-auto flex items-center gap-1.5 border-t border-line pt-3 text-xs font-medium">
          <Icon name="calendar" className="size-3.5 text-brand" />
          Available {formatDate(listing.available_from)}
        </p>
      </div>
    </article>
  );
}
