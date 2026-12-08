import Title from "../components/listing/titles";
import Bubble_text from "../components/bubble";
import Button from "../components/button";
import Image from "next/image";
import Listing_Summary from "../components/listing/summary";
import ImportantInformation from "../components/listing/important-information";
import ListingPricing from "../components/listing/pricing";
import type { ListingPricingProps } from "../components/listing/pricing";
import ListingReviews from "../components/listing/reviews";
import type { ListingReviewsProps } from "../components/listing/reviews";
import Link from "next/link";
<<<<<<< HEAD
=======
import Icon from "../components/browse-listings/icon-glyph";
import Footer from "../components/browse-listings/footer";

const gallery = [
  { src: "/posting/cedar-house.jpg", alt: "Front of house" },
  { src: "/posting/living-room.jpg", alt: "Living room" },
  { src: "/posting/kitchen.jpg", alt: "Kitchen" },
  { src: "/polyhouse-signup.jpg", alt: "Backyard" },
  {
    src: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=900&q=80",
    alt: "Bedroom"
  }
];
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068

const listingReviews: ListingReviewsProps = {
  averageRating: 4.6,
  reviewCount: 8,
  reviews: [
    {
      id: "maya-r",
      name: "Maya R.",
      residency: "Lived here Sep 2025 – Aug 2026",
      rating: 5,
      comment:
        "The shared spaces made living with roommates easy. Our landlord replied quickly when the dryer stopped working. Budget a little extra for winter gas bills."
    },
    {
      id: "alex-t",
      name: "Alex T.",
      residency: "Lived here Sep 2024 – Aug 2025",
      rating: 4,
      comment:
        "Quiet street and a manageable bike ride to campus. The rooms vary in size, so we agreed on the rent split before signing."
    }
  ],
  note: "Reviews reflect residents’ personal experiences, not a property inspection."
};

const listingPricing: ListingPricingProps = {
  rentLabel: "Base rent · entire home",
  baseRent: "$3,600 / month",
  availability: "Available Sep 1, 2027",
  estimatedMonthlyTotal: "$3,750–$3,830",
  estimateDescription: "Rent + estimated extra utilities",
  includedCosts: [
    { label: "Water & sewer", amount: "Included" },
    { label: "Trash collection", amount: "Included" },
    { label: "Two parking spaces", amount: "Included" }
  ],
  separateCosts: [
    { label: "Electricity & gas", amount: "Est. $100–$160/mo" },
    { label: "Internet", amount: "Est. $50–$70/mo" },
    { label: "Renter’s insurance", amount: "Provider varies" }
  ],
  fees: [
    {
      label: "Refundable security deposit",
      amount: "$3,600 · one time"
    },
    { label: "Application fee", amount: "$35 per applicant" }
  ],
  note: "Estimates are landlord-provided for the entire home, not a quote. Usage and provider rates may vary; insurance is not included in the total above."
};

