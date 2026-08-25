import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/section-heading";
import { primaryAgent } from "@/data/agents";

export const metadata: Metadata = {
  title: "For Buyers",
  description:
    "A step-by-step guide to buying a home in Everett, Malden, Revere, and anywhere in Massachusetts — and a free buyer consultation with Kailas Dangi.",
};

const steps = [
  {
    title: "Talk it through",
    copy: "We start with a conversation: what you want, where you want it, and what you're comfortable spending. No commitment, no pressure.",
  },
  {
    title: "Get pre-approved",
    copy: "A lender confirms what you can borrow. In a competitive market, sellers rarely take an offer seriously without it. I can point you to lenders worth talking to.",
  },
  {
    title: "See homes",
    copy: "You get new listings the moment they hit the market, and we tour the ones worth your Saturday. I'll tell you what I'd want fixed before I bought it.",
  },
  {
    title: "Make an offer",
    copy: "We look at real comparable sales, decide on a number and terms together, and I handle the negotiation.",
  },
  {
    title: "Inspection and appraisal",
    copy: "An inspector goes through the house. If something serious turns up, we renegotiate or walk — that's what the contingency is for.",
  },
  {
    title: "Close",
    copy: "Final walkthrough, paperwork at the closing table, keys in your hand. I'm there for all of it.",
  },
];

export default function BuyersPage() {
  const agent = primaryAgent;

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <PageHeader
          eyebrow="For buyers"
          title="Buying a home in Massachusetts"
          intro="Whether it's your first condo or your fourth investment property, the process is the same six steps. Here's how it goes — and what I do at each one."
        />

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-line bg-surface p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brass-tint font-display text-sm font-semibold text-brass-deep">
                {index + 1}
              </span>
              <p className="mt-4 font-display text-lg font-semibold">{step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.copy}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-2xl bg-brass-tint p-6 sm:p-8">
          <p className="font-display text-xl font-semibold text-brass-deep">
            First time buying?
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
            Massachusetts has down payment assistance and first-time buyer
            programs that a lot of people never hear about. Ask me — it&apos;s
            worth ten minutes of your time to find out whether you qualify.
          </p>
        </div>
      </div>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_420px]">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-brass">
              Buyer consultation
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Start with a conversation
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-ink-soft">
              Tell me roughly what you&apos;re looking for and where you are in
              the process. I&apos;ll come back with honest expectations on
              price, timing, and what&apos;s realistic in your target
              neighborhoods — and set you up to get matching listings by email.
            </p>
            <p className="mt-4 text-sm text-ink-soft">
              Prefer to talk?{" "}
              <a href={`tel:${agent.phone}`} className="font-medium text-brass">
                {agent.phone}
              </a>
              , or{" "}
              <Link href="/search" className="font-medium text-brass">
                browse current listings
              </Link>{" "}
              first.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <ContactForm variant="consultation" />
          </div>
        </div>
      </section>
    </>
  );
}
