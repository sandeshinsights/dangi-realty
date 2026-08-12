"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { agents } from "@/data/agents";
import { SITE_NAME } from "@/lib/site";

const agent = agents[0];

const nav = [
  { href: "/listings", label: "Listings" },
  { href: "/agents", label: "Agents" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          {SITE_NAME}
          <span className="text-brass">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors hover:text-brass ${
                  active ? "font-medium text-brass" : "text-ink-soft"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={`tel:${agent.phone}`}
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
          >
            {agent.phone}
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-paper px-4 py-3 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-2.5 text-sm text-ink-soft"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a href={`tel:${agent.phone}`} className="block py-2.5 text-sm font-medium text-brass">
            Call {agent.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
