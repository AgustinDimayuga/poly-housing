import Image from "next/image";
import Button from "../button";
import Icon from "../browse-listings/icon-glyph";
import type { Sublease } from "./data";

export default function SubleaseCard({
  sublease
}: {
  sublease: Sublease;
}) {
  return (
    <article className="group surface flex min-w-0 flex-col overflow-hidden p-2 transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-sand">
        <Image
          src={sublease.image}
          alt={sublease.imageAlt}
          fill
          unoptimized
          sizes="(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="glass absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-medium text-ink">
          Summer · {sublease.duration}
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
            ${sublease.rent.toLocaleString("en-US")}
            <span className="text-sm font-normal text-muted"> / mo</span>
          </p>
          <span className="rounded-full bg-sand px-2.5 py-1 text-[11px] font-medium">
            Students welcome
          </span>
        </div>
        <h3 className="mt-1.5 text-[15px] font-medium">{sublease.title}</h3>
        <p className="mt-1 text-sm text-muted">{sublease.address}</p>
        <p className="mt-4 flex items-center gap-2 text-sm font-medium">
          <Icon
            name="calendar"
            className="size-4 shrink-0 text-brand"
          />
          {sublease.dates}
        </p>
        <p className="mt-2 text-sm">{sublease.room}</p>
        <p className="mt-2 mb-4 text-xs leading-relaxed text-muted">
          {sublease.utilities}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3">
          <p className="min-w-0 truncate text-xs text-muted">
            Posted by {sublease.student}
          </p>
          <Button variant="primary" size="sm" className="shrink-0">
            View
            <Icon name="arrow" className="size-3.5" />
          </Button>
        </div>
      </div>
    </article>
  );
}
