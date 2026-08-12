import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AgentContactCard } from "@/components/agent-contact-card";
import { getAgent } from "@/data/agents";
import { getListing, listings } from "@/data/listings";
import { formatPrice, formatSoldDate, shortAddress, statusLabel } from "@/lib/format";

export function generateStaticParams() {
  return listings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/listings/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) return {};
  return {
    title: `${listing.title} — ${shortAddress(listing)}`,
    description: listing.description,
    openGraph: { images: [listing.image] },
  };
}

export default async function ListingDetailPage({
  params,
}: PageProps<"/listings/[slug]">) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) notFound();

  const agent = getAgent(listing.agentId);
  const sold = listing.status === "sold";
  const photos = [listing.image, ...listing.gallery];

  const facts: [string, string][] = [
    ["Bedrooms", String(listing.beds)],
    ["Bathrooms", String(listing.baths)],
    ["Living area", `${listing.sqft.toLocaleString()} sq ft`],
    ["Property type", listing.propertyType],
  ];
  if (listing.yearBuilt) facts.push(["Year built", String(listing.yearBuilt)]);
  if (sold && listing.soldDate) facts.push(["Sold", formatSoldDate(listing.soldDate)]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href={sold ? "/sold" : "/listings"}
        className="text-sm font-medium text-brass hover:text-brass-deep"
      >
        {sold ? "← Back to sold properties" : "← Back to listings"}
      </Link>

      {/* Photos */}
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-line md:col-span-2 md:aspect-auto md:min-h-[420px]">
          <Image
            src={photos[0]}
            alt={listing.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 66vw"
            className="object-cover"
          />
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
          {photos.slice(1, 3).map((src, i) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-line">
              <Image
                src={src}
                alt={`${listing.title} — photo ${i + 2}`}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
              sold ? "bg-line text-ink-soft" : "bg-brass text-white"
            }`}
          >
            {statusLabel(listing.status)}
          </span>
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            {listing.title}
          </h1>
          <p className="mt-2 text-muted">
            {listing.address.street}, {listing.address.city},{" "}
            {listing.address.state} {listing.address.zip}
          </p>
          <p className="mt-4 text-3xl font-semibold">
            {sold && <span className="mr-2 text-lg font-normal text-muted">Sold for</span>}
            {formatPrice(listing)}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-3">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  {label}
                </dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-10 font-display text-2xl font-semibold">About this home</h2>
          <p className="mt-3 leading-relaxed text-ink-soft">{listing.description}</p>

          <h2 className="mt-10 font-display text-2xl font-semibold">Highlights</h2>
          <ul className="mt-3 space-y-2">
            {listing.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-ink-soft">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-muted">
            {sold ? "Listed by" : "Ask about this home"}
          </p>
          {agent && <AgentContactCard agent={agent} />}
        </aside>
      </div>
    </div>
  );
}
