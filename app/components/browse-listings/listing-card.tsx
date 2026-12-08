import Image from "next/image";
import Link from "next/link";
<<<<<<< HEAD
import Icon from "./icon";
import { dateLabel, number, type Home } from "./data";

export default function ListingCard({ home }: { home: Home }) {
  return (
    <article className="overflow-hidden rounded-xl border border-border-inputs bg-white shadow-[0_3px_10px_#20382f04]">
      <div className="relative aspect-[1.9] overflow-hidden rounded-[10px] bg-mini-labels">
        <Link
          href="/listing"
          aria-label={`View ${home.name}`}
          className="absolute inset-0">
          <Image
            src={home.image}
            alt={home.alt}
            fill
            unoptimized
            sizes="(max-width: 540px) 100vw, (max-width: 1100px) 45vw, 30vw"
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </Link>
        <button
          type="button"
          disabled
          aria-label={`Save ${home.name}`}
          className="absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-white text-poly-green-dark shadow-sm transition-colors hover:bg-mini-labels focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poly-green-dark">
          <Icon name="bookmark" className={"size-4"} />
        </button>
        <span className="absolute bottom-2.5 left-2.5 rounded-full bg-mini-labels px-2.5 py-1 text-[10px] font-medium text-poly-green-dark">
          Students welcome
        </span>
      </div>
      <div className="p-3.5">
        <p className="mb-2 text-[23px] leading-none font-semibold tracking-[-0.4px]">
          ${number(home.rent)}
          <span className="text-[11px] font-normal tracking-normal">
            {" "}
            / month
          </span>
        </p>
        <h3 className="mb-2 text-[15px] font-semibold">
          <Link
            href="/listing"
            className="hover:underline hover:underline-offset-4">
            {home.name}
          </Link>
        </h3>
        <p className="mb-2 text-[11px] text-under-input">
          {home.address} · {home.neighborhood}
        </p>
        <p className="mb-2 text-xs">
          {home.beds ? `${home.beds} beds` : "Studio"} ·{" "}
          {home.baths} {home.baths === 1 ? "bath" : "baths"} ·{" "}
          {number(home.area)} sq ft
        </p>
        <p className="mb-2 flex items-center gap-1.5 border-t border-border-inputs pt-2 text-[11px]">
          <Icon
            name="calendar"
            className="size-3 text-poly-green-dark"
          />
          Available {dateLabel(home.date)}
        </p>
        <p className="text-[11px] text-under-input">
          {home.note}
=======
import Icon from "./icon-glyph";
import { number } from "./data";

import type { Listing } from "../../listings/listings";
import { formatDate } from "../../listings/format";

// The API doesn't return photos yet, so each card gets a stand-in photo by id.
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
  const photo = placeholderPhotos[listing.id % placeholderPhotos.length];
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
          <Link href="/listing" className="after:absolute after:inset-0">
            {listing.address}, {listing.city}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">
          {listing.bedroom ? `${listing.bedroom} beds` : "Studio"} ·{" "}
          {listing.bathroom} {listing.bathroom === 1 ? "bath" : "baths"} ·{" "}
          {number(listing.square_ft)} sq ft
        </p>
        <p className="mt-3 mb-4 line-clamp-2 text-xs leading-relaxed text-muted">
          {listing.description}
        </p>
        <p className="mt-auto flex items-center gap-1.5 border-t border-line pt-3 text-xs font-medium">
          <Icon name="calendar" className="size-3.5 text-brand" />
          Available {formatDate(listing.available_from)}
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
        </p>
      </div>
    </article>
  );
}
