import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ListingsExplorer } from "@/components/listings-explorer";
import { PageHeader } from "@/components/section-heading";
import { primaryAgent } from "@/data/agents";
import { listings } from "@/data/listings";

export const metadata: Metadata = {
  title: "Search Homes",
  description:
    "Search homes for sale and for rent across Everett, Malden, Medford, and Greater Boston by city, property type, beds, and price.",
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <PageHeader
        eyebrow="Search homes"
        title="Find your next place"
        intro="Filter by city, property type, bedrooms, and price. Looking for something you don't see here? Tell me what you're after and I'll search the full MLS on your behalf."
      />

      <div className="mt-10">
        <Suspense>
          <ListingsExplorer listings={listings} showFilters />
        </Suspense>
      </div>

      {/* ⚠️ Placeholder for MLS/IDX. This search covers Kailas's own listings
          only until an IDX feed is licensed — see CLAUDE.md. */}
      <div className="mt-12 rounded-2xl border border-line bg-brass-tint p-6 sm:p-8">
        <p className="font-display text-xl font-semibold text-brass-deep">
          Want to see everything on the market?
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          This page shows {primaryAgent.name.split(" ")[0]}&apos;s own listings.
          For the full MLS — including homes listed by every other agent in
          Massachusetts — send over your criteria and you&apos;ll get matching
          properties by email as soon as they hit the market.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
          >
            Set up my home search
          </Link>
          <a
            href={`tel:${primaryAgent.phone}`}
            className="rounded-full border border-brass/40 px-5 py-2.5 text-sm font-medium text-brass-deep transition-colors hover:bg-white"
          >
            Call {primaryAgent.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
