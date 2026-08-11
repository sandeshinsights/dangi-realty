import type { Listing, ListingStatus } from "@/lib/types";

// ⚠️ ALL LISTINGS BELOW ARE PLACEHOLDERS — realistic-looking sample data for
// the Everett/Malden market. Replace with real listings before launch.
// Photos are stock images from Unsplash.
export const listings: Listing[] = [
  {
    slug: "classic-two-family-ferry-street-everett",
    title: "Classic Two-Family on Ferry Street",
    status: "for-sale",
    address: { street: "48 Ferry Street", city: "Everett", state: "MA", zip: "02149" },
    price: 929000,
    beds: 6,
    baths: 3,
    sqft: 2780,
    propertyType: "Two-Family",
    yearBuilt: 1918,
    description:
      "A well-kept two-family just minutes from Everett Square and the bus lines into Boston. Both units offer generous living rooms, updated kitchens, and hardwood floors throughout. Separate utilities, a dry basement with laundry hookups, and a fenced backyard make this an easy hold for owner-occupants and investors alike.",
    features: [
      "Two updated kitchens with granite counters",
      "Hardwood floors throughout",
      "Separate gas heating systems and electric meters",
      "Fenced backyard with two-car parking",
      "Walk to Everett Square shops and transit",
    ],
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
    agentId: "kailas-jang-dangi",
  },
  {
    slug: "renovated-colonial-malden-center",
    title: "Renovated Colonial near Malden Center",
    status: "for-sale",
    address: { street: "27 Dexter Street", city: "Malden", state: "MA", zip: "02148" },
    price: 759000,
    beds: 4,
    baths: 2.5,
    sqft: 2100,
    propertyType: "Single Family",
    yearBuilt: 1926,
    description:
      "This tastefully renovated Colonial blends period charm with modern updates: a brand-new chef's kitchen, refinished oak floors, and a primary suite with a walk-in closet. Sited on a quiet side street a short walk from the Malden Center Orange Line station, with a level yard and detached garage.",
    features: [
      "New kitchen with quartz island and stainless appliances",
      "Primary suite with walk-in closet",
      "Refinished oak flooring and original millwork",
      "Detached one-car garage plus driveway parking",
      "10-minute walk to Malden Center T station",
    ],
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
    agentId: "kailas-jang-dangi",
  },
  {
    slug: "sunny-two-bedroom-wellington-medford",
    title: "Sunny Two-Bedroom near Wellington",
    status: "for-rent",
    address: { street: "12 Riverside Avenue, Unit 3", city: "Medford", state: "MA", zip: "02155" },
    price: 3200,
    beds: 2,
    baths: 1,
    sqft: 950,
    propertyType: "Apartment",
    description:
      "Bright top-floor two-bedroom with an open living and dining area, in-unit laundry, and one off-street parking spot. Steps to the Mystic River paths and a short ride to Wellington Station on the Orange Line. Heat and hot water included; available now.",
    features: [
      "In-unit washer and dryer",
      "Heat and hot water included",
      "One off-street parking spot",
      "Freshly painted with new appliances",
      "Close to Wellington Station and Station Landing",
    ],
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
    agentId: "kailas-jang-dangi",
  },
  {
    slug: "modern-single-family-melrose",
    title: "Modern Farmhouse-Style Single Family",
    status: "sold",
    address: { street: "85 Grove Street", city: "Melrose", state: "MA", zip: "02176" },
    price: 985000,
    beds: 4,
    baths: 3,
    sqft: 2450,
    propertyType: "Single Family",
    yearBuilt: 2019,
    soldDate: "2026-03-20",
    description:
      "Newer-construction single family with an open floor plan, designer kitchen, and a finished lower level. Sold over asking after one weekend on the market.",
    features: [
      "Open-concept kitchen and family room",
      "Finished lower level with full bath",
      "Composite deck and level yard",
    ],
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    gallery: [],
    agentId: "kailas-jang-dangi",
  },
  {
    slug: "updated-condo-revere-beach",
    title: "Updated Two-Bedroom Condo near Revere Beach",
    status: "sold",
    address: { street: "350 Revere Beach Boulevard, Unit 5C", city: "Revere", state: "MA", zip: "02151" },
    price: 512000,
    beds: 2,
    baths: 2,
    sqft: 1050,
    propertyType: "Condo",
    soldDate: "2026-01-15",
    description:
      "Renovated corner-unit condo with ocean views, garage parking, and an in-building gym. A short walk to the Blue Line and America's first public beach.",
    features: ["Ocean views", "Garage parking", "Walk to Blue Line"],
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    gallery: [],
    agentId: "kailas-jang-dangi",
  },
  {
    slug: "split-level-fenced-yard-saugus",
    title: "Split-Level with Fenced Yard",
    status: "sold",
    address: { street: "14 Fairmount Avenue", city: "Saugus", state: "MA", zip: "01906" },
    price: 671000,
    beds: 3,
    baths: 2,
    sqft: 1680,
    propertyType: "Single Family",
    yearBuilt: 1962,
    soldDate: "2025-11-07",
    description:
      "Move-in-ready split-level on a quiet street with a fenced backyard, updated baths, and a lower-level family room with a wood-burning fireplace.",
    features: ["Fenced backyard", "Wood-burning fireplace", "Updated bathrooms"],
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80",
    gallery: [],
    agentId: "kailas-jang-dangi",
  },
  {
    slug: "two-family-investment-chelsea",
    title: "Two-Family Investment Property",
    status: "sold",
    address: { street: "9 Clark Avenue", city: "Chelsea", state: "MA", zip: "02150" },
    price: 890000,
    beds: 5,
    baths: 2,
    sqft: 2380,
    propertyType: "Two-Family",
    yearBuilt: 1910,
    soldDate: "2025-09-30",
    description:
      "Fully occupied two-family with strong rents, updated systems, and a walkable location near Chelsea's Silver Line stop. Sold to an investor in a multiple-offer situation.",
    features: ["Fully rented at market rates", "Updated heating systems", "Near Silver Line"],
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80",
    gallery: [],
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
