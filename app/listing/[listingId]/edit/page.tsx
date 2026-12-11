import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import Footer from "../../../components/browse-listings/footer";
import CreatePostingForm from "../../../components/create-posting/create-posting-form";
import CreateSubleaseForm from "../../../components/create-sublease/create-sublease-form";
import type { Listing } from "../../../listings/listings";
import type { ListingEdit } from "../../../posting/edit-fields";
import {
  amenities,
  rentInclusions
} from "../../../posting/fields";
import { MAX_LISTING_ID } from "../../../shared/constants";

export const metadata: Metadata = {
  title: "Edit listing | PolyHousing"
};

type EditableListing = Listing & {
  details: Record<string, string | boolean | string[]>;
  sublease: {
    unit_type: string;
    roommates_remaining: number;
    furnished: boolean;
    security_deposit: number | null;
    sublet_reason: string | null;
  } | null;
};

function editFields(listing: EditableListing): ListingEdit {
  const { details, sublease } = listing;
  const values: Record<string, string> = Object.fromEntries(
    Object.entries(details).flatMap(([name, value]) => {
      if (typeof value === "string") return [[name, value]];
      return value === true ? [[name, "yes"]] : [];
    })
  );
  const inclusions = Array.isArray(details.rentInclusions)
    ? details.rentInclusions
    : [];
  const extraAmenities = listing.amenities.filter(
    (label) => !amenities.some(([, option]) => option === label)
  );
  const extraRentInclusions = inclusions.filter(
    (label) =>
      !rentInclusions.some(([, option]) => option === label)
  );
  for (const [options, selected, prefix, extras] of [
    [amenities, listing.amenities, "amenity:", extraAmenities],
    [
      rentInclusions,
      inclusions,
      "inclusion:",
      extraRentInclusions
    ]
  ] as const) {
    for (const [key, label] of options) {
      if (selected.includes(label)) values[key] = "yes";
    }
    for (const label of extras) values[prefix + label] = "yes";
  }

  Object.assign(values, {
    address: listing.address,
    city: listing.city,
    description: listing.description,
    bedrooms: String(listing.bedroom),
    bathrooms: String(listing.bathroom),
    area: String(listing.square_ft ?? ""),
    rent: String(listing.monthly_price),
    available: listing.available_from ?? "",
    leaseEnd: listing.available_to ?? "",
    status: listing.status
  });
  if (listing.type === "SUBLEASE") {
    Object.assign(values, {
      unitType: sublease?.unit_type ?? "",
      roommatesRemaining: String(
        sublease?.roommates_remaining ?? ""
      ),
      furnished: sublease?.furnished ? "yes" : "",
      deposit: String(sublease?.security_deposit ?? ""),
      subletReason: sublease?.sublet_reason ?? ""
    });
  }
  return {
    id: listing.id,
    values,
    photos: listing.photo_paths ?? [],
    extraAmenities: [...new Set(extraAmenities)],
    extraRentInclusions: [...new Set(extraRentInclusions)]
  };
}

export default async function EditListingPage({
  params
}: {
  params: Promise<{ listingId: string }>;
}) {
  const { listingId } = await params;
  if (
    !/^[1-9]\d{0,9}$/.test(listingId) ||
    Number(listingId) > MAX_LISTING_ID
  )
    notFound();

  const token = (await cookies()).get("session")?.value;
  if (!token) redirect("/login");
  const response = await fetch(
    `${process.env.API_URL}/listings/${listingId}/edit`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store"
    }
  );
  if (response.status === 401) redirect("/login");
  if (response.status === 404 || response.status === 403)
    notFound();
  if (!response.ok)
    throw new Error("Could not load the listing editor.");

  const listing: EditableListing = await response.json();
  const edit = editFields(listing);

  return (
    <main className="flex flex-1 flex-col">
      {listing.type === "SUBLEASE" ? (
        <CreateSubleaseForm edit={edit} />
      ) : (
        <CreatePostingForm edit={edit} />
      )}
      <Footer />
    </main>
  );
}
