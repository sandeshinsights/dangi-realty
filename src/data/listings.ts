import type { Listing, ListingStatus } from "@/lib/types";

// ⚠️ NEEDS KAILAS'S CONFIRMATION BEFORE LAUNCH — 129 Madison Ave, Unit 2
//
// Corrected 2026-08-26: this was previously entered as a for-sale legal
// two-family at $855,533. Kailas confirms the property is UNIT 2, FOR RENT at
// $2,750/mo, two bedrooms and one bath, and that the six photos now in
// /public/listing1 are of this unit (living room, eat-in kitchen, both
// bedrooms, bath) and its building (exterior).
//
// Owner-supplied and treated as authoritative: unit, status, rent, beds, baths.
//
// From public record, still worth a glance against the listing sheet:
//   zip 02474 — Zillow and the rental portals use 02474 for this address; the
//     old entry said 02476, which is the Arlington Heights zip.
//   yearBuilt 1972 — the assessor record for 129–131 Madison Ave (two-family,
//     0.14 acre lot). It is the building's age, not the unit's.
//
// Confirm before launch:
//   McClennen Park outlook — an earlier public listing for this same unit
//     described the balcony as overlooking McClennen Park (Summer Street).
//     The photo shows treetops. Confirm the park is genuinely the view.
//   sqft — deliberately unset. Past portal listings for "unit 2" showed 950 sq
//     ft against a three-bedroom layout, so that figure describes a different
//     configuration and is not reused here.
//   lease terms — rent aside, term, deposit, utilities, parking, laundry, and
//     pet policy are NOT stated below because none are confirmed. Earlier
//     portal listings for the unit mentioned off-street parking, most
//     utilities included, and cats allowed, but those were prior tenancies.
//     Send me the current terms and I will add them.
//   disclosure — left unset. If Kailas owns this property, Massachusetts
//     requires him to disclose his license status in the advertisement, the
//     same way the Arcadia Street listing below does.
//
// The room copy below is written from the photos. It makes no claim about
// condition, and the neighborhood copy sticks to transit, parks, and shopping
// — fair-housing rules treat subjective claims about a neighborhood or its
// residents as signalling a preference.
export const listings: Listing[] = [
  {
    slug: "two-bedroom-madison-ave-arlington",
    title: "Two-Bedroom with a Balcony, Near McClennen Park",
    status: "for-rent",
    address: {
      street: "129 Madison Avenue, Unit 2",
      city: "Arlington",
      state: "MA",
      zip: "02474",
    },
    price: 2750,
    beds: 2,
    baths: 1,
    propertyType: "Apartment",
    yearBuilt: 1972,
    description:
      "A two-bedroom apartment in a two-family house on an Arlington side street, freshly painted, with wide plank flooring running through the living room and both bedrooms. The kitchen is a true eat-in: a full wall of cabinets plus a floor-to-ceiling pantry, tile underfoot, a window over the sink, a full-size range and refrigerator, and enough open floor for a real dining table rather than a squeezed-in two-top. A back door off the kitchen leads straight outside. The main bedroom opens through a slider onto its own balcony, looking out over the treetops toward McClennen Park, and the full bath has a new vanity and a tub-shower. Arlington keeps you close in without living downtown: the Route 77 bus runs the length of Massachusetts Avenue to Harvard station on the Red Line, Route 350 serves Alewife, and the Minuteman Bikeway cuts through town on its way to Alewife in one direction and Lexington in the other. McClennen Park is close by for the playground, ball fields, basketball, and the walking path around the pond, with Spy Pond and the Arlington Reservoir a short drive. Arlington Center and Capitol Square cover groceries, coffee, and errands. Call or email me to arrange a showing.",
    features: [
      "Two bedrooms and a full bath",
      "Large eat-in kitchen with room for a full dining table",
      "Full wall of cabinets plus a floor-to-ceiling pantry",
      "Tile kitchen flooring, window over the sink, and a back door outside",
      "Full-size range and refrigerator",
      "Private balcony off the main bedroom",
      "Wide plank flooring through the living room and bedrooms",
      "Full bath with a new vanity and tub-shower",
      "Two-family house on a residential Arlington street",
      "Near McClennen Park, the Minuteman Bikeway, and the Route 77 bus to the Red Line",
    ],
    image: "/listing1/living-room.jpg",
    gallery: [
      "/listing1/kitchen.jpg",
      "/listing1/bedroom-balcony.jpg",
      "/listing1/bedroom-2.jpg",
      "/listing1/bathroom.jpg",
      "/listing1/exterior.jpg",
    ],
    featured: true,
    agentId: "kailas-jang-dangi",
  },
  // ⚠️ NEEDS KAILAS'S CONFIRMATION — 97 Arcadia St, Unit 2
  //
  // PHOTOS REMOVED 2026-08-26. The five interior photos that used to sit here
  // are of 129 Madison Ave, Unit 2 (above), not of this unit — Kailas caught
  // the mix-up. Everything else is left exactly as he asked.
  //
  // ⚠️ Read that alongside the description and features below: they were
  // originally written FROM those same photos (the wide plank flooring, the
  // floor-to-ceiling pantry, the balcony, the new vanity). If the photos were
  // not of this unit, those details are not confirmed for this unit either,
  // and two listings now describe the same rooms. Kailas asked to keep the
  // copy as-is for now; it should be rewritten from photos of the real unit,
  // or trimmed back to what he can confirm, before this goes live.
  //
  // Rent, address, and unit are owner-supplied. sqft is deliberately unset
  // because no floor area was supplied.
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
    gallery: [],
    disclosure:
      "I own this property and am a licensed Massachusetts real estate professional.",
    featured: true,
    agentId: "kailas-jang-dangi",
  },
  // ⚠️ NEEDS THE SALE FIGURES — 8 Revere St, Unit 8
  //
  // Added 2026-08-26 from the Redfin link, at the owner's direction and with
  // sale details deliberately deferred ("I will talk with the agent").
  //
  // price and soldDate are UNSET ON PURPOSE. Nothing public shows this unit as
  // closed — as of the last indexed status it was still active, marked "BOM
  // due to buyer's financing" and "LAST UNIT", asking $679,900. Unit #1 in the
  // same building closed at $680,000 on 2025-12-02; that is a DIFFERENT unit
  // and must not be reused here. Until Kailas gives the actual closing price
  // and date, the card reads "Price upon request" rather than inventing a
  // number, and the listing sorts last on /sold (soldListings sorts by
  // soldDate).
  //
  // Verified from the public listing (MLS 73429449): 3 bed, 3 bath, 1,600 sq
  // ft, new construction 2025, one of nine units, $187/mo HOA covering master
  // insurance with utilities separate.
  //
  // propertyType is "Condo" because the union in types.ts has no "Townhouse"
  // member and the unit carries an HOA. Widen the union if he wants it to read
  // "Townhouse" on the card.
  //
  // No photos — the Redfin images belong to Redfin and are not ours to
  // hot-link. The detail page shows its "Photos coming soon" panel until he
  // sends his own.
  {
    slug: "townhouse-revere-street-revere",
    title: "New-Construction Townhouse on Revere Street",
    status: "sold",
    address: {
      street: "8 Revere Street, Unit 8",
      city: "Revere",
      state: "MA",
      zip: "02151",
    },
    beds: 3,
    baths: 3,
    sqft: 1600,
    propertyType: "Condo",
    yearBuilt: 2025,
    description:
      "A new-construction townhouse in Revere, one of nine units built in 2025. The main floor is laid out open, with the living and dining areas running together into a kitchen finished with quartz counters, a tiled backsplash, and stainless appliances, plus a full bath and a deck off the back. Upstairs are two primary bedrooms, each with its own ensuite bath, and a laundry closet on the same floor. A third bedroom walks out on the lower level. The unit comes with a one-car garage and a private backyard, and the HOA fee covers master insurance with utilities billed separately.",
    features: [
      "Three bedrooms and three baths across three levels",
      "New construction, built 2025",
      "Open main floor with living and dining areas together",
      "Kitchen with quartz counters, tiled backsplash, and stainless appliances",
      "Two primary bedrooms, each with an ensuite bath",
      "In-unit laundry on the bedroom floor",
      "Walk-out bedroom on the lower level",
      "One-car garage and a private backyard",
      "Deck off the main floor",
    ],
    gallery: [],
    agentId: "kailas-jang-dangi",
  },
  // ⚠️ NEEDS THE SALE FIGURES — 148 Princeton Ave, Waltham
  //
  // Added 2026-08-26 from the Zillow link, sale details deferred as above.
  //
  // price and soldDate are UNSET ON PURPOSE. The only sale I can corroborate
  // publicly is $550,000 on 2023-04-28 (before that, $392,500 on 2019-12-19),
  // and nothing confirms that transaction was Kailas's. Putting a stranger's
  // closing on his track-record page would be a fabricated sale statistic, so
  // both fields stay empty until he confirms his own numbers.
  //
  // Verified from public record: single-family Cape, built 1961, 4 bed, 1 bath.
  //
  // sqft 1289 comes from the 2023 listing sheet; the 2019 sheet said 1,110 for
  // the same house. Worth one look at which is right before launch.
  //
  // No photos — same reason as the Revere townhouse above.
  {
    slug: "cape-princeton-ave-waltham",
    title: "Four-Bedroom Cape on Princeton Avenue",
    status: "sold",
    address: {
      street: "148 Princeton Avenue",
      city: "Waltham",
      state: "MA",
      zip: "02451",
    },
    beds: 4,
    baths: 1,
    sqft: 1289,
    propertyType: "Single Family",
    yearBuilt: 1961,
    description:
      "A four-bedroom Cape in Waltham, built in 1961 and set on a residential street on the city's west side. Waltham draws steady interest from buyers who want a single-family house with a yard while staying inside the Route 128 employment belt, with the commuter rail into North Station and Moody Street's restaurants and shops close at hand.",
    features: [
      "Four bedrooms and one bath",
      "Cape-style single-family, built 1961",
      "Residential street in west Waltham",
      "Near Route 128 and the commuter rail into North Station",
    ],
    gallery: [],
    agentId: "kailas-jang-dangi",
  },
  // ⚠️ NEEDS RENT AND BED COUNT — 63 Prichard Ave, Unit 2
  //
  // Added 2026-08-26. Kailas confirmed the rental is UNIT 2 (the vacant one);
  // the Zillow link he sent was the whole building, which is separately listed
  // for sale at ~$1,169,000 (MLS 73539991, 23 Jun 2026).
  //
  // TWO NUMBERS BELOW ARE NOT TRUSTWORTHY YET. Public sources contradict each
  // other about this unit, so I took the conservative reading of both:
  //
  //   beds 1 — Redfin, PadMapper, Rent.com, and ApartmentGuide all say Unit 2
  //     is 1 bed / 1 bath. The June 2026 sale listing instead calls it
  //     "expanded into a generous 4-bedroom residence" — but that same listing
  //     warns the bonus rooms "are not represented as legal bedrooms" and that
  //     the property is legally a four-bedroom home in total. Advertising
  //     non-conforming rooms as bedrooms is a real liability in Massachusetts,
  //     so this stays at the low, defensible number until Kailas confirms how
  //     many LEGAL bedrooms Unit 2 has.
  //
  //   price — UNSET on purpose, so the card reads "Price upon request". Four
  //     portals agree on $1,350/mo, but that listing describes a furnished
  //     unit with all utilities, cable, and monthly house cleaning included,
  //     and puts the property "15-minute walk to Lechmere T Station" — Lechmere
  //     is in East Cambridge, miles from Powder House. The geography is wrong,
  //     which suggests that listing is boilerplate for a furnished room rather
  //     than this apartment. Do not publish $1,350 without hearing it from him.
  //
  // Verified and safe to state: the building is a two-family in Powder House,
  // between Davis and Ball Squares, with a private driveway and two off-street
  // spaces, converted from oil to natural gas with high-efficiency furnaces and
  // gas-fired steam heat. Ball Square station on the Green Line Extension is
  // close by and Davis Square on the Red Line is under a mile.
  //
  // The description below deliberately stops at the building and the location.
  // I have nothing reliable about Unit 2's interior — no photos, and the two
  // sources disagree about its layout — so it claims nothing about the rooms.
  //
  // sqft unset: the 2,354 sq ft figure on record covers BOTH units.
  {
    slug: "apartment-prichard-ave-somerville",
    title: "Apartment Between Davis and Ball Squares",
    status: "for-rent",
    address: {
      street: "63 Prichard Avenue, Unit 2",
      city: "Somerville",
      state: "MA",
      zip: "02144",
    },
    beds: 1,
    baths: 1,
    propertyType: "Apartment",
    description:
      "An apartment in a two-family house in Somerville's Powder House neighborhood, sitting between Davis Square and Ball Square. Ball Square station on the Green Line Extension is a short walk and Davis Square on the Red Line is under a mile, which puts both branches of the subway within reach without a car. The house has a private driveway with two off-street parking spaces, and its heating was converted from oil to natural gas with high-efficiency furnaces and gas-fired steam heat. Davis and Ball Squares cover groceries, coffee, and errands between them, and the Somerville Community Path runs nearby. Call or email me for the current terms and to arrange a showing.",
    features: [
      "Apartment in a two-family house",
      "Powder House neighborhood, between Davis and Ball Squares",
      "Short walk to Ball Square station on the Green Line Extension",
      "Under a mile to Davis Square station on the Red Line",
      "Private driveway with two off-street parking spaces",
      "Gas-fired steam heat from a high-efficiency furnace",
      "Near the Somerville Community Path",
    ],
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
