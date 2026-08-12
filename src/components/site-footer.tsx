import Link from "next/link";
import { agents } from "@/data/agents";
import { SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  const agent = agents[0];

  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold">
            {SITE_NAME}
            <span className="text-brass">.</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
            Helping buyers, sellers, and renters across Everett, Malden, and the
            Greater Boston area.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-white/50">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/listings" className="hover:text-brass">Current listings</Link></li>
            <li><Link href="/listings?status=sold" className="hover:text-brass">Recently sold</Link></li>
            <li><Link href="/agents" className="hover:text-brass">Our agents</Link></li>
            <li><Link href="/contact" className="hover:text-brass">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-white/50">
            Get in touch
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`tel:${agent.phone}`} className="hover:text-brass">{agent.phone}</a>
            </li>
            <li>
              <a href={`mailto:${agent.email}`} className="hover:text-brass">
                {agent.email}
              </a>
            </li>
            <li className="text-white/70">Everett &amp; Malden, Massachusetts</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p>Equal Housing Opportunity</p>
        </div>
      </div>
    </footer>
  );
}
