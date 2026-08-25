import type { Metadata } from "next";
import Link from "next/link";
import { AgentPortrait } from "@/components/agent-portrait";
import { PageHeader } from "@/components/section-heading";
import { primaryAgent } from "@/data/agents";
import { communities } from "@/data/communities";
import { BROKERAGE_NAME, BROKERAGE_URL, SERVICE_AREA } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Meet Kailas Dangi — a Massachusetts real estate professional serving Everett, Malden, Revere, and clients across Massachusetts.",
};

export default function AboutPage() {
  const agent = primaryAgent;

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <PageHeader
          eyebrow="About me"
          title={agent.name}
          intro={`${agent.designation ?? agent.title} serving ${SERVICE_AREA}.`}
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[320px_1fr]">
          <div className="space-y-6">
            <AgentPortrait
              agent={agent}
              rounded="rounded-3xl"
              className="aspect-[4/5] w-full text-6xl"
              sizes="(max-width: 1024px) 90vw, 320px"
              priority
            />

            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                Get in touch
              </p>
              <div className="mt-3 space-y-2 text-sm">
                <p>
                  <a
                    href={`tel:${agent.phone}`}
                    className="font-medium text-brass hover:text-brass-deep"
                  >
                    {agent.phone}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${agent.email}`}
                    className="font-medium text-brass hover:text-brass-deep break-all"
                  >
                    {agent.email}
                  </a>
                </p>
              </div>
              {agent.languages && (
                <>
                  <p className="mt-5 text-xs font-medium uppercase tracking-wider text-muted">
                    Languages
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    {agent.languages.join(", ")}
                  </p>
                </>
              )}
              <p className="mt-5 text-xs font-medium uppercase tracking-wider text-muted">
                Brokerage
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                <a
                  href={BROKERAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass"
                >
                  {BROKERAGE_NAME}
                </a>
              </p>
              {agent.licenseNumber && (
                <>
                  <p className="mt-5 text-xs font-medium uppercase tracking-wider text-muted">
                    MA license
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">#{agent.licenseNumber}</p>
                </>
              )}
            </div>
          </div>

          <div>
            <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
              {(agent.story ?? [agent.bio]).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h2 className="mt-12 font-display text-2xl font-semibold">
              Where I work
            </h2>
            <p className="mt-2 text-ink-soft">
              Everett, Malden, and Revere are the communities I know best — the
              ones where I can tell you which streets flood, which blocks are
              quiet, and what a fair price actually looks like. I work with
              clients across the rest of Massachusetts too.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {agent.areasServed.map((area) => (
                <span
                  key={area}
                  className="rounded-full bg-surface px-4 py-2 text-sm text-ink-soft ring-1 ring-line"
                >
                  {area}, MA
                </span>
              ))}
            </div>
            <Link
              href="/communities"
              className="mt-5 inline-block text-sm font-medium text-brass hover:text-brass-deep"
            >
              Read about each community →
            </Link>

            <h2 className="mt-12 font-display text-2xl font-semibold">
              What working together looks like
            </h2>
            <ul className="mt-5 space-y-4">
              {[
                {
                  title: "You get a straight answer",
                  copy: "If a house is overpriced or a deal doesn't make sense, I'll say so — even when it costs me the commission.",
                },
                {
                  title: "You hear back quickly",
                  copy: "In this market, a day of silence can cost you the house. Call, text, or email — you'll get a reply.",
                },
                {
                  title: "You're never rushed",
                  copy: "Some clients buy in three weeks, some take a year. Both are fine. The timeline is yours.",
                },
              ].map((item) => (
                <li key={item.title} className="rounded-2xl border border-line bg-surface p-5">
                  <p className="font-medium">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.copy}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
              >
                Schedule a consultation
              </Link>
              <Link
                href="/listings"
                className="rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-brass hover:text-brass"
              >
                See my listings
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-sm font-medium uppercase tracking-wider text-brass">
            Local expertise
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold">
            {communities.length} communities, one phone call
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {communities.map((community) => (
              <Link
                key={community.slug}
                href={`/communities#${community.slug}`}
                className="rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:border-brass hover:text-brass"
              >
                {community.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
