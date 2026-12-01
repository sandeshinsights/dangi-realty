# Dangi Realty

Website for a real estate agent. Live at [kailasdangirealty.com](https://kailasdangirealty.com).

## What's on the site

- Property listings with search, and a photo gallery for each home
- Pages for buyers, sellers, sold homes, communities and client testimonials
- A contact form that emails inquiries to the agent (via Resend)
- Sitemap and robots.txt for search engines

## Stack

Next.js (App Router), React and TypeScript. Listings, communities, agents and testimonials are kept as typed data in `src/data`.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

The contact form needs `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL` in `.env.local`.
