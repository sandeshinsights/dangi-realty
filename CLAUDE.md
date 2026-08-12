# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

**Personal-brand website for Kailas Dangi**, an individual real-estate agent serving Everett, Malden, and the Greater Boston area (US market: USD, sq ft). The agent is the brand; **Dangi Realty** (https://www.dangirealtygroup.com/) is his brokerage affiliation and appears only as attribution — it is the parent agency's site, not this one. This site exists to drive his personal lead flow.

Copy is written in **first person, singular** ("I", not "we") throughout.

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` — production build; also the main correctness check (runs TypeScript)
- `npm run lint` — ESLint
- There are no tests yet.

## Stack

Next.js 16 (App Router, TypeScript, Turbopack) + Tailwind CSS v4. Next.js bundles version-matched docs at `node_modules/next/dist/docs/` — consult them before writing framework code (see AGENTS.md).

## Architecture

**No database, no CMS.** All content lives in typed data files — this is deliberate for v1; a Prisma/Postgres layer may come later:

- `src/lib/types.ts` — `Listing`, `Agent`, `Testimonial`, `Community` interfaces. Listing `status` is `"for-sale" | "for-rent" | "sold"`; for rentals `price` means monthly rent.
- `src/data/listings.ts` — all listings **(currently placeholder/sample data — real listings will replace them incrementally)** plus derived exports (`currentListings`, `soldListings`, `featuredListings`) and lookups. Adding/editing a listing here automatically updates the home page, listings/search/sold pages, detail pages, and sitemap.
- `src/data/agents.ts` — agent records; `primaryAgent` is the default export used site-wide. Contact info (617-249-6653, dangireal@gmail.com) is real and owner-provided; bio/story/languages are placeholder copy. **Single source of truth for contact details** — header, footer, forms, and JSON-LD all read from here. `designation`, `licenseNumber`, and `photo` are deliberately unset until confirmed (see the file's comment).
- `src/data/testimonials.ts` — **intentionally empty**. Testimonial sections hide themselves when it is; never add invented reviews.
- `src/data/communities.ts` — towns for `/communities`; general characteristics only, no market statistics.
- `src/lib/site.ts` — site name (the agent), `BROKERAGE_NAME`, taglines, fair-housing notice, and `SITE_URL` (still points at the agency domain — update when his own domain is decided; feeds `metadataBase`, sitemap, robots).
- `src/lib/format.ts` — price/date/address/status formatting helpers.

**Pages** (`src/app/`): home, `/about`, `/search` (full filters), `/listings` (My Listings), `/sold`, `/buyers`, `/sellers` (`#valuation` anchor for the CMA form), `/communities`, `/testimonials`, `/contact`, `/listings/[slug]` (SSG via `generateStaticParams`). `/agents` 308-redirects to `/about` via `next.config.ts`. Status tabs use a `?status=` query param filtered client-side in `src/components/listings-explorer.tsx` so pages stay static.

Every page prerenders statically; `/api/contact` is the only dynamic route. Keep it that way unless a feature truly needs dynamic rendering.

**Design system**: Tailwind v4 theme tokens in `src/app/globals.css` (`paper`/`surface` backgrounds, `ink` text, `brass` accent, `line` borders; `font-display` = Fraunces serif, `font-sans` = Inter). Use these tokens, not raw hex values, so the look stays consistent. Light theme only by design.

**Images**: listing photos are hot-linked Unsplash placeholders (allowed via `remotePatterns` in `next.config.ts`). When real photos arrive, move them to `/public` and remove the remote pattern. The agent portrait (`src/components/agent-portrait.tsx`) renders `agent.photo` when set and an initials monogram otherwise — never substitute a stock photo of a person for a real agent. Kailas's headshot (`/public/kailas-dangi.jpg`) frames him on the right with the brokerage sign on the left, so the component has two crops: `full` (default, tall containers, biased right) and `face` (zoomed head-and-shoulders, used by the round avatars). If the headshot is ever replaced, update `PHOTO_FOCUS` in that file and nothing else.

**Contact form** (`src/components/contact-form.tsx`) POSTs to `/api/contact`, which sends through Resend over plain HTTPS (no SDK dependency). Configure via `.env.local` — see `.env.example`. Without `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` the route answers `503 not_configured` and the form degrades to a fallback panel offering mailto, Gmail web compose, and copy-to-clipboard, so a visitor is never left at a dead end. The route also does honeypot filtering and a best-effort 5/min per-IP rate limit. Form variants: `general`, `valuation` (adds property address), `consultation`.

## Conventions

- Real people's facts (names, phone numbers, emails) come from the owner or the reference site only — never invent credentials, designations (`REALTOR®` requires NAR membership), license numbers, sale statistics, or testimonials.
- Placeholder data must stay clearly marked as such in the data files.
- Prefer rendering a slot that stays empty over asserting an unverified claim (see `designation`, `licenseNumber`, `testimonials`).
