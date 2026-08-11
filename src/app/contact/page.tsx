import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { agents } from "@/data/agents";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Dangi Realty about buying, selling, or renting in Everett, Malden, and Greater Boston.",
};

export default function ContactPage() {
  const agent = agents[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <p className="text-sm font-medium uppercase tracking-wider text-brass">
        Contact
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
        Let&apos;s talk real estate
      </h1>
      <p className="mt-3 max-w-xl text-ink-soft">
        Whether you&apos;re buying your first home, selling, or just curious
        what your place is worth — reach out. No pressure, ever.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <ContactForm />
        </div>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className="text-sm font-medium uppercase tracking-wider text-muted">
              Call or email
            </p>
            <p className="mt-3 font-display text-xl font-semibold">{agent.name}</p>
            <p className="text-sm text-muted">{agent.title}</p>
            <div className="mt-4 space-y-2 text-sm">
              <p>
                <a href={`tel:${agent.phone}`} className="font-medium text-brass hover:text-brass-deep">
                  {agent.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${agent.email}`} className="font-medium text-brass hover:text-brass-deep">
                  {agent.email}
                </a>
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-brass-tint p-6">
            <p className="font-display text-lg font-semibold text-brass-deep">
              Serving Greater Boston
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {agent.areasServed.join(" · ")}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
