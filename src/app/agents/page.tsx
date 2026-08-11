import type { Metadata } from "next";
import { AgentCard } from "@/components/agent-card";
import { agents } from "@/data/agents";

export const metadata: Metadata = {
  title: "Our Agents",
  description:
    "Meet the Dangi Realty team — local agents serving Everett, Malden, and the Greater Boston area.",
};

export default function AgentsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <p className="text-sm font-medium uppercase tracking-wider text-brass">
        The team
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
        Our agents
      </h1>
      <p className="mt-3 max-w-xl text-ink-soft">
        Local experts who live and work in the neighborhoods they serve.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
}
