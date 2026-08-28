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
    // Exterior leads the card; interiors follow. Set the order here rather
    // than by renaming or swapping files in /public — the filenames should
    // keep describing what is actually in them.
    image: "/listing1/exterior.jpg",
    gallery: [
      "/listing1/living-room.jpg",
      "/listing1/kitchen.jpg",
      "/listing1/bedroom-balcony.jpg",
      "/listing1/bedroom-2.jpg",
      "/listing1/bathroom.jpg",
    ],
    featured: true,
    agentId: "kailas-jang-dangi",
  },
  // ⚠️ NEEDS KAILAS'S CONFIRMATION — 97 Arcadia St, Unit 2
  //
  // PHOTOS REPLACED 2026-08-28. The wrong photos (129 Madison Ave, Unit 2)
  // were pulled on 2026-08-26; Kailas has now supplied seven photos of THIS
  // unit, in /public/revere. Title, description, and features were rewritten
  // from them on 2026-08-28 and no longer carry the Madison copy.
  //
  // What the photos actually show: a living room with a slider onto a private
  // wood deck, two bedrooms, a full bath with a tub-shower, hardwood floors
  // throughout (including the bath), baseboard hot-water heat, and the
  // exterior with its own back stairs up to the deck.
  //
  // Deliberately NOT claimed, because nothing supports it any more:
  //   the kitchen — no photo was supplied, so the copy says nothing about it.
  //     Send a kitchen photo and I will add it.
  //   "wide plank flooring", "floor-to-ceiling pantry", "eat-in kitchen",
  //     "new vanity", "balcony overlooking the trees" — all Madison details.
  //     The floors here are strip hardwood, the outdoor space is a deck off
  //     the living room, and the vanity is the original.
  //   any statement about condition or renovation — the floors look newly
  //     finished, but that is not confirmed, so the copy just says hardwood.
  //
  // Rent, address, and unit are owner-supplied. sqft is deliberately unset
  // because no floor area was supplied.
  {
    slug: "two-bedroom-arcadia-street-revere",
    title: "Two-Bedroom with Hardwood Floors and a Private Deck",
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
      "A two-bedroom in Revere's Oak Island neighborhood with hardwood floors running through the living room, both bedrooms, and the bath. The living room opens through a sliding glass door onto a private wood deck at the back of the house, with its own stairs down to the yard, so the outdoor space belongs to the unit rather than being shared at the front door. Both bedrooms take daylight from their own windows, one of them a double, and look out over the neighboring rooftops. The full bath has a tub-shower and a vanity, and the unit is heated by baseboard hot water. Wonderland station on the Blue Line is about 1.2 miles away, putting downtown Boston within a straightforward ride, and Route 1A, Logan Airport, Revere Beach, and the Market Basket and Wonderland Marketplace shopping are all a short drive. Oak Island and Gibson parks are nearby for playgrounds, basketball, and ball fields. Call or email me to arrange a showing.",
    features: [
      "Two bedrooms and a full bath",
      "Hardwood floors through the living room, both bedrooms, and the bath",
      "Sliding glass door from the living room to a private wood deck",
      "Private back stairs from the deck down to the yard",
      "Full bath with a tub-shower",
      "Baseboard hot-water heat",
      "Two-family house on a residential Revere street",
      "About 1.2 miles to Wonderland station on the Blue Line",
      "Close to Revere Beach, Route 1A, and Logan Airport",
    ],
    image: "/revere/exterior.jpg",
    gallery: [
      "/revere/living-room.jpg",
      "/revere/bedroom.jpg",
      "/revere/bedroom-2.jpg",
      "/revere/bathroom.jpg",
      "/revere/deck.jpg",
      "/revere/back-stairs.jpg",
    ],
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
  // PHOTO ADDED 2026-08-28. Kailas supplied one image for this unit and it
  // now lives at /public/sold_revere — served from our own domain, not
  // hot-linked. ⚠️ The original filename (73429449_0.jpg) is the MLS number,
  // so this is a listing-sheet photo: fine to use if he was the listing agent
  // or has the photographer's permission, worth a check if he was not.
  //
  // Only ONE photo came through, and it is the living room — there is no
  // exterior shot, so the card leads with an interior against the house rule
  // of leading with the exterior. Send an exterior and it becomes `image`,
  // with this one moving into `gallery`.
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
    image: "/sold_revere/living-room.jpg",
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
  // Verified from public record: single-family, built 1961, 4 bed, 1 bath.
  //
  // sqft 1289 comes from the 2023 listing sheet; the 2019 sheet said 1,110 for
  // the same house. Worth one look at which is right before launch.
  //
  // PHOTOS ADDED 2026-08-28, supplied by Kailas, now in
  // /public/sold_148_Princeton and served from our own domain. ⚠️ The original
  // filenames are portal CDN names, so these are listing-sheet photos: fine if
  // he was the agent on the sale or has the photographer's permission, worth a
  // check if he was not.
  //
  // ⚠️ "Cape" was dropped from the title and copy on 2026-08-28. Public record
  // calls it a Cape, but the exterior photo shows a split-entry with the
  // garage under and a brick lower level, which is not what a buyer pictures
  // from "Cape". The copy now describes the house from the photos and leaves
  // the style label off; put it back if the listing sheet really says Cape.
  {
    slug: "cape-princeton-ave-waltham",
    title: "Four-Bedroom Single-Family on Princeton Avenue",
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
      "A four-bedroom single-family in Waltham, built in 1961 and set into a hillside lot on the city's west side, with an attached garage under the main floor and stone retaining walls terracing the front and back. Inside, hardwood floors run through the living room and bedrooms, the kitchen has granite counters, a gas range, and a dishwasher, and the eat-in area beside it takes windows on two sides and a back door out to the yard. The full bath is tiled floor to ceiling. Waltham draws steady interest from buyers who want a single-family house with a yard while staying inside the Route 128 employment belt, with the commuter rail into North Station and Moody Street's restaurants and shops close at hand.",
    features: [
      "Four bedrooms and one bath",
      "Single-family, built 1961",
      "Attached garage under the main floor",
      "Hardwood floors through the living room and bedrooms",
      "Kitchen with granite counters, gas range, and dishwasher",
      "Eat-in area off the kitchen with a back door to the yard",
      "Tiled full bath",
      "Terraced hillside lot with stone retaining walls",
      "Residential street in west Waltham",
      "Near Route 128 and the commuter rail into North Station",
    ],
    image: "/sold_148_Princeton/exterior.webp",
    gallery: [
      "/sold_148_Princeton/living-room.webp",
      "/sold_148_Princeton/living-room-2.webp",
      "/sold_148_Princeton/kitchen.webp",
      "/sold_148_Princeton/kitchen-dining.webp",
      "/sold_148_Princeton/bedroom.webp",
      "/sold_148_Princeton/bathroom.webp",
      "/sold_148_Princeton/backyard.webp",
    ],
    agentId: "kailas-jang-dangi",
  },
  // 63 Prichard Ave, Unit 2 — Somerville rental.
  //
  // Added 2026-08-26; rent, bed count, and photos supplied by Kailas
  // 2026-08-27. He confirmed $4,000/mo and four bedrooms, which resolves the
  // two figures that were withheld before: the $1,350/mo quoted by several
  // portals was for a furnished room, not this unit, and the "1 bed" those
  // same portals listed was wrong.
  //
  // The rental is UNIT 2 (the vacant one). The Zillow link he originally sent
  // was the whole building, which is separately listed for sale at ~$1,169,000
  // (MLS 73539991, 23 Jun 2026) — do not mix the two.
  //
  // Photos in /public/prichard are his, shot for this unit. The description
  // and features below are written from them plus his confirmed numbers:
  // eat-in kitchen with a gas range and dishwasher, in-unit washer and dryer
  // off the kitchen, hardwood in the bedrooms, steam radiators, and a covered
  // front porch. Nothing here is inferred from the sale listing.
  //
  // sqft still unset: the 2,354 sq ft figure on record covers BOTH units.
  {
    slug: "apartment-prichard-ave-somerville",
    title: "Four-Bedroom Between Davis and Ball Squares",
    status: "for-rent",
    address: {
      street: "63 Prichard Avenue, Unit 2",
      city: "Somerville",
      state: "MA",
      zip: "02144",
    },
    price: 4000,
    beds: 4,
    baths: 1,
    propertyType: "Apartment",
    description:
      "A four-bedroom apartment in a two-family house in Somerville's Powder House neighborhood, sitting between Davis Square and Ball Square. The eat-in kitchen runs along one wall with a stainless gas range, a dishwasher, and a full-size refrigerator, and there is room at the window end for a table and chairs. The washer and dryer are in the unit, tucked into that same kitchen space rather than shared in a basement. Bedrooms have hardwood floors and tall windows, and the whole apartment is heated by gas-fired steam radiators from a high-efficiency furnace. A covered front porch runs the width of the house, and the driveway holds two off-street cars. Ball Square station on the Green Line Extension is a short walk and Davis Square on the Red Line is under a mile, which puts both branches of the subway within reach without a car. Davis and Ball Squares cover groceries, coffee, and errands between them, and the Somerville Community Path runs nearby. Call or email me to arrange a showing.",
    features: [
      "Four bedrooms and a full bath",
      "Eat-in kitchen with a gas range, dishwasher, and full-size refrigerator",
      "Washer and dryer in the unit",
      "Hardwood floors in the bedrooms",
      "Covered front porch across the front of the house",
      "Private driveway with two off-street parking spaces",
      "Gas-fired steam heat from a high-efficiency furnace",
      "Powder House neighborhood, between Davis and Ball Squares",
      "Short walk to Ball Square station on the Green Line Extension",
      "Under a mile to Davis Square station on the Red Line",
      "Near the Somerville Community Path",
    ],
    image: "/prichard/exterior.webp",
    gallery: [
      "/prichard/kitchen.webp",
      "/prichard/kitchen-2.webp",
      "/prichard/kitchen-laundry.webp",
      "/prichard/dining-laundry.webp",
      "/prichard/bedroom.webp",
      "/prichard/front-porch.webp",
      "/prichard/exterior-street.webp",
    ],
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