export default function ListingPage() {
  return (
<<<<<<< HEAD
    <div className="bg-poly-green-light min-h-screen">
      <div className="mx-auto max-w-7xl py-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <Title address="1248 Cedar St, San Luis Obispo, CA 93405 · Anholm">
              Cedar House
            </Title>
            <div className="flex flex-row gap-3 mt-5">
=======
    <div className="flex min-h-screen flex-col">
      <main className="shell pt-8 pb-24 md:pt-12">
        <Link
          href="/listings"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm ring-1 ring-line ring-inset transition-colors hover:bg-sand">
          <Icon name="arrow" className="size-4 rotate-180" />
          All homes
        </Link>

        {/* Header */}
        <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Title address="1248 Cedar St, San Luis Obispo, CA 93405 · Anholm">
              Cedar <span className="font-serif font-normal italic">House</span>
            </Title>
            <div className="mt-5 flex flex-wrap gap-2">
              <Bubble_text variant="Review" rating={4.6} reviews={8}>
                Hello
              </Bubble_text>
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
              <Bubble_text variant="Message">
                Students welcome
              </Bubble_text>
              <Bubble_text variant="Message">
                Available Sep 1, 2027
              </Bubble_text>
<<<<<<< HEAD
              <Bubble_text
                variant="Review"
                rating={4.6}
                reviews={8}>
                Hello
              </Bubble_text>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="white" className="w-28 h-12">
              Share
            </Button>
            <Button variant="white" className="w-28 h-12">
=======
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="white">Share</Button>
            <Button variant="white">
              <Icon name="bookmark" className="size-4" />
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
              Save
            </Button>
          </div>
        </div>

        {/* Gallery */}
<<<<<<< HEAD
        <div className="mt-8 grid h-[350px] grid-cols-3 grid-rows-2 gap-3">
          <div className="relative col-span-2 row-span-2">
            <Image
              src="/polyhouse-signup.jpg"
              alt="Front of house"
              fill
              className="rounded-2xl object-cover"
            />
          </div>
          <div className="relative">
            <Image
              src="/polyhouse-signup.jpg"
              alt="Living room"
              fill
              className="rounded-2xl object-cover"
            />
          </div>
          <div className="relative">
            <Image
              src="/polyhouse-signup.jpg"
              alt="Kitchen"
              fill
              className="rounded-2xl object-cover"
            />
          </div>
        </div>

        {/* Main + sidebar */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-2xl border border-border-inputs p-6">
              <p className="text-sm font-semibold">
                3 bedrooms · 2 bathrooms · 2 parking spaces
              </p>
              <h2 className="mt-4 text-xl font-bold">
                A little more room for your college years.
              </h2>
              <p className="mt-2 text-sm text-under-input">
=======
        <div className="mt-8 grid grid-cols-2 gap-2 md:h-[540px] md:grid-cols-4 md:grid-rows-2 md:gap-3">
          {gallery.map((photo, i) => (
            <div
              key={photo.alt}
              className={`relative overflow-hidden rounded-[1.25rem] bg-sand md:rounded-[1.75rem] ${
                i === 0
                  ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto"
                  : "aspect-[4/3] md:aspect-auto"
              }`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                unoptimized
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* Main + sidebar */}
        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_380px] lg:gap-8">
          <div className="flex flex-col gap-6">
            <div className="surface p-6 md:p-8">
              <div className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-6">
                {[
                  ["3", "bedrooms"],
                  ["2", "bathrooms"],
                  ["2", "parking spaces"]
                ].map(([n, label]) => (
                  <p key={label} className="flex items-baseline gap-2">
                    <span className="text-3xl font-medium tracking-tight">{n}</span>
                    <span className="text-sm text-muted">{label}</span>
                  </p>
                ))}
              </div>
              <h2 className="mt-6 text-2xl font-medium tracking-tight">
                A little more room for your college years.
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
                A bright, single-story home in Anholm with a
                shared living room, sunny backyard and room for
                a dining table. A bike-friendly route connects
                to campus and downtown.
              </p>
<<<<<<< HEAD
              <div className="mt-4 flex flex-wrap gap-2">
=======
              <div className="mt-6 flex flex-wrap gap-2">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
                <Bubble_text variant="Message">
                  In-unit laundry
                </Bubble_text>
                <Bubble_text variant="Message">
                  Private backyard
                </Bubble_text>
                <Bubble_text variant="Message">
                  Dishwasher
                </Bubble_text>
                <Bubble_text variant="Message">
                  Bike storage
                </Bubble_text>
              </div>
            </div>
            <ImportantInformation viewerRole="user" />
            <ListingPricing {...listingPricing} />
            <ListingReviews
              {...listingReviews}
              action={
<<<<<<< HEAD
                <Link href = "/reviews">
                 <Button
                  variant="white"
                  className="flex items-center gap-2 px-4 py-3 font-semibold !text-signup-title-green">
                  Write a review
                </Button>
                </Link>

=======
                <Link
                  href="/reviews"
                  className="inline-flex h-10 items-center rounded-full bg-white px-4 text-sm font-medium ring-1 ring-line ring-inset transition-colors hover:bg-sand">
                  Write a review
                </Link>
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
              }
            />
          </div>

<<<<<<< HEAD
          <aside>
            <Listing_Summary />
          </aside>
        </div>
      </div>
=======
          <aside className="lg:sticky lg:top-24">
            <Listing_Summary />
          </aside>
        </div>
      </main>
      <Footer />
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
    </div>
  );
}
