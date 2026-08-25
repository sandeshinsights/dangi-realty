"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ListingCard } from "@/components/listing-card";
import type { Listing } from "@/lib/types";

const tabs = [
  { key: "current", label: "Current" },
  { key: "coming-soon", label: "Coming Soon" },
  { key: "for-sale", label: "For Sale" },
  { key: "for-rent", label: "For Rent" },
  { key: "sold", label: "Sold" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

const sorts = {
  newest: "Newest first",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  "sqft-desc": "Largest first",
} as const;

type SortKey = keyof typeof sorts;

function filterByTab(listings: Listing[], tab: TabKey): Listing[] {
  if (tab === "current") return listings.filter((l) => l.status !== "sold");
  return listings.filter((l) => l.status === tab);
}

const selectClasses =
  "w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-sm outline-none transition-colors focus:border-brass";

export function ListingsExplorer({
  listings,
  showFilters = false,
}: {
  listings: Listing[];
  showFilters?: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const raw = searchParams.get("status");
  const active: TabKey = tabs.some((t) => t.key === raw) ? (raw as TabKey) : "current";

  const [keyword, setKeyword] = useState("");
  const [city, setCity] = useState("all");
  const [propertyType, setPropertyType] = useState("all");
  const [minBeds, setMinBeds] = useState("any");
  const [maxPrice, setMaxPrice] = useState("any");
  const [sort, setSort] = useState<SortKey>("newest");

  const cities = useMemo(
    () => [...new Set(listings.map((l) => l.address.city))].sort(),
    [listings]
  );
  const propertyTypes = useMemo(
    () => [...new Set(listings.map((l) => l.propertyType))].sort(),
    [listings]
  );

  const visible = useMemo(() => {
    let result = filterByTab(listings, active);

    if (showFilters) {
      const needle = keyword.trim().toLowerCase();
      if (needle) {
        result = result.filter((l) =>
          [l.title, l.description, l.address.street, l.address.city, l.address.zip]
            .join(" ")
            .toLowerCase()
            .includes(needle)
        );
      }
      if (city !== "all") result = result.filter((l) => l.address.city === city);
      if (propertyType !== "all") {
        result = result.filter((l) => l.propertyType === propertyType);
      }
      if (minBeds !== "any") result = result.filter((l) => l.beds >= Number(minBeds));
      // A listing with no price yet can't be shown to satisfy a ceiling, so a
      // max-price filter excludes it rather than implying it fits.
      if (maxPrice !== "any") {
        result = result.filter(
          (l) => l.price !== undefined && l.price <= Number(maxPrice)
        );
      }

      result = [...result].sort((a, b) => {
        switch (sort) {
          case "price-asc":
            // Unpriced listings sort last either way.
            return (a.price ?? Infinity) - (b.price ?? Infinity);
          case "price-desc":
            return (b.price ?? -Infinity) - (a.price ?? -Infinity);
          case "sqft-desc":
            return (b.sqft ?? 0) - (a.sqft ?? 0);
          default:
            return (b.soldDate ?? "").localeCompare(a.soldDate ?? "");
        }
      });
    }

    return result;
  }, [listings, active, showFilters, keyword, city, propertyType, minBeds, maxPrice, sort]);

  // Rent prices and sale prices live on very different scales, so the ceiling
  // options follow whichever tab is showing.
  const priceOptions =
    active === "for-rent"
      ? [1500, 2000, 2500, 3000, 4000]
      : [400_000, 600_000, 800_000, 1_000_000, 1_500_000];

  const filtersDirty =
    keyword !== "" ||
    city !== "all" ||
    propertyType !== "all" ||
    minBeds !== "any" ||
    maxPrice !== "any";

  function resetFilters() {
    setKeyword("");
    setCity("all");
    setPropertyType("all");
    setMinBeds("any");
    setMaxPrice("any");
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Link
            key={tab.key}
            href={tab.key === "current" ? pathname : `${pathname}?status=${tab.key}`}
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

      {showFilters && (
        <div className="mt-6 rounded-2xl border border-line bg-surface p-4 sm:p-5">
          <label className="block">
            <span className="sr-only">Search by address, city, or keyword</span>
            <input
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search by address, city, ZIP, or keyword…"
              className="w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-brass"
            />
          </label>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted">
                City
              </span>
              <select value={city} onChange={(e) => setCity(e.target.value)} className={selectClasses}>
                <option value="all">All cities</option>
                {cities.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted">
                Property type
              </span>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className={selectClasses}
              >
                <option value="all">Any type</option>
                {propertyTypes.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted">
                Beds
              </span>
              <select
                value={minBeds}
                onChange={(e) => setMinBeds(e.target.value)}
                className={selectClasses}
              >
                <option value="any">Any</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}+ beds
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted">
                Max price
              </span>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className={selectClasses}
              >
                <option value="any">No max</option>
                {priceOptions.map((value) => (
                  <option key={value} value={value}>
                    {value >= 10_000
                      ? `$${(value / 1000).toLocaleString()}k`
                      : `$${value.toLocaleString()}/mo`}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted">
                Sort by
              </span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className={selectClasses}
              >
                {Object.entries(sorts).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="text-sm text-muted">
              {visible.length} {visible.length === 1 ? "property" : "properties"}
            </p>
            {filtersDirty && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-medium text-brass hover:text-brass-deep"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      )}

      {visible.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-surface p-12 text-center">
          <p className="font-display text-xl font-semibold">Nothing matches yet</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
            {filtersDirty
              ? "Try widening your search — or tell me what you're after and I'll watch the market for you."
              : "New listings are added regularly. Tell me what you're looking for and I'll let you know the moment something fits."}
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
          >
            Tell me what you&apos;re looking for
          </Link>
        </div>
      )}
    </div>
  );
}
