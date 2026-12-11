"use server";

import { cookies } from "next/headers";
import {
  selectedExtraLabels,
  type ListingEditSubmission
} from "./edit-fields";
import {
  saveListingEdit,
  verifyListingPhotos
} from "./edit-listing";
import { getUser } from "../shared/auth";
import { MAX_BATHROOMS, MIN_BATHROOMS } from "../shared/constants";
import {
  amenities,
  propertyTypes,
  rentInclusions
} from "./fields";
import {
  MAX_PHOTO_BYTES,
  MAX_POSTING_PHOTOS,
  photoExtension
} from "./photo-files";
import {
  listingPhotoPath,
  photoKeyPattern,
  photoStorage,
  uuidPattern
} from "./photo-storage";

const detailFields = [
  "title",
  "propertyType",
  "state",
  "zip",
  "leaseLength",
  "residents",
  "requirements",
  "deposit",
  "applicationFee",
  "electricityEstimate",
  "internetEstimate",
  "insurance",
  "recurring",
  "costNotes",
  "role",
  "contactName",
  "business",
  "phone",
  "email",
  "contactMethod",
  "applicationDestination"
];
const confirmations = ["students", "authorized", "guidelines"];
const detailCheckboxes = [
  ...confirmations,
  "cosigners",
  "flexible",
  "showContact"
];

type PublishResult = { id: number } | { error: string };
type PhotoUpload = { key: string; type: string; size: number };

function validPhotoKeys(publishKey: string, keys: string[]) {
  return (
    uuidPattern.test(publishKey) &&
    keys.length <= MAX_POSTING_PHOTOS &&
    new Set(keys).size === keys.length &&
    keys.every((key) => photoKeyPattern.test(key))
  );
}

export async function prepareListingPhotoUploads(
  publishKey: string,
  photos: PhotoUpload[]
) {
  if (
    !validPhotoKeys(
      publishKey,
      photos.map(({ key }) => key)
    ) ||
    photos.some(
      ({ key, type, size }) =>
        !photoExtension(type) ||
        !key.endsWith(`.${photoExtension(type)}`) ||
        !Number.isSafeInteger(size) ||
        size < 1 ||
        size > MAX_PHOTO_BYTES
    )
  ) {
    return {
      error:
        "Choose up to 10 JPG or PNG photos, each 10 MB or less."
    };
  }

  try {
    const user = await getUser();
    if (!user)
      return { error: "Sign in to upload listing photos." };
    const storage = photoStorage();
    if (!storage)
      return {
        error: "Listing photo storage is not configured yet."
      };

    const uploads = await Promise.all(
      photos.map(async ({ key, type, size }) => {
        const path = listingPhotoPath(user.id, publishKey, key);
        const existing = await storage.info(path);
        if (existing) {
          if (existing.size !== size || existing.type !== type)
            throw new Error("Stored photo metadata differs");
          return { key, url: null };
        }
        return { key, url: await storage.signUpload(path) };
      })
    );
    return { uploads };
  } catch {
    return {
      error: "Couldn't prepare the photo uploads. Try again."
    };
  }
}

export async function publishListing(
  form: FormData,
  publishKey: string,
  photoKeys: string[] = [],
  edit?: ListingEditSubmission
): Promise<PublishResult> {
  const token = (await cookies()).get("session")?.value;
  if (!token)
    return { error: "Sign in to publish your listing." };

  function read(name: string) {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  }

  function checked(name: string) {
    return read(name) === "yes";
  }

  const required = [
    "title",
    "propertyType",
    "state",
    "zip",
    "city",
    "address",
    "description",
    "bedrooms",
    "bathrooms",
    "rent",
    "deposit",
    "available",
    "leaseLength",
    "residents",
    "role",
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
    "available"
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
      error:
        "Confirm the student eligibility and publishing requirements."
    };
  }
  if (
    (!edit || read("propertyType")) &&
    !propertyTypes.includes(read("propertyType"))
  ) {
    return { error: "Choose a property type." };
  }

  const bedrooms = Number(read("bedrooms"));
  const bathrooms = Number(read("bathrooms"));
  const area = read("area") ? Number(read("area")) : null;
  const rent = Number(read("rent"));
  if (
    !Number.isInteger(bedrooms) ||
    bedrooms < 0 ||
    !Number.isInteger(bathrooms * 2) ||
    bathrooms < MIN_BATHROOMS ||
    bathrooms > MAX_BATHROOMS ||
    (area !== null && (!Number.isInteger(area) || area < 1)) ||
    !Number.isFinite(rent) ||
    rent < 0
  ) {
    return {
      error:
        "Check the bedroom count, bathrooms, floor area, and monthly rent."
    };
  }

  const available = read("available");
  const leaseEnd = read("leaseEnd");
  if (leaseEnd && available >= leaseEnd) {
    return {
      error:
        "The lease end date must be after the move-in date."
    };
  }

  if (!edit && photoKeys.length > 0) {
    if (!validPhotoKeys(publishKey, photoKeys))
      return {
        error: "Check your listing photos and try again."
      };
    try {
      const user = await getUser();
      if (!user)
        return {
          error: "Sign in to publish your listing photos."
        };
      const storage = photoStorage();
      if (!storage)
        return {
          error: "Listing photo storage is not configured yet."
        };
      if (
        !(await verifyListingPhotos(
          user.id,
          storage,
          publishKey,
          photoKeys
        ))
      )
        return {
          error:
            "Some photos didn't finish uploading. Try publishing again."
        };
    } catch {
      return {
        error:
          "Couldn't verify the photo uploads. Try publishing again."
      };
    }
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
    type:
      !edit && read("propertyType") === "Subleasing"
        ? "SUBLEASE"
        : "RENT",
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

  if (edit)
    return saveListingEdit(
      token,
      edit,
      publishKey,
      read("status"),
      fields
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
          photo_keys: photoKeys
        })
      }
    );

    if (response.status === 401)
      return {
        error: "Your session expired. Sign in again to publish."
      };
    if (response.status === 403)
      return {
        error: "Only realtor accounts can post rentals."
      };
    if (response.status === 422)
      return {
        error: "Check the listing details and try again."
      };

    if (response.ok) {
      const { id } = await response.json();
      if (Number.isSafeInteger(id) && id > 0) return { id };
    }
  } catch {
    return {
      error:
        "Couldn't reach the listing service. Try publishing again."
    };
  }

  return {
    error: "The listing couldn't be published. Try again."
  };
}
