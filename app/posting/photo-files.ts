export const MAX_POSTING_PHOTOS = 10;
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;

export function photoExtension(type: string) {
  if (type === "image/jpeg") return "jpg";
  if (type === "image/png") return "png";
}
