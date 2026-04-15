import type { MetadataRoute } from "next";
import { SITE_META } from "@/lib/data";

/*
 * ROBOTS.TXT — src/app/robots.ts
 * ─────────────────────────────────────────────────────────────
 * Next.js generates /robots.txt from this file at build time.
 * ACCESS: yourportfolio.com/robots.txt
 *
 * Current config: allow all crawlers, point to sitemap.
 * To block a specific path (e.g., admin routes):
 *   disallow: ["/admin", "/api/"],
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",       // applies to all crawlers (Googlebot, Bingbot, etc.)
        allow:     "/",       // allow crawling everything
        disallow:  ["/api/"], // block API routes from crawlers (no value for SEO)
      },
    ],
    sitemap: `${SITE_META.siteUrl}/sitemap.xml`,
  };
}
