import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/browse-listings/footer";
import Icon from "../components/browse-listings/icon-glyph";
import DashboardListingRow from "../components/dashboard/listing-row";
import { requireUser } from "../shared/auth";
import { getMyListings } from "./listings";

export const metadata: Metadata = {
  title: "Your listings | PolyHousing"
};

export default async function DashboardPage() {
  const user = await requireUser();
  const isRealtor = user.role === "REALTOR";
  const postHref = isRealtor ? "/posting" : "/subleasings/post";

  const overview = await getMyListings();

  const stats: {
    label: string;
    value: string | number;
    icon?: "bookmark";
    detail?: string;
  }[] = [
    {
      label: "Listings posted",
      value: overview.total_listings
    },
    {
      label: "Showing now",
      value: overview.active_listings
    },
    {
      label: "Saved by students",
      value: overview.total_saved,
      icon: "bookmark"
    },
    {
      label: "Average rating",
      value: overview.avg_rating
        ? overview.avg_rating.toFixed(1)
        : "—",
      detail:
        overview.review_count > 0
          ? `${overview.review_count} ${overview.review_count === 1 ? "review" : "reviews"}`
          : "No reviews yet"
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <main className="shell pt-10 pb-24 md:pt-16">
        <section className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4 text-brand">
              {isRealtor
                ? "Realtor dashboard"
                : "Student dashboard"}
            </p>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1] font-medium tracking-[-0.035em]">
              Your{" "}
              <span className="font-serif font-normal italic">
                {isRealtor ? "listings." : "posts."}
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              Everything you’ve posted, how students are
              responding, and what’s still showing.
            </p>
          </div>
          <Link
            href={postHref}
            className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink-soft md:self-auto">
            <Icon name="plus" className="size-4" />
            {isRealtor ? "Post a listing" : "Post a sublease"}
          </Link>
        </section>

        <section
          aria-label="Overview"
          className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="surface p-5">
              <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
                {stat.icon && (
                  <Icon name={stat.icon} className="size-3.5" />
                )}
                {stat.label}
              </p>
              <p className="mt-2 text-3xl font-medium tracking-tight">
                {stat.value}
              </p>
              {stat.detail && (
                <p className="mt-1 text-xs text-muted">
                  {stat.detail}
                </p>
              )}
            </div>
          ))}
        </section>

        <section aria-label="Your listings" className="mt-10">
          <h2 className="text-xl font-medium tracking-tight">
            {overview.total_listings}{" "}
            {overview.total_listings === 1
              ? "listing"
              : "listings"}
          </h2>
          {overview.listings.length > 0 ? (
            <ul className="mt-6 flex flex-col gap-4">
              {overview.listings.map((listing) => (
                <DashboardListingRow
                  key={listing.id}
                  listing={listing}
                />
              ))}
            </ul>
          ) : (
            <p className="surface mt-6 p-8 text-center text-sm text-muted">
              {isRealtor
                ? "You haven’t posted a listing yet."
                : "You haven’t posted a sublease yet."}{" "}
              <Link
                href={postHref}
                className="font-medium text-ink underline">
                Post your first one
              </Link>
              .
            </p>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
