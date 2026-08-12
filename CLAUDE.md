# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Marketing/listings website for **Dangi Realty**, a real-estate agency serving Everett, Malden, and the Greater Boston area (US market: USD, sq ft). Reference for brand/contact facts: https://www.dangirealtygroup.com/. Only agent **Kailas Jang Dangi** is featured for now, per the owner's instruction.

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` — production build; also the main correctness check (runs TypeScript)
- `npm run lint` — ESLint
- There are no tests yet.

## Stack

Next.js 16 (App Router, TypeScript, Turbopack) + Tailwind CSS v4. Next.js bundles version-matched docs at `node_modules/next/dist/docs/` — consult them before writing framework code (see AGENTS.md).

## Architecture

**No database, no CMS.** All content lives in typed data files — this is deliberate for v1; a Prisma/Postgres layer may come later:

- `src/lib/types.ts` — `Listing` and `Agent` interfaces. Listing `status` is `"for-sale" | "for-rent" | "sold"`; for rentals `price` means monthly rent.
- `src/data/listings.ts` — all listings **(currently placeholder/sample data — real listings will replace them incrementally)** plus derived exports (`currentListings`, `soldListings`, `featuredListings`) and lookups. Adding/editing a listing here automatically updates the home page, listings page, detail pages, and sitemap.
- `src/data/agents.ts` — agent records. Contact info (617-249-6653, dangireal@gmail.com) is real and owner-provided; the bio is placeholder copy. The header and footer read phone/email from here, so this file is the single source of truth for contact details.
- `src/lib/site.ts` — site name, description, and `SITE_URL` (update when production domain is decided; feeds `metadataBase`, sitemap, robots).
- `src/lib/format.ts` — price/date/address/status formatting helpers.

**Pages** (`src/app/`): home, `/listings` (tab filter via `?status=` query param, filtered client-side in `src/components/listings-explorer.tsx` so the page stays static), `/listings/[slug]` (SSG via `generateStaticParams`), `/agents`, `/contact`. Everything prerenders statically — keep it that way unless a feature truly needs dynamic rendering.

**Design system**: Tailwind v4 theme tokens in `src/app/globals.css` (`paper`/`surface` backgrounds, `ink` text, `brass` accent, `line` borders; `font-display` = Fraunces serif, `font-sans` = Inter). Use these tokens, not raw hex values, so the look stays consistent. Light theme only by design.

**Images**: listing photos are hot-linked Unsplash placeholders (allowed via `remotePatterns` in `next.config.ts`). When real photos arrive, move them to `/public` and remove the remote pattern. Agent "photos" are intentionally initials-monograms — do not substitute stock photos of people for real agents.

**Contact form** (`src/components/contact-form.tsx`) has no backend — it composes a `mailto:` to the agent. Replacing it with an API route or form service is a known future task.

## Conventions

- Real people's facts (names, phone numbers, emails) come from the reference site only — never invent bios' credentials, license numbers, sale statistics, or testimonials.
- Placeholder data must stay clearly marked as such in the data files.
