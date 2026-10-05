import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/lib/types";
import { formatPrice, formatSoldDate, shortAddress, statusLabel } from "@/lib/format";

const badgeStyles: Record<Listing["status"], string> = {
  "coming-soon": "bg-ink text-white",
  "for-sale": "bg-brass text-white",
  "for-rent": "bg-ink text-white",
  sold: "bg-white/95 text-ink",
};

export function ListingCard({ listing }: { listing: Listing }) {
  const sold = listing.status === "sold";
  const photoCount = (listing.image ? 1 : 0) + listing.gallery.length;

  return (
    <Link
      href={`/listings/${listing.slug}`}
      className="group overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-line">
        {listing.image ? (
          <Image
            src={listing.image}
            alt={listing.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
              sold ? "saturate-[0.85]" : ""
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-surface">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
              Photos coming soon
            </span>
          </div>
        )}
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${badgeStyles[listing.status]}`}
        >
          {statusLabel(listing.status)}
        </span>
        {photoCount > 1 && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M4 8h3l2-3h6l2 3h3v11H4z" strokeLinejoin="round" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
            {photoCount} photos
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-lg font-semibold">
            {sold && <span className="mr-1 text-sm font-normal text-muted">Sold for</span>}
            {formatPrice(listing)}
          </p>
          {sold && listing.soldDate && (
            <p className="text-xs text-muted">{formatSoldDate(listing.soldDate)}</p>
          )}
        </div>
        <p className="mt-1 line-clamp-1 font-medium text-ink-soft">{listing.title}</p>
        <p className="mt-0.5 line-clamp-1 text-sm text-muted">{shortAddress(listing)}</p>
        <p className="mt-3 flex gap-4 border-t border-line pt-3 text-sm text-ink-soft">
          <span>{listing.beds} bd</span>
          {listing.baths !== undefined && <span>{listing.baths} ba</span>}
          {listing.sqft && <span>{listing.sqft.toLocaleString()} sq ft</span>}
          <span className="ml-auto text-muted">{listing.propertyType}</span>
        </p>
      </div>
    </Link>
  );
}
