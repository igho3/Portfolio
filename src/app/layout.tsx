/*
 * ============================================================
 * ROOT LAYOUT — src/app/layout.tsx
 * ============================================================
 * This is the outermost wrapper for every page in the app.
 * It runs ONCE and wraps all pages/routes.
 *
 * Responsibilities:
 *   1. Font loading via next/font/google (zero layout shift)
 *   2. Default SEO metadata (overridden per page)
 *   3. Person + WebSite JSON-LD schema injection
 *   4. Global CSS import
 *   5. Grain overlay (decorative paper texture)
 *   6. Scroll reveal hook initialisation (via RevealInit)
 *
 * WHY next/font INSTEAD OF @import?
 *   next/font/google downloads fonts at BUILD TIME and serves them
 *   from your own domain. This eliminates:
 *   - Third-party network requests (privacy + speed)
 *   - Flash of unstyled text (FOUT) — no CLS penalty
 *   - Google Fonts domain as a potential Privacy Shield concern
 * ============================================================
 */

import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "@/styles/globals.css";
import { getPersonSchema } from "@/lib/seo";
import { SITE_META } from "@/lib/data";
import RevealInit from "@/components/ui/RevealInit";

/* ── FONT LOADING ──────────────────────────────────────────────────────── */
/*
 * Cormorant Garamond — luxury serif for display headings.
 * variable: "--font-serif" allows using it as a CSS variable.
 * subsets: ["latin"] — only load characters you need (smaller files).
 */
const cormorant = Cormorant_Garamond({
  subsets:  ["latin"],
  weight:   ["300", "400", "600"],
  style:    ["normal", "italic"],
  variable: "--font-serif",
  display:  "swap", // show fallback font while Cormorant loads — prevents invisible text
});

/*
 * DM Sans — clean humanist sans for body text.
 * Multiple weights for font-light (300), regular (400), medium (500).
 */
const dmSans = DM_Sans({
  subsets:  ["latin"],
  weight:   ["300", "400", "500"],
  variable: "--font-sans",
  display:  "swap",
});

/* ── DEFAULT METADATA ──────────────────────────────────────────────────── */
/*
 * This is the FALLBACK metadata used when a page doesn't export its own.
 * Individual pages override this via their own generateMetadata() or
 * static metadata export.
 *
 * SEO notes:
 * - Title includes name + role + location (local SEO)
 * - Description is 155 chars with primary + secondary keywords
 * - metadataBase: required for relative og:image URLs to resolve correctly
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.siteUrl),

  title: {
    default:  `${SITE_META.name} — ${SITE_META.title} | ${SITE_META.location}`,
    template: `%s | ${SITE_META.name}`, // page-level titles get " | Your Name" appended
  },

  description:
    "Junior Web Developer and SEO Specialist based in Port Harcourt, Nigeria. " +
    "I build fast, search-optimised websites that rank on Google and convert visitors into clients.",

  keywords: [
    "SEO specialist Nigeria",
    "web developer Port Harcourt",
    "frontend developer React TypeScript",
    "technical SEO audit",
    "Core Web Vitals",
  ],

  authors:   [{ name: SITE_META.name, url: SITE_META.siteUrl }],
  creator:   SITE_META.name,
  publisher: SITE_META.name,

  // Canonical + alternate URLs
  alternates: {
    canonical: SITE_META.siteUrl,
  },

  // Open Graph defaults
  openGraph: {
    type:        "website",
    url:         SITE_META.siteUrl,
    title:       `${SITE_META.name} — ${SITE_META.title}`,
    description: "I build fast, search-optimised websites that rank on Google.",
    siteName:    `${SITE_META.name} Portfolio`,
    images: [{
      url:    "/images/og-default.png",
      width:  1200,
      height: 630,
      alt:    `${SITE_META.name} — ${SITE_META.title}`,
    }],
  },

  // Twitter card defaults
  twitter: {
    card:        "summary_large_image",
    title:       `${SITE_META.name} — ${SITE_META.title}`,
    description: "I build fast websites and rank them on Google.",
    images:      ["/images/og-default.png"],
  },

  // Robots — index everything by default
  robots: {
    index:  true,
    follow: true,
  },
};

/* ── ROOT LAYOUT ───────────────────────────────────────────────────────── */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personSchema = getPersonSchema();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
      /*
       * suppressHydrationWarning: prevents Next.js warning when browser
       * extensions modify the <html> element (e.g., dark mode extensions).
       */
      suppressHydrationWarning
    >
      <head>
        {/*
         * JSON-LD Person + WebSite Schema
         * ─────────────────────────────────────────────────────
         * dangerouslySetInnerHTML is the correct pattern for JSON-LD in Next.js.
         * This tells Google who you are, what you do, and where to find you
         * across the web — it populates your Knowledge Panel.
         */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>

      <body className="bg-black-primary text-white-off font-sans font-light antialiased">

        {/*
         * GRAIN OVERLAY
         * Fixed, full-viewport paper texture. pointer-events:none means
         * it doesn't block any clicks. z-index puts it on top of everything
         * (decorative only — no interactive elements behind it).
         */}
        <div className="grain-overlay" aria-hidden="true" />

        {/*
         * RevealInit — client component that runs useReveal() hook.
         * It's a zero-output component (renders nothing visible) but
         * activates the IntersectionObserver for all .reveal elements.
         * Must be in a client component since it uses a browser API.
         */}
        <RevealInit />

        {/* All page content renders here */}
        {children}

      </body>
    </html>
  );
}
