/*
 * ============================================================
 * SEO HELPERS — src/lib/seo.ts
 * ============================================================
 * Centralises all metadata generation logic.
 *
 * WHY CENTRALISE?
 * - Ensures every page has consistent title format, OG tags, canonical URLs
 * - One place to update when your SEO strategy changes
 * - Used by every page.tsx via generateMetadata()
 *
 * USAGE in page.tsx:
 *   import { buildMetadata } from "@/lib/seo";
 *   export const metadata = buildMetadata({
 *     title: "SEO Case Studies",
 *     description: "...",
 *     canonicalPath: "/case-studies",
 *   });
 * ============================================================
 */

import type { Metadata } from "next";
import type { PageMetaParams } from "@/types";
import { SITE_META } from "@/lib/data";

/**
 * Builds a complete Next.js Metadata object.
 * Handles: title, description, canonical URL, OG tags, Twitter cards.
 *
 * @param params - PageMetaParams object with page-specific values
 * @returns Next.js Metadata object for use in page.tsx
 */
export function buildMetadata(params: PageMetaParams): Metadata {
  const {
    title,
    description,
    canonicalPath = "/",
    ogImage = "/images/og-default.png",
    publishDate,
  } = params;

  // Title template: "Page Title | Site Name" (Google shows ~60 chars)
  const fullTitle = `${title} | ${SITE_META.name} — ${SITE_META.title}`;
  const canonicalUrl = `${SITE_META.siteUrl}${canonicalPath}`;

  return {
    // ── Core tags ─────────────────────────────────────────────────────────
    title:       fullTitle,
    description,

    // ── Canonical URL — prevents duplicate content penalties ──────────────
    alternates: {
      canonical: canonicalUrl,
    },

    // ── Open Graph — controls LinkedIn, Facebook, WhatsApp previews ───────
    openGraph: {
      type:        publishDate ? "article" : "website",
      url:         canonicalUrl,
      title:       fullTitle,
      description,
      siteName:    `${SITE_META.name} Portfolio`,
      images: [
        {
          url:    `${SITE_META.siteUrl}${ogImage}`,
          width:  1200,
          height: 630,
          alt:    `${SITE_META.name} — ${SITE_META.title}`,
        },
      ],
      // Article-specific fields (for blog posts)
      ...(publishDate && {
        publishedTime: publishDate,
        authors:       [SITE_META.siteUrl],
      }),
    },

    // ── Twitter Card ───────────────────────────────────────────────────────
    twitter: {
      card:        "summary_large_image",
      title:       fullTitle,
      description,
      images:      [`${SITE_META.siteUrl}${ogImage}`],
    },

    // ── Robots ──────────────────────────────────────────────────────────
    // All pages are indexable by default. Override per page if needed:
    //   robots: { index: false, follow: false }  ← for /thank-you, etc.
    robots: {
      index:                  true,
      follow:                 true,
      googleBot: {
        index:                true,
        follow:               true,
        "max-image-preview":  "large",
        "max-snippet":        -1,
      },
    },
  };
}

/* ── PERSON SCHEMA ──────────────────────────────────────────────────────── */

/**
 * Returns the Person + WebSite JSON-LD schema object.
 * Inject this into the root layout via <script type="application/ld+json">.
 *
 * WHY THIS MATTERS:
 * Google uses this to build your Knowledge Panel and confirm your identity
 * across your sameAs profiles (GitHub, LinkedIn, Instagram).
 */
export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type":       "Person",
        "@id":         `${SITE_META.siteUrl}/#person`,
        name:          SITE_META.name,
        jobTitle:      SITE_META.title,
        description:   `Junior Web Developer and SEO Specialist based in ${SITE_META.location}`,
        url:           SITE_META.siteUrl,
        image:         `${SITE_META.siteUrl}/images/avatar.webp`,
        sameAs: [
          SITE_META.github,
          SITE_META.linkedin,
          SITE_META.Instagram,
        ],
        address: {
          "@type":          "PostalAddress",
          addressLocality:  "Abuja",
          addressRegion:    "Federal Capital Territory",
          addressCountry:   "NG",
        },
        knowsAbout: [
          "SEO", "Web Development", "React", "TypeScript",
          "Technical SEO", "Core Web Vitals",
        ],
      },
      {
        "@type":   "WebSite",
        "@id":     `${SITE_META.siteUrl}/#website`,
        url:       SITE_META.siteUrl,
        name:      `${SITE_META.name} — Portfolio`,
        description: `Portfolio of ${SITE_META.name}, SEO Specialist and Web Developer`,
        author: { "@id": `${SITE_META.siteUrl}/#person` },
      },
    ],
  };
}

/**
 * Returns a SoftwareApplication schema for a project page.
 * Used on individual project case study pages.
 *
 * @param name - Project name
 * @param description - Project description
 * @param url - Live project URL
 */
export function getProjectSchema(name: string, description: string, url: string) {
  return {
    "@context":        "https://schema.org",
    "@type":           "SoftwareApplication",
    name,
    description,
    url,
    author: {
      "@type": "Person",
      name:    SITE_META.name,
    },
    applicationCategory: "WebApplication",
  };
}
