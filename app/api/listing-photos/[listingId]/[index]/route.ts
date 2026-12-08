import { getUser } from "../../../../shared/auth";
import type { Listing } from "../../../../listings/listings";
import {
  photoPathPattern,
  photoStorage
} from "../../../../posting/photo-storage";

export async function GET(
  _request: Request,
  {
    params
  }: { params: Promise<{ listingId: string; index: string }> }
) {
  const { listingId, index } = await params;
  if (
    !/^[1-9]\d{0,9}$/.test(listingId) ||
    !/^\d$/.test(index)
  ) {
    return new Response(null, { status: 404 });
  }

  try {
    if (!(await getUser()))
      return new Response(null, { status: 401 });
    const response = await fetch(
      `${process.env.API_URL}/listings/${listingId}`,
      { cache: "no-store" }
    );
    if (!response.ok)
      return new Response(null, {
        status: response.status === 404 ? 404 : 502
      });

    const listing: Listing = await response.json();
    const path = listing.photo_paths?.[Number(index)];
    if (!path || !photoPathPattern.test(path))
      return new Response(null, { status: 404 });

    const storage = photoStorage();
    if (!storage) return new Response(null, { status: 503 });
    return new Response(null, {
      status: 302,
      headers: {
        Location: await storage.signDownload(path),
        "Cache-Control": "private, no-store"
      }
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
