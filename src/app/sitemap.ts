import type { MetadataRoute } from "next";
import { listings } from "@/data/listings";
import { SITE_URL } from "@/lib/site";

const staticPaths = [
  "",
  "/search",
  "/listings",
  "/sold",
  "/buyers",
  "/sellers",
  "/communities",
  "/testimonials",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = staticPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));

  const listingPages = listings.map((listing) => ({
    url: `${SITE_URL}/listings/${listing.slug}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...listingPages];
}
