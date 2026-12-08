import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Bubble from "../components/bubble";
import Footer from "../components/browse-listings/footer";
import Icon from "../components/browse-listings/icon-glyph";
import ImportantInformation from "../components/listing/important-information";
import ListingPricing from "../components/listing/pricing";
import ListingReviews from "../components/listing/reviews";
import ListingSummary from "../components/listing/summary";
import Title from "../components/listing/titles";
import BookmarkButton from "../components/saved/bookmark-button";
import { formatDate, formatPrice } from "../listings/format";
import { getListing } from "../listings/listings";
import { getSavedListings } from "../saved/listings";
import { requireUser } from "../shared/auth";

type PublicReview = {
  id: number;
  name: string;
  moveInYear: number;
  moveOutYear: number | null;
  rating: number;
  title: string;
  comment: string;
  budget: string;
  advice: string;
};

export default async function ListingPage({
  searchParams
}: {
  searchParams: Promise<{ listingId?: string | string[] }>;
}) {
  const { listingId } = await searchParams;
  if (listingId === undefined) redirect("/listings");
  if (typeof listingId !== "string") notFound();
  await requireUser();
  const listing = await getListing(listingId);
  if (!listing) notFound();
  const [response, savedListings] = await Promise.all([
    fetch(`${process.env.API_URL}/reviews/${listing.id}`, {
      cache: "no-store"
    }),
    getSavedListings()
  ]);
  if (!response.ok)
    throw new Error("Could not load listing reviews.");
  const reviews: PublicReview[] = await response.json();

  const details = listing.details ?? {};
  const location = [
    listing.city,
    [details.state, details.zip].filter(Boolean).join(" ")
  ]
    .filter(Boolean)
    .join(", ");
  const address = [listing.address, location]
    .filter(Boolean)
    .join(", ");
  const availability = listing.available_from
    ? `Available ${formatDate(listing.available_from)}`
    : "Availability to be confirmed";
  const propertyType =
    details.propertyType ??
    (listing.type === "SUBLEASE" ? "Sublease" : "Rental");
  const rent = formatPrice(listing.monthly_price);
  const averageRating = reviews.length
    ? reviews.reduce(
        (total, review) => total + review.rating,
        0
      ) / reviews.length
    : 0;
  const information = [
    details.leaseLength && `Lease term: ${details.leaseLength}`,
    listing.available_to &&
      `Available through ${formatDate(listing.available_to)}`,
    details.residents &&
      `Maximum residents: ${details.residents}`,
    details.cosigners && "Co-signers accepted.",
    details.flexible && "Move-in date is flexible.",
    details.requirements
  ]
    .filter(Boolean)
    .join("\n");
  const includedCosts = (details.rentInclusions ?? []).map(
    (label) => ({ label, amount: "Included" })
  );
  const separateCosts = [
    {
      label: "Electricity & gas",
      amount: details.electricityEstimate
    },
    { label: "Internet", amount: details.internetEstimate },
    {
      label: "Other required expense",
      amount: details.insurance
    },
    { label: "Other recurring fees", amount: details.recurring }
  ].flatMap(({ label, amount }) =>
    amount ? [{ label, amount }] : []
  );
  const fees = [
    {
      label: "Refundable security deposit",
      amount: details.deposit
    },
    {
      label: "Application fee per person",
      amount: details.applicationFee
    }
  ].flatMap(({ label, amount }) =>
    amount && Number.isFinite(Number(amount))
      ? [{ label, amount: formatPrice(Number(amount)) }]
      : []
  );
  const stats = [
    {
      value: listing.bedroom || "Studio",
      label:
        listing.bedroom === 0
          ? ""
          : listing.bedroom === 1
            ? "bedroom"
            : "bedrooms"
    },
    {
      value: listing.bathroom,
      label: listing.bathroom === 1 ? "bathroom" : "bathrooms"
    }
  ];
  if (listing.square_ft !== null)
    stats.push({
      value: listing.square_ft.toLocaleString("en-US"),
      label: "sq ft"
    });
  const photos = listing.photo_paths ?? [];

  return (
    <div className="flex min-h-screen flex-col">
      <main className="shell pt-8 pb-24 md:pt-12">
        <Link
          href="/listings"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm ring-1 ring-line ring-inset transition-colors hover:bg-sand">
          <Icon name="arrow" className="size-4 rotate-180" />
          All homes
        </Link>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Title address={details.title ? address : location}>
              {details.title || listing.address}
            </Title>
            <div className="mt-5 flex flex-wrap gap-2">
              {reviews.length > 0 && (
                <Bubble
                  variant="Review"
                  rating={averageRating}
                  reviews={reviews.length}>
                  Resident rating
                </Bubble>
              )}
              <Bubble variant="Message">{propertyType}</Bubble>
              {details.students && (
                <Bubble variant="Message">
                  Students welcome
                </Bubble>
              )}
              <Bubble variant="Message">{availability}</Bubble>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <BookmarkButton
              key={listing.id}
              listingId={listing.id}
              address={listing.address}
              saved={savedListings.some(
                (saved) => saved.id === listing.id
              )}
            />
            <Link
              href="#listing-reviews-title"
              className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-white hover:bg-ink-soft">
              Read reviews
            </Link>
          </div>
        </div>

        {photos.length > 0 && (
          <div
            className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3"
            aria-label="Listing photos">
            {photos.map((path, index) => (
              <div
                key={path}
                className={`relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-sand md:rounded-[1.75rem] ${
                  index === 0
                    ? photos.length === 1
                      ? "col-span-full max-h-[540px]"
                      : "col-span-2 md:row-span-2 md:aspect-auto"
                    : ""
                }`}>
                <Image
                  src={`/api/listing-photos/${listing.id}/${index}`}
                  alt={`Photo ${index + 1} of ${listing.address}`}
                  fill
                  unoptimized
                  sizes={
                    index === 0
                      ? "(min-width: 768px) 50vw, 100vw"
                      : "(min-width: 768px) 25vw, 50vw"
                  }
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
          <div className="flex min-w-0 flex-col gap-6">
            <section className="surface p-6 md:p-8">
              <div className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-6">
                {stats.map(({ value, label }) => (
                  <p
                    key={label}
                    className="flex items-baseline gap-2">
                    <span className="text-3xl font-medium tracking-tight">
                      {value}
                    </span>
                    {label && (
                      <span className="text-sm text-muted">
                        {label}
                      </span>
                    )}
                  </p>
                ))}
              </div>
              <h2 className="mt-6 text-2xl font-medium tracking-tight">
                About this home
              </h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-muted">
                {listing.description}
              </p>
              {listing.amenities.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {listing.amenities.map((amenity, index) => (
                    <Bubble
                      key={`${amenity}-${index}`}
                      variant="Message">
                      {amenity}
                    </Bubble>
                  ))}
                </div>
              )}
            </section>
            {information && (
              <ImportantInformation information={information} />
            )}
            <ListingPricing
              rentLabel="Monthly rent"
              baseRent={rent}
              availability={availability}
              includedCosts={includedCosts}
              separateCosts={separateCosts}
              fees={fees}
              note={details.costNotes}
            />
            <ListingReviews
              averageRating={averageRating}
              reviewCount={reviews.length}
              reviews={reviews.map((review) => ({
                id: String(review.id),
                name: review.name,
                residency:
                  review.moveOutYear === null
                    ? `Resident since ${review.moveInYear}`
                    : review.moveInYear === review.moveOutYear
                      ? `Lived here in ${review.moveInYear}`
                      : `Lived here ${review.moveInYear}–${review.moveOutYear}`,
                rating: review.rating,
                title: review.title,
                comment: review.comment,
                budget: review.budget,
                advice: review.advice
              }))}
              action={
                <Link
                  href={`/reviews?listingId=${listing.id}`}
                  className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-ink-soft">
                  Write a review
                </Link>
              }
            />
          </div>
          <aside className="order-first lg:sticky lg:top-24 lg:order-none">
            <ListingSummary
              rent={rent}
              availability={availability}
              contactName={details.contactName}
              role={details.role}
              business={details.business}
              email={details.email}
              phone={details.phone}
            />
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
