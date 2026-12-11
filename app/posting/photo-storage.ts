import "server-only";

import { STORAGE_REQUEST_TIMEOUT_MS } from "../shared/constants";

const uuid =
  "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
export const uuidPattern = new RegExp(`^${uuid}$`);
export const photoKeyPattern = new RegExp(
  `^${uuid}\\.(jpg|png)$`
);
export const photoPathPattern = new RegExp(
  `^listings/[1-9][0-9]*/${uuid}/${uuid}\\.(jpg|png)$`
);

export function listingPhotoPath(
  userId: number,
  publishKey: string,
  photoKey: string
) {
  return `listings/${userId}/${publishKey}/${photoKey}`;
}

export function photoStorage() {
  const {
    SUPABASE_URL,
    SUPABASE_STORAGE_BUCKET,
    SUPABASE_SECRET_KEY
  } = process.env;
  if (
    !SUPABASE_URL ||
    !SUPABASE_STORAGE_BUCKET ||
    !SUPABASE_SECRET_KEY
  )
    return null;

  const base = new URL("/storage/v1", SUPABASE_URL).href;
  const bucket = encodeURIComponent(SUPABASE_STORAGE_BUCKET);
  const headers = new Headers({ apikey: SUPABASE_SECRET_KEY });
  if (SUPABASE_SECRET_KEY.startsWith("eyJ")) {
    headers.set(
      "Authorization",
      `Bearer ${SUPABASE_SECRET_KEY}`
    );
  }

  async function request(
    endpoint: string,
    path: string,
    body?: object
  ) {
    const requestHeaders = new Headers(headers);
    if (body)
      requestHeaders.set("Content-Type", "application/json");
    return fetch(`${base}${endpoint}/${bucket}/${path}`, {
      method: body ? "POST" : "GET",
      headers: requestHeaders,
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(STORAGE_REQUEST_TIMEOUT_MS)
    });
  }

  function signedUrl(
    value: unknown,
    endpoint: string,
    path: string
  ) {
    const prefix = `${endpoint}/${bucket}/${path}?`;
    if (
      typeof value !== "string" ||
      !value.startsWith(prefix)
    ) {
      throw new Error("Invalid storage URL");
    }
    return `${base}${value}`;
  }

  return {
    async info(path: string) {
      const response = await request("/object/info", path);
      if (response.status === 404) return null;
      const data = await response.json();
      if (
        response.status === 400 &&
        (data.statusCode === "404" || data.code === "NoSuchKey")
      )
        return null;
      if (!response.ok)
        throw new Error("Storage could not check the photo");
      return {
        size: Number(data.size ?? data.metadata?.size),
        type: String(
          data.content_type ?? data.metadata?.mimetype ?? ""
        )
      };
    },
    async signUpload(path: string) {
      const endpoint = "/object/upload/sign";
      const response = await request(endpoint, path, {});
      if (!response.ok)
        throw new Error("Storage could not sign the upload");
      return signedUrl(
        (await response.json()).url,
        endpoint,
        path
      );
    },
    async signDownload(path: string) {
      const endpoint = "/object/sign";
      const response = await request(endpoint, path, {
        expiresIn: 300
      });
      if (!response.ok)
        throw new Error("Storage could not sign the download");
      return signedUrl(
        (await response.json()).signedURL,
        endpoint,
        path
      );
    }
  };
}
