import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { listingHref } from "../listings/format";
import { getListing } from "../listings/listings";
import Footer from "../components/browse-listings/footer";
import ReviewPropertyCard from "../components/reviews/property-card";
import ReviewForm from "../components/reviews/review-form";
import { requireUser } from "../shared/auth";
import { getOwnReview } from "./review-draft";

export const metadata: Metadata = {
  title: "Resident review · PolyHousing",
  description:
    "Share your experience living at this property and help the next student make an informed choice."
};

export default async function ReviewsPage({
  searchParams
}: {
  searchParams: Promise<{
    listingId?: string | string[];
    mode?: string | string[];
  }>;
}) {
  await requireUser();
  const { listingId, mode } = await searchParams;
  if (listingId === undefined) redirect("/listings");
  if (typeof listingId !== "string") notFound();
  const listing = await getListing(listingId);
  if (!listing) notFound();
  const review = await getOwnReview(listing.id);
  const propertyHref = listingHref(listing.id);
  if (mode === "edit" && !review)
    redirect(`${propertyHref}#listing-reviews-title`);

  return (
    <div className="flex flex-1 flex-col bg-[#f7f8f4] font-[Arial,sans-serif] text-signup-title-green">
      <main className="mx-auto w-full max-w-[1320px] flex-1 px-5 pb-10 pt-8 sm:px-8 sm:pt-11 lg:px-10">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2.5 text-[11px] text-under-input">
          <Link href={propertyHref} className="hover:underline">
            {listing.address}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`${propertyHref}#listing-reviews-title`}
            className="hover:underline">
            Resident reviews
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">
            {review ? "Edit review" : "Write a review"}
          </span>
        </nav>
        <div className="mb-6 mt-7">
          <p className="text-[10px] font-bold text-poly-green-dark">
            SHARE YOUR LIVED EXPERIENCE
          </p>
          <h1 className="mt-1.5 text-[27px] leading-tight font-semibold sm:text-[32px]">
            {review
              ? "Edit your review"
              : "Help the next student make an informed choice."}
          </h1>
          <p className="mt-2 text-[13px] leading-5 text-under-input">
            {review
              ? "Update what students see about your experience."
              : "Tell students what living here was like"}
          </p>
        </div>
        <div className="grid items-start gap-7 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[288px_minmax(0,1fr)]">
          <ReviewPropertyCard listing={listing} reviewing />
          <ReviewForm
            key={`${listing.id}:${review?.id ?? "new"}`}
            listingId={listing.id}
            initialReview={review}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
