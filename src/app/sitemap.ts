import type { MetadataRoute } from "next";
import { listings } from "@/data/listings";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/listings", "/agents", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));

  const listingPages = listings.map((listing) => ({
    url: `${SITE_URL}/listings/${listing.slug}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...listingPages];
}
