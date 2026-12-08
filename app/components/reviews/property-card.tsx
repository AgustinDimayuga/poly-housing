import Image from "next/image";
import type { Listing } from "../../listings/listings";
import { formatPrice } from "../../listings/format";

export default function ReviewPropertyCard({
  listing,
  reviewing = false
}: {
  listing: Listing;
  reviewing?: boolean;
}) {
  return (
    <aside className="min-w-0">
      <div className="rounded-[10px] border border-border-inputs bg-white p-5">
        <div className="relative aspect-[5/3] overflow-hidden rounded-[9px]">
          <Image
            src={
              listing.photo_paths?.length
                ? `/api/listing-photos/${listing.id}/0`
                : "/polyhouse-signup.jpg"
            }
            alt=""
            unoptimized
            fill
            sizes="(min-width: 768px) 246px, (min-width: 640px) 480px, 90vw"
            className="object-cover"
          />
        </div>
        {reviewing && (
          <span className="mt-4 inline-block rounded-full bg-mini-labels px-2.5 py-1 text-[10px] font-semibold text-poly-green-dark">
            You’re reviewing this property
          </span>
        )}
        <h2 className="mt-5 text-xl font-semibold">
          {listing.address}
        </h2>
        <p className="mt-4 text-xs leading-5 text-under-input">
          {listing.city}
        </p>
        <p className="mt-4 text-xs">
          {listing.bedroom
            ? `${listing.bedroom} beds`
            : "Studio"}{" "}
          · {listing.bathroom}{" "}
          {listing.bathroom === 1 ? "bath" : "baths"}
        </p>
        <p className="mt-5 border-t border-border-inputs pt-5 text-xs">
          Current listing: {formatPrice(listing.monthly_price)}{" "}
          / month
        </p>
      </div>
    </aside>
  );
}
