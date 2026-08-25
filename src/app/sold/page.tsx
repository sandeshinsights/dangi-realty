import type { Metadata } from "next";
import Link from "next/link";
import { ListingCard } from "@/components/listing-card";
import { PageHeader } from "@/components/section-heading";
import { primaryAgent } from "@/data/agents";
import { soldListings } from "@/data/listings";

export const metadata: Metadata = {
  title: "Sold Properties",
  description:
    "Recently sold homes across Everett, Malden, Revere, and Massachusetts, represented by Kailas Dangi.",
};

export default function SoldPage() {
  const agent = primaryAgent;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <PageHeader
        eyebrow="Track record"
        title="Sold properties"
        intro="Recent transactions across Everett, Malden, Revere, and the surrounding communities. Every one of these started with a conversation like the one we could have this week."
      />

      {soldListings.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {soldListings.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-line bg-surface p-12 text-center">
          <p className="font-display text-xl font-semibold">Coming soon</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
            Recent sales will be listed here.
          </p>
        </div>
      )}

      <div className="mt-12 rounded-2xl bg-ink p-6 sm:p-8">
        <p className="font-display text-2xl font-semibold text-white">
          Curious what yours would sell for?
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
          A comparative market analysis is free and takes me about a day to put
          together. You&apos;ll get a real number and the comparable sales
          behind it — with no obligation to list.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/sellers#valuation"
            className="rounded-full bg-brass px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
          >
            Request a valuation
          </Link>
          <a
            href={`tel:${agent.phone}`}
            className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Call {agent.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
