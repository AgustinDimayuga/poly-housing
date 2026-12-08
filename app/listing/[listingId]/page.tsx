import { redirect } from "next/navigation";
import { listingHref } from "../../listings/format";

export default async function PreviousListingPage({
  params
}: {
  params: Promise<{ listingId: string }>;
}) {
  const { listingId } = await params;
  redirect(listingHref(listingId));
}
