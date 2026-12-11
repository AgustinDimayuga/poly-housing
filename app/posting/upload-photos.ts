import { prepareListingPhotoUploads } from "./actions";
import { PHOTO_UPLOAD_TIMEOUT_MS } from "../shared/constants";

export type NewPhoto = {
  src: string;
  name: string;
  file: File;
  key: string;
};

export type FormPhoto =
  | NewPhoto
  | {
      src: string;
      name: string;
      path: string;
    };

export async function uploadPostingPhotos(
  uploadKey: string,
  photos: NewPhoto[]
) {
  if (photos.length === 0) return;

  const prepared = await prepareListingPhotoUploads(
    uploadKey,
    photos.map(({ key, file }) => ({
      key,
      type: file.type,
      size: file.size
    }))
  );
  if (!prepared.uploads) return prepared.error;

  for (const [index, { url }] of prepared.uploads.entries()) {
    if (!url) continue;
    const file = photos[index].file;
    const response = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": file.type },
      body: file,
      signal: AbortSignal.timeout(PHOTO_UPLOAD_TIMEOUT_MS)
    }).catch(() => null);
    if (!response?.ok)
      return `Couldn't upload ${file.name}. Try again.`;
  }
}
