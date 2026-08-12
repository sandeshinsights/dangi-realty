import Link from "next/link";
import { primaryAgent } from "@/data/agents";
import {
  BROKERAGE_NAME,
  BROKERAGE_URL,
  FAIR_HOUSING_NOTICE,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/site";

const explore = [
  { href: "/search", label: "Search homes" },
  { href: "/listings", label: "My listings" },
  { href: "/sold", label: "Sold properties" },
  { href: "/communities", label: "Communities" },
];

const work = [
  { href: "/buyers", label: "For buyers" },
  { href: "/sellers", label: "For sellers" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/about", label: "About me" },
];

export function SiteFooter() {
  const agent = primaryAgent;

  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-semibold">
            {SITE_NAME}
            <span className="text-brass">.</span>
          </p>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
            {agent.designation ?? agent.title} · {SITE_TAGLINE}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Helping buyers, sellers, and investors across Everett, Malden, and
            the Greater Boston area.
          </p>
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-white/50">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-brass">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-white/50">
            Work with me
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {work.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-brass">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-white/50">
            Get in touch
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`tel:${agent.phone}`} className="hover:text-brass">
                {agent.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${agent.email}`} className="hover:text-brass">
                {agent.email}
              </a>
            </li>
            <li className="text-white/70">Everett &amp; Malden, Massachusetts</li>
            <li>
              <Link href="/contact" className="font-medium text-brass hover:text-brass-tint">
                Schedule a consultation →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs leading-relaxed text-white/50 sm:px-6">
          <p>
            {agent.name}, {agent.designation ?? agent.title}, licensed in
            Massachusetts
            {agent.licenseNumber ? ` (License #${agent.licenseNumber})` : ""}.
            Brokerage:{" "}
            <a
              href={BROKERAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brass"
            >
              {BROKERAGE_NAME}
            </a>
            .
          </p>
          <p className="mt-2">{FAIR_HOUSING_NOTICE}</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {agent.name}. All rights reserved.
            </p>
            <p>Equal Housing Opportunity</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
