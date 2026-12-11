import { MAX_LISTING_ID } from "../shared/constants";

export type Listing = {
  id: number;
  campus: string;
  city: string;
  type: string;
  bedroom: number;
  bathroom: number;
  square_ft: number | null;
  monthly_price: number;
  available_from: string;
  available_to: string | null;
  status: string;
  address: string;
  description: string;
  amenities: string[];
  photo_paths?: string[];
};

type ListingDetails = {
  title?: string;
  propertyType?: string;
  state?: string;
  zip?: string;
  leaseLength?: string;
  residents?: string;
  requirements?: string;
  deposit?: string;
  applicationFee?: string;
  electricityEstimate?: string;
  internetEstimate?: string;
  insurance?: string;
  recurring?: string;
  costNotes?: string;
  rentInclusions?: string[];
  students?: boolean;
  cosigners?: boolean;
  flexible?: boolean;
  contactName?: string;
  role?: string;
  business?: string;
  email?: string;
  phone?: string;
};

export async function getListing(
  id: string
): Promise<
  | (Listing & { posterId: number; details?: ListingDetails })
  | null
> {
  if (!/^[1-9]\d{0,9}$/.test(id) || Number(id) > MAX_LISTING_ID)
    return null;
  const response = await fetch(
    `${process.env.API_URL}/listings/${id}`,
    {
      cache: "no-store"
    }
  );
  if (response.status === 404) return null;
  if (!response.ok)
    throw new Error(
      `Failed to load listing (${response.status})`
    );
  return response.json();
}
