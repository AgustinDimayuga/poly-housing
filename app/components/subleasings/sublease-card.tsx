import Image from "next/image";
import Link from "next/link";
import Icon from "../browse-listings/icon-glyph";
import type { Sublease } from "../../subleasings/subleases";
import { formatDate, listingHref } from "../../listings/format";
import { unitTypeLabel } from "../../subleasings/fields";

// Subleases without uploaded photos use a stand-in photo by id.
const placeholderPhotos = [
  "1615874959474-d609969a20ed",
  "1600210492486-724fe5c67fb0",
  "1556912172-45b7abe8b7e1"
].map(
  (id) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=85`
);

export default function SubleaseCard({
  sublease
}: {
  sublease: Sublease;
}) {
  const photo = sublease.photo_paths?.length
    ? `/api/listing-photos/${sublease.id}/0`
    : placeholderPhotos[sublease.id % placeholderPhotos.length];
  const room = [
    unitTypeLabel(sublease.unit_type),
    sublease.roommates_remaining > 0
      ? `${sublease.roommates_remaining} ${sublease.roommates_remaining === 1 ? "roommate" : "roommates"}`
      : null,
    sublease.furnished ? "furnished" : null
  ]
    .filter(Boolean)
    .join(" · ");
  const dates = sublease.available_to
    ? `${formatDate(sublease.available_from)} – ${formatDate(sublease.available_to)}`
    : `From ${formatDate(sublease.available_from)}`;

  return (
    <article className="group surface relative flex min-w-0 flex-col overflow-hidden p-2 transition-transform duration-300">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-sand">
        <Image
          src={photo}
          alt={sublease.title}
          fill
          unoptimized
          sizes="(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="glass absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-medium text-ink">
          {unitTypeLabel(sublease.unit_type)}
        </span>
        <button
          type="button"
          aria-label={`Save ${sublease.title}`}
          className="glass absolute top-3 right-3 grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-white">
          <Icon name="bookmark" className="size-4" />
        </button>
      </div>
      <div className="flex flex-1 flex-col px-3 pt-4 pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-2xl font-medium tracking-tight">
            ${sublease.monthly_price.toLocaleString("en-US")}
            <span className="text-sm font-normal text-muted"> / mo</span>
          </p>
          <span className="rounded-full bg-sand px-2.5 py-1 text-[11px] font-medium">
            Students welcome
          </span>
        </div>
        <h3 className="mt-1.5 text-[15px] font-medium">
          <Link
            href={listingHref(sublease.id)}
            className="after:absolute after:inset-0">
            {sublease.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">
          {sublease.address}, {sublease.city}
        </p>
        <p className="mt-4 flex items-center gap-2 text-sm font-medium">
          <Icon
            name="calendar"
            className="size-4 shrink-0 text-brand"
          />
          {dates}
        </p>
        {room && <p className="mt-2 text-sm">{room}</p>}
        {sublease.sublet_reason && (
          <p className="mt-2 mb-4 text-xs leading-relaxed text-muted">
            {sublease.sublet_reason}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3">
          <p className="min-w-0 truncate text-xs text-muted">
            Posted by {sublease.posterName}
          </p>
          <Link
            href={listingHref(sublease.id)}
            className="relative z-10 inline-flex h-9 shrink-0 items-center gap-2 rounded-full bg-ink px-4 text-xs font-medium text-white hover:bg-ink-soft">
            View
            <Icon name="arrow" className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
