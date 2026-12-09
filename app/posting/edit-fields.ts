export type ListingEdit = {
  id: number;
  values: Record<string, string>;
  photos: string[];
  extraAmenities: string[];
  extraRentInclusions: string[];
};

export type ListingEditSubmission = {
  id: number;
  photos: string[];
};

export const listingStatuses = [
  ["SHOWING", "Showing"],
  ["APPLICATION", "Application"],
  ["PENDING", "Pending"]
];

export function selectedExtraLabels(
  form: FormData,
  prefix: string
) {
  return Array.from(form.entries()).flatMap(([name, value]) =>
    name.startsWith(prefix) && value === "yes"
      ? [name.slice(prefix.length)]
      : []
  );
}
