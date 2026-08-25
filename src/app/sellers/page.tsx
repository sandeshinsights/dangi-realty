import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/section-heading";
import { primaryAgent } from "@/data/agents";

export const metadata: Metadata = {
  title: "For Sellers",
  description:
    "Find out what your home is worth with a free comparative market analysis from Kailas Dangi, serving Everett, Malden, Revere, and all of Massachusetts.",
};

const steps = [
  {
    title: "A real valuation",
    copy: "Not an automated estimate. I look at what actually sold near you, adjust for condition and layout, and give you a range with the reasoning behind it.",
  },
  {
    title: "Preparation that pays",
    copy: "We go room by room and decide what's worth doing. Usually it's paint, decluttering, and two or three repairs — not a renovation.",
  },
  {
    title: "Marketing",
    copy: "Professional photography, a listing written to be read, and exposure on the MLS and the major portals where buyers actually look.",
  },
  {
    title: "Showings and offers",
    copy: "I handle scheduling and feedback, then walk you through every offer — price is only one part of a good one.",
  },
  {
    title: "Negotiation to closing",
    copy: "Inspection requests, appraisal issues, and lender delays are where sales fall apart. This is the part where having someone experienced matters most.",
  },
];

export default function SellersPage() {
  const agent = primaryAgent;

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <PageHeader
          eyebrow="For sellers"
          title="What's my home worth?"
          intro="Online estimates don't walk through your kitchen. A comparative market analysis does — it's free, there's no obligation, and you'll know where you actually stand before you decide anything."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-2xl border border-line bg-surface p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brass-tint font-display text-sm font-semibold text-brass-deep">
                {index + 1}
              </span>
              <p className="mt-4 font-display text-lg font-semibold">{step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.copy}</p>
            </div>
          ))}
        </div>
      </div>

      <section id="valuation" className="scroll-mt-24 border-t border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_420px]">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-brass">
              Free home valuation
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Request your CMA
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-ink-soft">
              Send me the address and anything you think I should know about the
              property. I&apos;ll put together a comparative market analysis and
              walk you through it — by phone, or in person if you&apos;d rather.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-ink-soft">
              {[
                "Free, with no obligation to list",
                "Based on real comparable sales, not an algorithm",
                "Includes what I'd do to the property before listing",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-brass">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-soft">
              Would rather just talk it over? Call{" "}
              <a href={`tel:${agent.phone}`} className="font-medium text-brass">
                {agent.phone}
              </a>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <ContactForm variant="valuation" />
          </div>
        </div>
      </section>
    </>
  );
}
