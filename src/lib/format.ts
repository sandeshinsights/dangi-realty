import type { Listing } from "@/lib/types";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatPrice(listing: Pick<Listing, "price" | "status">): string {
  if (listing.price === undefined) return "Price upon request";
  const base = usd.format(listing.price);
  return listing.status === "for-rent" ? `${base}/mo` : base;
}

export function formatSoldDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function shortAddress(listing: Listing): string {
  const { street, city, state } = listing.address;
  return `${street}, ${city}, ${state}`;
}

export function statusLabel(status: Listing["status"]): string {
  switch (status) {
    case "coming-soon":
      return "Coming Soon";
    case "for-sale":
      return "For Sale";
    case "for-rent":
      return "For Rent";
    case "sold":
      return "Sold";
  }
}
