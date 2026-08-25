import Image from "next/image";
import Link from "next/link";
import { AgentPortrait } from "@/components/agent-portrait";
import { ListingCard } from "@/components/listing-card";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialGrid } from "@/components/testimonial-list";
import { communities } from "@/data/communities";
import { primaryAgent } from "@/data/agents";
import { featuredListings, soldListings } from "@/data/listings";
import { testimonials } from "@/data/testimonials";
import {
  BROKERAGE_NAME,
  SERVICE_AREA_SHORT,
  SITE_HEADLINE,
  SITE_TAGLINE,
} from "@/lib/site";

const services = [
  {
    href: "/buyers",
    label: "Buy",
    title: "Buying a home",
    copy: "From pre-approval to keys in hand, with someone who will tell you when a house isn't worth it.",
  },
  {
    href: "/sellers",
    label: "Sell",
    title: "Selling a home",
    copy: "Pricing backed by real comparables, preparation that pays for itself, and negotiation on your side.",
  },
  {
    href: "/listings?status=for-rent",
    label: "Rent",
    title: "Renting",
    copy: "Apartments and units across Everett, Malden, Revere, and the surrounding communities.",
  },
];

export default function HomePage() {
  const agent = primaryAgent;

  return (
    <>
      {/* Hero — the agent is the brand */}
      <section className="relative overflow-hidden bg-ink">
        <Image
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-6xl">
              {agent.name}
            </h1>
            <p className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-brass-tint">
              {agent.designation ?? agent.title} · {SITE_TAGLINE}
            </p>
            <p className="mt-6 max-w-xl font-display text-2xl leading-snug text-white/90 sm:text-3xl">
              &ldquo;{SITE_HEADLINE}&rdquo;
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-white/70">
              Helping you buy, sell, and invest in Massachusetts real estate —
              with local knowledge of Everett, Malden, and Revere, clients all
              over the state, and straight answers at every step.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/search"
                className="rounded-full bg-brass px-6 py-3 font-medium text-white transition-colors hover:bg-brass-deep"
              >
                Search Homes
              </Link>
              <Link
                href="/sellers#valuation"
                className="rounded-full border border-white/40 px-6 py-3 font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                What&apos;s My Home Worth?
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/40 px-6 py-3 font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-xs rounded-3xl border border-white/15 bg-white/5 p-6 text-center backdrop-blur-sm">
              <AgentPortrait
                agent={agent}
                className="mx-auto h-40 w-40 text-4xl"
                sizes="160px"
                crop="face"
                priority
              />
              <p className="mt-5 font-display text-xl font-semibold text-white">
                {agent.name}
              </p>
              <p className="text-sm text-white/60">
                {agent.designation ?? agent.title}
              </p>
              <div className="mt-5 space-y-2 text-sm">
                <a
                  href={`tel:${agent.phone}`}
                  className="block rounded-full bg-white px-4 py-2.5 font-medium text-ink transition-colors hover:bg-brass-tint"
                >
                  {agent.phone}
                </a>
                <Link
                  href="/contact"
                  className="block rounded-full border border-white/30 px-4 py-2.5 font-medium text-white transition-colors hover:bg-white/10"
                >
                  Email {agent.name.split(" ")[0]}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credibility strip */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 text-sm sm:grid-cols-3 sm:px-6">
          <p className="text-ink-soft">
            <span className="font-medium">Serving </span>
            {SERVICE_AREA_SHORT}
          </p>
          {agent.languages && (
            <p className="text-ink-soft sm:text-center">
              <span className="font-medium">Speaks </span>
              {agent.languages.join(" · ")}
            </p>
          )}
          <p className="text-ink-soft sm:text-right">
            <span className="font-medium">Brokerage </span>
            {BROKERAGE_NAME}
          </p>
        </div>
      </section>

      {/* Buy / Sell / Rent */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading eyebrow="How I help" title="Wherever you are in the process" />
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brass"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                {service.label}
              </p>
              <p className="mt-3 font-display text-xl font-semibold">{service.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{service.copy}</p>
              <span className="mt-4 inline-block text-sm font-medium text-brass group-hover:text-brass-deep">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Personal story */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[300px_1fr]">
          <AgentPortrait
            agent={agent}
            rounded="rounded-3xl"
            className="mx-auto aspect-[4/5] w-full max-w-[300px] text-6xl"
            sizes="(max-width: 1024px) 60vw, 300px"
          />
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-brass">
              About me
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              A local professional in your corner
            </h2>
            {(agent.story ?? [agent.bio]).slice(0, 2).map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
              >
                More about {agent.name.split(" ")[0]}
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brass hover:text-brass"
              >
                Schedule a consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Current listings */}
      {featuredListings.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading eyebrow="On the market" title="My listings" href="/listings" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        </section>
      )}

      {/* Recently sold */}
      {soldListings.length > 0 && (
        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <SectionHeading eyebrow="Track record" title="Recently sold" href="/sold" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {soldListings.slice(0, 3).map((listing) => (
                <ListingCard key={listing.slug} listing={listing} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Communities */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          eyebrow="Local expertise"
          title="Communities I serve"
          href="/communities"
        />
        <div className="mt-8 flex flex-wrap gap-3">
          {communities.map((community) => (
            <Link
              key={community.slug}
              href={`/communities#${community.slug}`}
              className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:border-brass hover:text-brass"
            >
              {community.name}, MA
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials — hidden until there are real reviews */}
      {testimonials.length > 0 && (
        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <SectionHeading
              eyebrow="Client reviews"
              title="What clients say"
              href="/testimonials"
            />
            <div className="mt-8">
              <TestimonialGrid testimonials={testimonials.slice(0, 3)} />
            </div>
          </div>
        </section>
      )}

      {/* CTA band */}
      <section className="bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Thinking about a move?
            </h2>
            <p className="mt-2 text-white/70">
              Get a straight answer about what your home is worth — no pressure,
              no obligation.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/sellers#valuation"
              className="rounded-full bg-brass px-6 py-3 font-medium text-white transition-colors hover:bg-brass-deep"
            >
              What&apos;s my home worth?
            </Link>
            <a
              href={`tel:${agent.phone}`}
              className="rounded-full border border-white/40 px-6 py-3 font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Call {agent.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
