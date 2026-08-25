import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingsExplorer } from "@/components/listings-explorer";
import { PageHeader } from "@/components/section-heading";
import { listings } from "@/data/listings";

export const metadata: Metadata = {
  title: "My Listings",
  description:
    "Homes for sale and for rent represented by Kailas Dangi across Everett, Malden, Revere, and Massachusetts, plus recently sold properties.",
};

export default function ListingsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <PageHeader
        eyebrow="Properties"
        title="My listings"
        intro="Homes I'm currently representing across Greater Boston, plus a look at what's recently sold. Looking for something else? Use the full search."
      />
      <div className="mt-10">
        <Suspense>
          <ListingsExplorer listings={listings} />
        </Suspense>
      </div>
    </div>
  );
}
