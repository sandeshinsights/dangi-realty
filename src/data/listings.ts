import type { Listing, ListingStatus } from "@/lib/types";

// ⚠️ NEEDS KAILAS'S CONFIRMATION BEFORE LAUNCH — 129 Madison Ave
//
// The specs below (beds, baths, sq ft, year built, lot, parking, basement,
// room count) come from the MLS PIN record #70073465 as it stood at the last
// sale, so they are 20+ years old and may not match the property today.
// Confirm each one against the current listing sheet.
//
// Deliberately left unset until he provides them:
//   price   — $855,533, given by Kailas. It matches Redfin's automated estimate
//     for the property, so confirm it against the actual MLS list price:
//     Massachusetts advertising rules require the two to agree.
//   gallery — only one photo so far (/public/listing1.jpg, owner-supplied, and
//     only 512x400, so it upscales on the detail page). Replace it with
//     full-resolution photography and add interior shots to the gallery.
//
// The description and features below are draft copy written from the public
// record. They deliberately make no claim about the property's condition.
export const listings: Listing[] = [
  {
    slug: "two-family-madison-ave-arlington",
    title: "Legal Two-Family on Madison Avenue",
    status: "for-sale",
    address: { street: "129 Madison Avenue", city: "Arlington", state: "MA", zip: "02476" },
    price: 855533,
    beds: 4,
    baths: 2,
    sqft: 1953,
    propertyType: "Two-Family",
    yearBuilt: 1972,
    description:
      "A legal two-family in Arlington. Roughly 1,953 square feet of living area across two units, set on a 6,000 square foot lot with four off-street parking spaces and a full finished basement. Arlington sits within easy reach of Cambridge and the bus lines into Boston while keeping the feel of a residential neighborhood, which keeps demand steady from owner-occupants and investors alike. Call or email me to arrange a showing.",
    features: [
      "Legal two-family, 10 rooms in total",
      "1,953 sq ft of living area on a 6,000 sq ft lot",
      "Four off-street parking spaces",
      "Full finished basement",
      "Near public transportation, shopping, parks, and walking trails",
    ],
    image: "/listing1.jpg",
    gallery: [],
    featured: true,
    agentId: "kailas-jang-dangi",
  },
  // ⚠️ NEEDS KAILAS'S CONFIRMATION — 97 Arcadia St, Unit 2
  //
  // Rent, address, and unit are owner-supplied. Beds and baths are counted
  // from the five photos he sent (two bedrooms, one full bath) — confirm.
  // sqft is deliberately unset because no floor area was supplied.
  //
  // Neighborhood copy sticks to transit, beaches, parks, and shopping. It
  // avoids subjective claims about the neighborhood or its residents, which
  // fair-housing rules treat as signalling a preference.
  {
    slug: "two-bedroom-arcadia-street-revere",
    title: "Two-Bedroom with a Large Eat-In Kitchen and Balcony",
    status: "for-rent",
    address: {
      street: "97 Arcadia Street, Unit 2",
      city: "Revere",
      state: "MA",
      zip: "02151",
    },
    price: 2400,
    beds: 2,
    baths: 1,
    propertyType: "Apartment",
    description:
      "A bright two-bedroom in Revere's Oak Island neighborhood, freshly painted and finished with wide plank flooring through the living room and both bedrooms. The eat-in kitchen has the space to actually eat in it — a full wall of cabinets plus a floor-to-ceiling pantry, a window over the sink, tile flooring underfoot, a full-size range and refrigerator, and enough open floor for a proper dining table rather than a squeezed-in two-top. A back door off the kitchen leads straight outside. The main bedroom opens through a slider onto its own balcony overlooking the trees, and the full bath has been updated with a new vanity and a tub-shower. Wonderland station on the Blue Line is about 1.2 miles away, putting downtown Boston within a straightforward ride, and Route 1A, Logan Airport, Revere Beach, and the Market Basket and Wonderland Marketplace shopping are all a short drive. Oak Island and Gibson parks are nearby for playgrounds, basketball, and ball fields.",
    features: [
      "Two bedrooms and a full bath",
      "Large eat-in kitchen with room for a full dining table",
      "Full wall of cabinets plus a floor-to-ceiling pantry",
      "Tile kitchen flooring, window over the sink, and a back door outside",
      "Full-size range and refrigerator",
      "Private balcony off the main bedroom",
      "Wide plank flooring throughout the living space",
      "Updated bath with new vanity and tub-shower",
      "About 1.2 miles to Wonderland station on the Blue Line",
      "Close to Revere Beach, Route 1A, and Logan Airport",
    ],
    image: "/listing2/living-room.jpg",
    gallery: [
      "/listing2/kitchen.jpg",
      "/listing2/bedroom-balcony.jpg",
      "/listing2/bedroom-2.jpg",
      "/listing2/bathroom.jpg",
    ],
    disclosure:
      "I own this property and am a licensed Massachusetts real estate professional.",
    featured: true,
    agentId: "kailas-jang-dangi",
  },
];

export function getListing(slug: string): Listing | undefined {
  return listings.find((l) => l.slug === slug);
}

export function getListingsByStatus(status: ListingStatus): Listing[] {
  return listings.filter((l) => l.status === status);
}

export const currentListings = listings.filter((l) => l.status !== "sold");

export const soldListings = listings
  .filter((l) => l.status === "sold")
  .sort((a, b) => (b.soldDate ?? "").localeCompare(a.soldDate ?? ""));

export const featuredListings = listings.filter((l) => l.featured);
