import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/section-heading";
import { primaryAgent } from "@/data/agents";
import { communities } from "@/data/communities";
import { listings } from "@/data/listings";

export const metadata: Metadata = {
  title: "Communities",
  description:
    "Everett, Malden, Revere, Medford, Chelsea, and Melrose — the Massachusetts communities Kailas Dangi knows best.",
};

export default function CommunitiesPage() {
  const agent = primaryAgent;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <PageHeader
        eyebrow="Local expertise"
        title="Communities I serve"
        intro="I work north of Boston, in the cities I know street by street. Here's an honest look at each one — what the housing stock is like, how you get into the city, and who tends to buy there."
      />

      <nav className="mt-8 flex flex-wrap gap-2">
        {communities.map((community) => (
          <a
            key={community.slug}
            href={`#${community.slug}`}
            className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-brass hover:text-brass"
          >
            {community.name}
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-12">
        {communities.map((community) => {
          const available = listings.filter(
            (l) => l.address.city === community.name && l.status !== "sold"
          );

          return (
            <section
              key={community.slug}
              id={community.slug}
              className="scroll-mt-28 border-t border-line pt-10 first:border-0 first:pt-0"
            >
              <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
                <div>
                  <h2 className="font-display text-3xl font-semibold">
                    {community.name}, MA
                  </h2>
                  <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
                    {community.description}
                  </p>
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {community.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2 text-sm text-ink-soft">
                        <span className="text-brass">·</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <aside className="rounded-2xl border border-line bg-surface p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    In {community.name} right now
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold">
                    {available.length}{" "}
                    <span className="text-base font-normal text-muted">
                      {available.length === 1 ? "listing" : "listings"}
                    </span>
                  </p>
                  <div className="mt-4 space-y-2">
                    <Link
                      href="/search"
                      className="block rounded-full bg-ink px-4 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-brass-deep"
                    >
                      Search {community.name}
                    </Link>
                    <Link
                      href="/contact"
                      className="block rounded-full border border-line px-4 py-2.5 text-center text-sm font-medium text-ink transition-colors hover:border-brass hover:text-brass"
                    >
                      Ask about {community.name}
                    </Link>
                  </div>
                </aside>
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-14 rounded-2xl bg-brass-tint p-6 sm:p-8">
        <p className="font-display text-xl font-semibold text-brass-deep">
          Don&apos;t see your town?
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          These are the communities I know best, but I work throughout the
          Greater Boston area. Call {agent.phone} and tell me where you&apos;re
          looking.
        </p>
      </div>
    </div>
  );
}
