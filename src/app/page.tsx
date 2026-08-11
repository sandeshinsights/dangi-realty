import Image from "next/image";
import Link from "next/link";
import { ListingCard } from "@/components/listing-card";
import { AgentCard } from "@/components/agent-card";
import { agents } from "@/data/agents";
import { featuredListings, soldListings } from "@/data/listings";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-center">
        <Image
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=80"
          alt="A warmly lit home at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/50 to-ink/20" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brass-tint">
            Everett · Malden · Greater Boston
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight text-white sm:text-6xl">
            Find your next home with people who know the neighborhood.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Buying, selling, or renting — Dangi Realty guides you through every
            step with local knowledge and straight answers.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/listings"
              className="rounded-full bg-brass px-6 py-3 font-medium text-white transition-colors hover:bg-brass-deep"
            >
              View listings
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/40 px-6 py-3 font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Talk to an agent
            </Link>
          </div>
        </div>
      </section>

      {/* Current listings */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-brass">
              On the market
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Current listings
            </h2>
          </div>
          <Link
            href="/listings"
            className="hidden text-sm font-medium text-brass hover:text-brass-deep sm:block"
          >
            See all →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredListings.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </div>
      </section>

      {/* Recently sold */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-brass">
                Track record
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                Recently sold
              </h2>
            </div>
            <Link
              href="/listings?status=sold"
              className="hidden text-sm font-medium text-brass hover:text-brass-deep sm:block"
            >
              See all →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {soldListings.slice(0, 3).map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* Agent spotlight */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-brass">
              Work with us
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              A local agent in your corner
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
              Real estate moves fast around Boston. Having someone who knows the
              streets, the schools, and the numbers makes all the difference —
              whether it&apos;s your first condo or your next investment
              property.
            </p>
            <Link
              href="/agents"
              className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
            >
              Meet our agents
            </Link>
          </div>
          <AgentCard agent={agents[0]} />
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Thinking about buying or selling?
            </h2>
            <p className="mt-2 text-white/70">
              Get a straight answer about what your home is worth — no pressure.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-full bg-brass px-6 py-3 font-medium text-white transition-colors hover:bg-brass-deep"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
