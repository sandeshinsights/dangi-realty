import type { Agent } from "@/lib/types";

function initials(name: string): string {
  const parts = name.split(" ");
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brass-tint font-display text-xl font-semibold text-brass-deep sm:h-20 sm:w-20 sm:text-2xl">
          {initials(agent.name)}
        </div>
        <div>
          <p className="font-display text-xl font-semibold sm:text-2xl">{agent.name}</p>
          <p className="text-sm text-muted">{agent.title}</p>
        </div>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-ink-soft">{agent.bio}</p>
      <p className="mt-4 text-xs font-medium uppercase tracking-wider text-muted">
        Areas served
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {agent.areasServed.map((area) => (
          <span
            key={area}
            className="rounded-full bg-paper px-3 py-1 text-xs text-ink-soft ring-1 ring-line"
          >
            {area}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={`tel:${agent.phone}`}
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
        >
          Call {agent.phone}
        </a>
        <a
          href={`mailto:${agent.email}`}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brass hover:text-brass"
        >
          Email
        </a>
      </div>
    </div>
  );
}
