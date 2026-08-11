"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ListingCard } from "@/components/listing-card";
import type { Listing } from "@/lib/types";

const tabs = [
  { key: "current", label: "Current" },
  { key: "for-sale", label: "For Sale" },
  { key: "for-rent", label: "For Rent" },
  { key: "sold", label: "Sold" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

function filterListings(listings: Listing[], tab: TabKey): Listing[] {
  if (tab === "current") return listings.filter((l) => l.status !== "sold");
  return listings.filter((l) => l.status === tab);
}

export function ListingsExplorer({ listings }: { listings: Listing[] }) {
  const searchParams = useSearchParams();
  const raw = searchParams.get("status");
  const active: TabKey = tabs.some((t) => t.key === raw) ? (raw as TabKey) : "current";
  const visible = filterListings(listings, active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Link
            key={tab.key}
            href={tab.key === "current" ? "/listings" : `/listings?status=${tab.key}`}
            scroll={false}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              active === tab.key
                ? "bg-ink text-white"
                : "border border-line bg-surface text-ink-soft hover:border-brass hover:text-brass"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-surface p-12 text-center">
          <p className="font-display text-xl font-semibold">Nothing here right now</p>
          <p className="mt-2 text-sm text-muted">
            New listings are added regularly — reach out and we&apos;ll let you
            know the moment something fits.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
          >
            Contact us
          </Link>
        </div>
      )}
    </div>
  );
}
