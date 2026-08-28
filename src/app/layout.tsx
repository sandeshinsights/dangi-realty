import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { primaryAgent } from "@/data/agents";
import {
  BROKERAGE_NAME,
  BROKERAGE_STATE,
  BROKERAGE_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
};

// Tells search engines this site is one named agent, not a company —
// the point of a personal-brand site.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: primaryAgent.name,
  jobTitle: primaryAgent.designation ?? primaryAgent.title,
  url: SITE_URL,
  telephone: primaryAgent.phone,
  email: primaryAgent.email,
  worksFor: {
    "@type": "Organization",
    name: BROKERAGE_NAME,
    url: BROKERAGE_URL,
    address: { "@type": "PostalAddress", addressRegion: BROKERAGE_STATE },
  },
  // Home cities plus the whole state — he takes clients anywhere in MA.
  areaServed: [
    ...primaryAgent.areasServed.map((name) => ({
      "@type": "City",
      name,
      addressRegion: "MA",
    })),
    { "@type": "State", name: "Massachusetts" },
  ],
  knowsLanguage: primaryAgent.languages,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
