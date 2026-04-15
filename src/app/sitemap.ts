/*
 * ============================================================
 * SITEMAP — src/app/sitemap.ts
 * ============================================================
 * Next.js auto-generates /sitemap.xml from this file.
 * Google uses sitemap.xml to discover and prioritise your pages.
 *
 * ACCESS: yourportfolio.com/sitemap.xml
 *
 * ADDING BLOG POSTS:
 *   When you add MDX blog posts, map them here:
 *   import { BLOG_POSTS } from "@/lib/data";
 *   const blogEntries = BLOG_POSTS.map(post => ({
 *     url: `${baseUrl}/blog/${post.slug}`,
 *     lastModified: new Date(post.date),
 *     changeFrequency: "monthly" as const,
 *     priority: 0.7,
 *   }));
 *   return [...staticRoutes, ...blogEntries];
 * ============================================================
 */

import type { MetadataRoute } from "next";
import { SITE_META, BLOG_POSTS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_META.siteUrl;

  // Static routes — core pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url:             baseUrl,
      lastModified:    new Date(),
      changeFrequency: "weekly",
      priority:        1.0, // Homepage = highest priority
    },
  ];

  // Dynamic routes — blog posts
  // Uncomment when you have real blog pages at /blog/[slug]
  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url:             `${baseUrl}/blog/${post.slug}`,
    lastModified:    new Date(post.date),
    changeFrequency: "monthly" as const,
    priority:        0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
