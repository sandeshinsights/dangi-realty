"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { primaryAgent } from "@/data/agents";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

const nav = [
  { href: "/search", label: "Search Homes" },
  { href: "/listings", label: "Listings" },
  { href: "/buyers", label: "Buyers" },
  { href: "/sellers", label: "Sellers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Secondary destinations — surfaced in the mobile menu and the footer. */
const moreNav = [
  { href: "/sold", label: "Sold Properties" },
  { href: "/communities", label: "Communities" },
  { href: "/testimonials", label: "Testimonials" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="leading-tight" onClick={() => setOpen(false)}>
          <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
            {SITE_NAME}
            <span className="text-brass">.</span>
          </span>
          <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-muted sm:text-[11px]">
            {primaryAgent.designation ?? primaryAgent.title} · {SITE_TAGLINE}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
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
            href={`tel:${primaryAgent.phone}`}
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
          >
            {primaryAgent.phone}
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="lg:hidden"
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
        <nav className="border-t border-line bg-paper px-4 py-3 lg:hidden">
          {[...nav, ...moreNav].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-2.5 text-sm text-ink-soft"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`tel:${primaryAgent.phone}`}
            className="mt-2 block rounded-full bg-ink px-5 py-2.5 text-center text-sm font-medium text-white"
          >
            Call {primaryAgent.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
