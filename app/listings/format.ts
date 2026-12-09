export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
    maximumFractionDigits: 2
  }).format(price);

export const formatDate = (dateString: string) =>
  new Date(dateString + "T00:00:00").toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric"
    }
  );

export const listingHref = (listingId: string | number) =>
  `/listing?listingId=${encodeURIComponent(listingId)}`;

export const listingEditHref = (listingId: number) =>
  `/listing/${listingId}/edit`;
