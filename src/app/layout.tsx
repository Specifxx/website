import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { profile } from "@/data/profile";
import { EasterEggs } from "@/components/EasterEggs";

// A serif with some character for headings, a plain workhorse for body copy,
// and a handwriting face for the scribbled margin notes.
const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

const sans = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const hand = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const description =
  "Bill Yang: Senior Consultant, Data & AI at Novigi, and founder of Compare Empire, a suite of 14 price-comparison websites led by RiftCompare.";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://billyang.site";
const title = `${profile.name} | Senior Data & AI Consultant, Sydney`;
const ogImageAlt = "Bill Yang — Senior Consultant, Data & AI at Novigi";

// Explicit so phones always render at device width, never a zoomed-out desktop layout.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0e6" },
    { media: "(prefers-color-scheme: dark)", color: "#191713" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description,
  keywords: [
    "Bill Yang",
    "Technical Business Analyst",
    "Delivery Management",
    "Stakeholder Management",
    "Project Management",
    "Novigi",
    "Compare Empire",
    "RiftCompare",
    "Consultant",
    "Data & AI",
    "GenAI",
    "Sydney",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  alternates: { canonical: siteUrl },
  openGraph: {
    title,
    description,
    url: siteUrl,
    type: "website",
    locale: "en_AU",
    siteName: profile.name,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: ogImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

// Person structured data: "Bill Yang" is a common name, so tie this site to
// his profiles and employer.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  image: `${siteUrl}/bill-yang.png`,
  jobTitle: "Senior Consultant, Data & AI",
  worksFor: { "@type": "Organization", name: "Novigi" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "UNSW Sydney" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sydney",
    addressRegion: "NSW",
    addressCountry: "AU",
  },
  sameAs: [profile.linkedin, profile.github],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} ${hand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <EasterEggs />
        <Script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "643e7b36c2624405b0d3cbf5b7514872"}'
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
