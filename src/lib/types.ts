export type ListingStatus = "for-sale" | "for-rent" | "sold";

export type PropertyType =
  | "Single Family"
  | "Two-Family"
  | "Multi-Family"
  | "Condo"
  | "Apartment";

export interface Listing {
  slug: string;
  title: string;
  status: ListingStatus;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  /** Sale price, or monthly rent when status is "for-rent". */
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  propertyType: PropertyType;
  yearBuilt?: number;
  /** ISO date, only for sold listings. */
  soldDate?: string;
  description: string;
  features: string[];
  /** Main photo URL. */
  image: string;
  /** Additional photos for the detail page. */
  gallery: string[];
  /** Shown on the home page. */
  featured?: boolean;
  agentId: string;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  bio: string;
  areasServed: string[];
}
