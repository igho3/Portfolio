import type { NextConfig } from "next";

/*
 * Next.js Configuration
 * ─────────────────────────────────────────────────────────────────────────
 * Key settings explained:
 *
 * images.formats      → Serve WebP/AVIF instead of PNG/JPEG.
 *                        Both are smaller files = better LCP score.
 *
 * images.remotePatterns→ Whitelist external image domains.
 *                        Required if you use images from a CDN or CMS.
 *
 * headers()           → Security + SEO HTTP headers added to every response.
 *                        X-Robots-Tag, X-Content-Type-Options, etc.
 *
 * redirects()         → 301 redirects for old URLs — preserves link equity.
 *
 * poweredByHeader     → Removes "X-Powered-By: Next.js" header.
 *                        Minor security improvement (hides tech stack).
 * ─────────────────────────────────────────────────────────────────────────
 */
const nextConfig: NextConfig = {
  // Remove X-Powered-By header (security)
  poweredByHeader: false,

  // Strict React mode — catches common bugs in development
  reactStrictMode: true,

  // Image optimisation settings
  images: {
    // Serve modern formats for better Core Web Vitals (LCP)
    formats: ["image/avif", "image/webp"],

    /*
     * REMOTE PATTERNS
     * Add domains here if you load images from external sources.
     * Example — a Cloudinary CDN:
     *   { protocol: "https", hostname: "res.cloudinary.com" }
     */
    remotePatterns: [
      // Uncomment and edit when you have a CDN:
      // { protocol: "https", hostname: "your-cdn.com" },
    ],
  },

  /*
   * HTTP SECURITY HEADERS
   * These run on every page and API route.
   * They improve security AND are a minor Google ranking signal.
   */
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Prevent content-type sniffing attacks
          { key: "X-Content-Type-Options",   value: "nosniff" },
          // Prevent clickjacking
          { key: "X-Frame-Options",           value: "SAMEORIGIN" },
          // Force HTTPS
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          // Prevent leaking referrer info cross-origin
          { key: "Referrer-Policy",           value: "strict-origin-when-cross-origin" },
          // Basic permissions policy
          { key: "Permissions-Policy",        value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },

  /*
   * REDIRECTS
   * Add 301 redirects here to preserve SEO link equity when URLs change.
   * Example: old HTML page → new clean URL
   */
  async redirects() {
    return [
      // { source: "/old-page", destination: "/new-page", permanent: true },
    ];
  },
};

export default nextConfig;
