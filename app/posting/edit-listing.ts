import "server-only";

import { revalidatePath } from "next/cache";
import { listingEditHref } from "../listings/format";
import { getUser } from "../shared/auth";
import { MAX_LISTING_ID } from "../shared/constants";
import {
  type ListingEditSubmission,
  listingStatuses
} from "./edit-fields";
import {
  MAX_PHOTO_BYTES,
  MAX_POSTING_PHOTOS,
  photoExtension
} from "./photo-files";
import {
  listingPhotoPath,
  photoKeyPattern,
  photoPathPattern,
  photoStorage,
  uuidPattern
} from "./photo-storage";

export async function verifyListingPhotos(
  userId: number,
  storage: NonNullable<ReturnType<typeof photoStorage>>,
  uploadKey: string,
  keys: string[]
) {
  const checks = await Promise.all(
    keys.map(async (key) => {
      const info = await storage.info(
        listingPhotoPath(userId, uploadKey, key)
      );
      const extension = info && photoExtension(info.type);
      return (
        info &&
        info.size > 0 &&
        info.size <= MAX_PHOTO_BYTES &&
        extension &&
        key.endsWith(`.${extension}`)
      );
    })
  );
  return checks.every(Boolean);
}

export async function saveListingEdit(
  token: string,
  edit: ListingEditSubmission,
  uploadKey: string,
  status: string,
  fields: object
): Promise<{ id: number } | { error: string }> {
  if (
    !Number.isInteger(edit.id) ||
    edit.id < 1 ||
    edit.id > MAX_LISTING_ID ||
    !listingStatuses.some(([value]) => value === status)
  )
    return { error: "Check the listing status and try again." };

  if (
    !uuidPattern.test(uploadKey) ||
    edit.photos.length > MAX_POSTING_PHOTOS ||
    new Set(edit.photos).size !== edit.photos.length ||
    edit.photos.some(
      (photo) =>
        !photoKeyPattern.test(photo) &&
        !photoPathPattern.test(photo)
    )
  )
    return {
      error: "Check your listing photos and try again."
    };

  const newPhotos = edit.photos.filter((photo) =>
    photoKeyPattern.test(photo)
  );
  if (newPhotos.length > 0) {
    try {
      const user = await getUser();
      if (!user)
        return {
          error: "Sign in to save your listing photos."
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
          uploadKey,
          newPhotos
        ))
      )
        return {
          error:
            "Some photos didn't finish uploading. Try saving again."
        };
    } catch {
      return {
        error:
          "Couldn't verify the photo uploads. Try saving again."
      };
    }
  }

  try {
    const response = await fetch(
      `${process.env.API_URL}/listings/${edit.id}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...fields,
          status,
          upload_key: uploadKey,
          photos: edit.photos
        })
      }
    );
    if (response.status === 401)
      return {
        error: "Your session expired. Sign in again to save."
      };
    if (response.status === 403 || response.status === 404)
      return {
        error:
          "This listing is unavailable or you don't have permission to edit it."
      };
    if (response.status === 409)
      return {
        error:
          "The listing's photos changed. Reload the editor and try again."
      };
    if (response.status === 422)
      return {
        error: "Check the listing details and try again."
      };
    if (response.ok) {
      revalidatePath(listingEditHref(edit.id));
      for (const path of [
        "/listing",
        "/listings",
        "/subleasings",
        "/dashboard",
        "/saved"
      ]) {
        revalidatePath(path);
      }
      return { id: edit.id };
    }
  } catch {
    return {
      error:
        "Couldn't reach the listing service. Try saving again."
    };
  }
  return { error: "Couldn't save your changes. Try again." };
}
