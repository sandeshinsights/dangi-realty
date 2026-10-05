export type ListingStatus = "coming-soon" | "for-sale" | "for-rent" | "sold";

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
  /**
   * Sale price, or monthly rent when status is "for-rent". Leave undefined
   * when no price has been set yet (a "coming-soon" listing) — the UI shows
   * "Price upon request" rather than inventing a number.
   */
  price?: number;
  beds: number;
  /** Leave undefined when it isn't confirmed — the UI omits it. */
  baths?: number;
  /** Living area. Leave undefined when it isn't known — the UI omits it. */
  sqft?: number;
  propertyType: PropertyType;
  yearBuilt?: number;
  /** ISO date, only for sold listings. */
  soldDate?: string;
  description: string;
  features: string[];
  /**
   * Main photo URL. Leave undefined until real photos exist — the UI renders a
   * "Photos coming soon" panel instead of a stock image of someone else's house.
   */
  image?: string;
  /** Additional photos for the detail page. */
  gallery: string[];
  /**
   * Required advertising disclosure shown on the listing page — e.g. when the
   * agent owns the property. Massachusetts requires a licensee to disclose
   * their license status when advertising property they own.
   */
  disclosure?: string;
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
  /** Longer, first-person story for the About page. One paragraph per entry. */
  story?: string[];
  areasServed: string[];
  /**
   * Path to a headshot in /public, e.g. "/kailas-dangi.jpg". When unset the UI
   * falls back to an initials monogram — never substitute a stock photo of a
   * person for a real agent.
   */
  photo?: string;
  /**
   * Trade designation, e.g. "REALTOR®". Only set this once membership is
   * confirmed — REALTOR® is a National Association of REALTORS® trademark and
   * only members may use it. Leave undefined to fall back to `title`.
   */
  designation?: string;
  /** Massachusetts salesperson/broker license number, shown in the footer. */
  licenseNumber?: string;
  /** Languages spoken with clients, e.g. ["English", "Nepali"]. */
  languages?: string[];
}

export interface Testimonial {
  id: string;
  /** Client's name or initials, exactly as they gave permission to publish. */
  author: string;
  /** e.g. "Buyer, Everett" or "Seller, Malden". */
  context?: string;
  quote: string;
  /** ISO date of the transaction or review. */
  date?: string;
}

export interface Community {
  slug: string;
  name: string;
  /** Short description of the town/city. Keep to verifiable, general facts. */
  description: string;
  /** Highlights a buyer would care about — transit, character, housing stock. */
  highlights: string[];
}
