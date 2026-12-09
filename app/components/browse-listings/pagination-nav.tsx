"use client";

import Link from "next/link";
import Icon from "./icon-glyph";

type PageLink = { page: number; href: string };

// Scrolling to top and letting Next.js swap in the loading.tsx
// skeleton both wait on the same navigation to resolve by default,
// which is why the page used to sit still for a moment before
// jumping to the top. Scrolling here, synchronously on click,
// decouples the two so the user sees the jump instantly while the
// next page streams in behind it.
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "instant" });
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
          onClick={scrollToTop}
          aria-current={page === currentPage ? "page" : undefined}
          className={`grid size-11 place-items-center rounded-full text-sm font-medium transition-colors ${
            page === currentPage
              ? "bg-ink text-white"
              : "bg-white ring-1 ring-line ring-inset hover:bg-sand"
          }`}>
          {page}
        </Link>
      ))}
      {nextHref && (
        <Link
          href={nextHref}
          scroll={false}
          onClick={scrollToTop}
          className="flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium ring-1 ring-line ring-inset hover:bg-sand">
          Next
          <Icon name="arrow" className="size-4" />
        </Link>
      )}
    </nav>
  );
}
