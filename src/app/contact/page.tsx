import type { Metadata } from "next";
import { AgentPortrait } from "@/components/agent-portrait";
import { ContactForm } from "@/components/contact-form";
import { CopyButton } from "@/components/copy-button";
import { PageHeader } from "@/components/section-heading";
import { primaryAgent } from "@/data/agents";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Call, email, or request a consultation with Kailas Dangi about buying, selling, or renting in Everett, Malden, Revere, and across Massachusetts.",
};

export default function ContactPage() {
  const agent = primaryAgent;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <PageHeader
        eyebrow="Contact"
        title="Let's talk real estate"
        intro="Buying your first home, selling, or just curious what your place is worth — reach out. You'll get a reply within one business day, and there's never any pressure."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <ContactForm />
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-center gap-4">
              <AgentPortrait
                agent={agent}
                className="h-16 w-16 shrink-0 text-lg"
                sizes="64px"
                crop="face"
              />
              <div>
                <p className="font-display text-xl font-semibold">{agent.name}</p>
                <p className="text-sm text-muted">{agent.designation ?? agent.title}</p>
              </div>
            </div>

            <div className="mt-5 space-y-4 border-t border-line pt-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted">
                  Phone
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`tel:${agent.phone}`}
                    className="font-medium text-brass hover:text-brass-deep"
                  >
                    {agent.phone}
                  </a>
                  <CopyButton value={agent.phone} label="Copy" copiedLabel="Copied" />
                </div>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted">
                  Email
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${agent.email}`}
                    className="break-all font-medium text-brass hover:text-brass-deep"
                  >
                    {agent.email}
                  </a>
                  <CopyButton value={agent.email} label="Copy" copiedLabel="Copied" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-brass-tint p-6">
            <p className="font-display text-lg font-semibold text-brass-deep">
              Serving all of Massachusetts
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {agent.areasServed.join(" · ")} · and anywhere else in the state
            </p>
            {agent.languages && (
              <p className="mt-4 text-sm text-ink-soft">
                <span className="font-medium">Languages: </span>
                {agent.languages.join(", ")}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
