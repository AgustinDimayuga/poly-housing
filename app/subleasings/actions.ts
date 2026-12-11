"use server";

import { cookies } from "next/headers";
import {
  selectedExtraLabels,
  type ListingEditSubmission
} from "../posting/edit-fields";
import { saveListingEdit } from "../posting/edit-listing";
import { amenities, rentInclusions } from "../posting/fields";
import { unitTypes } from "./fields";
import { MAX_BATHROOMS, MIN_BATHROOMS } from "../shared/constants";

const detailFields = [
  "title",
  "state",
  "zip",
  "requirements",
  "electricityEstimate",
  "internetEstimate",
  "insurance",
  "recurring",
  "costNotes",
  "contactName",
  "phone",
  "email",
  "contactMethod"
];
const confirmations = ["students", "authorized", "guidelines"];
const detailCheckboxes = [...confirmations, "showContact"];

type PublishResult = { id: number } | { error: string };

export async function publishSublease(
  form: FormData,
  publishKey: string,
  photoKeys: string[] = [],
  edit?: ListingEditSubmission
): Promise<PublishResult> {
  const token = (await cookies()).get("session")?.value;
  if (!token)
    return { error: "Sign in to post your sublease." };

  function read(name: string) {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  }

  function checked(name: string) {
    return read(name) === "yes";
  }

  const required = [
    "title",
    "state",
    "zip",
    "city",
    "address",
    "description",
    "bedrooms",
    "bathrooms",
    "rent",
    "available",
    "leaseEnd",
    "unitType",
    "roommatesRemaining",
    "contactName",
    "phone",
    "email"
  ];
  const requiredOnEdit = [
    "city",
    "address",
    "bedrooms",
    "bathrooms",
    "rent",
    "available",
    "unitType",
    "roommatesRemaining"
  ];
  if (
    (edit ? requiredOnEdit : required).some(
      (name) => !read(name)
    )
  ) {
    return {
      error: "Complete the required fields."
    };
  }
  if (!edit && !confirmations.every(checked)) {
    return {
      error: "Confirm the eligibility and posting requirements."
    };
  }
  if (
    !unitTypes.some(([value]) => value === read("unitType"))
  ) {
    return { error: "Choose a unit type." };
  }

  const bedrooms = Number(read("bedrooms"));
  const bathrooms = Number(read("bathrooms"));
  const area = read("area") ? Number(read("area")) : null;
  const rent = Number(read("rent"));
  const deposit = read("deposit")
    ? Number(read("deposit"))
    : null;
  const roommatesRemaining = Number(read("roommatesRemaining"));
  if (
    !Number.isInteger(bedrooms) ||
    bedrooms < 0 ||
    !Number.isInteger(bathrooms * 2) ||
    bathrooms < MIN_BATHROOMS ||
    bathrooms > MAX_BATHROOMS ||
    (area !== null && (!Number.isInteger(area) || area < 1)) ||
    !Number.isFinite(rent) ||
    rent < 0 ||
    (deposit !== null &&
      (!Number.isFinite(deposit) || deposit < 0)) ||
    !Number.isInteger(roommatesRemaining) ||
    roommatesRemaining < 0
  ) {
    return {
      error:
        "Check the bedroom count, bathrooms, floor area, rent, deposit and roommate count."
    };
  }

  const available = read("available");
  const leaseEnd = read("leaseEnd");
  if (leaseEnd && available >= leaseEnd) {
    return {
      error: "The move-out date must be after the move-in date."
    };
  }

  const selectedLabels = (options: string[][]) =>
    options
      .filter(([name]) => checked(name))
      .map(([, label]) => label);
  const details = {
    ...Object.fromEntries(
      detailFields.map((name) => [name, read(name)])
    ),
    ...Object.fromEntries(
      detailCheckboxes.map((name) => [name, checked(name)])
    ),
    rentInclusions: [
      ...selectedLabels(rentInclusions),
      ...(edit ? selectedExtraLabels(form, "inclusion:") : [])
    ]
  };

  const fields = {
    city: read("city"),
    type: "SUBLEASE",
    bedroom: bedrooms,
    bathroom: bathrooms,
    square_ft: area,
    monthly_price: rent,
    available_from: available,
    available_to: leaseEnd || null,
    address: read("address"),
    description: read("description"),
    amenities: [
      ...selectedLabels(amenities),
      ...(edit ? selectedExtraLabels(form, "amenity:") : [])
    ],
    posting_details: details
  };
  const sublease = {
    unit_type: read("unitType"),
    roommates_remaining: roommatesRemaining,
    furnished: checked("furnished"),
    security_deposit: deposit,
    sublet_reason: read("subletReason") || null
  };

  if (edit)
    return saveListingEdit(
      token,
      edit,
      publishKey,
      read("status"),
      { ...fields, sublease }
    );

  try {
    const response = await fetch(
      `${process.env.API_URL}/listings/publish`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...fields,
          campus: "Cal Poly SLO",
          status: "SHOWING",
          publish_key: publishKey,
          photo_keys: photoKeys,
          ...sublease
        })
      }
    );

    if (response.status === 401)
      return {
        error: "Your session expired. Sign in again to post."
      };
    if (response.status === 403)
      return {
        error: "Only student accounts can post subleases."
      };
    if (response.status === 422)
      return {
        error: "Check the sublease details and try again."
      };

    if (response.ok) {
      const { id } = await response.json();
      if (Number.isSafeInteger(id) && id > 0) return { id };
    }
  } catch {
    return {
      error:
        "Couldn't reach the listing service. Try posting again."
    };
  }

  return {
    error: "The sublease couldn't be posted. Try again."
  };
}
