import Link from "next/link";
import { AgentPortrait } from "@/components/agent-portrait";
import { CopyButton } from "@/components/copy-button";
import type { Agent } from "@/lib/types";

/** Sidebar contact card — used on listing detail pages. */
export function AgentContactCard({ agent }: { agent: Agent }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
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

      <p className="mt-5 text-sm leading-relaxed text-ink-soft">
        Questions about this property, or want to see it in person? Reach out
        directly — you&apos;ll hear back the same day.
      </p>

      <div className="mt-5 space-y-2">
        <a
          href={`tel:${agent.phone}`}
          className="block rounded-full bg-ink px-5 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-brass-deep"
        >
          Call {agent.phone}
        </a>
        <Link
          href="/contact"
          className="block rounded-full border border-line px-5 py-2.5 text-center text-sm font-medium text-ink transition-colors hover:border-brass hover:text-brass"
        >
          Request a showing
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
        <a
          href={`mailto:${agent.email}`}
          className="break-all text-sm font-medium text-brass hover:text-brass-deep"
        >
          {agent.email}
        </a>
        <CopyButton value={agent.email} label="Copy" copiedLabel="Copied" />
      </div>
    </div>
  );
}
