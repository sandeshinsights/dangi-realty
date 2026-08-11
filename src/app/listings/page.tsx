import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingsExplorer } from "@/components/listings-explorer";
import { listings } from "@/data/listings";

export const metadata: Metadata = {
  title: "Listings",
  description:
    "Browse current homes for sale and rent, and recently sold properties, across Everett, Malden, and Greater Boston.",
};

export default function ListingsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <p className="text-sm font-medium uppercase tracking-wider text-brass">
        Properties
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
        Listings
      </h1>
      <p className="mt-3 max-w-xl text-ink-soft">
        Homes for sale and rent across Greater Boston, plus a look at what
        we&apos;ve recently sold.
      </p>
      <div className="mt-10">
        <Suspense>
          <ListingsExplorer listings={listings} />
        </Suspense>
      </div>
    </div>
  );
}
