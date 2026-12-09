"use client";

import Link, { useLinkStatus } from "next/link";
import { useEffect } from "react";
import Icon from "./icon-glyph";

type PageLink = { page: number; href: string };

// Rendered inside each <Link>. useLinkStatus flips to pending as soon
// as the navigation (and its Suspense fallback) starts, and the effect
// fires after that fallback has painted - so the skeleton is already on
// screen by the time we scroll, instead of the scroll racing ahead of it.
function ScrollToTopWhenPending() {
  const { pending } = useLinkStatus();
  useEffect(() => {
    if (pending) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pending]);
  return null;
}

export default function PaginationNav({
  pages,
  currentPage,
  nextHref
}: {
  pages: PageLink[];
  currentPage: number;
  nextHref: string | null;
}) {
  return (
    <nav
      aria-label="Results pages"
      className="mt-12 flex flex-wrap justify-center gap-2">
      {pages.map(({ page, href }) => (
        <Link
          key={page}
          href={href}
          scroll={false}
          aria-current={page === currentPage ? "page" : undefined}
          className={`grid size-11 place-items-center rounded-full text-sm font-medium transition-colors ${
            page === currentPage
              ? "bg-ink text-white"
              : "bg-white ring-1 ring-line ring-inset hover:bg-sand"
          }`}>
          {page}
          <ScrollToTopWhenPending />
        </Link>
      ))}
      {nextHref && (
        <Link
          href={nextHref}
          scroll={false}
          className="flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium ring-1 ring-line ring-inset hover:bg-sand">
          Next
          <Icon name="arrow" className="size-4" />
          <ScrollToTopWhenPending />
        </Link>
      )}
    </nav>
  );
}
