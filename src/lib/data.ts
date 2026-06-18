/*
 * ============================================================
 * DATA — src/lib/data.ts
 * ============================================================
 * Single source of truth for all portfolio content.
 *
 * WHY A DATA FILE?
 * - Update your portfolio content here — components never need editing.
 * - Keeps components clean (presentation) separate from content (data).
 * - Easy to migrate to a CMS (Sanity, Contentful) later — same types.
 *
 * HOW TO UPDATE:
 *   1. Edit the arrays/objects below.
 *   2. TypeScript will flag any missing required fields immediately.
 *   3. Save → Next.js hot-reloads.
 *
 * IN PRODUCTION (CMS migration):
 *   Replace the static arrays with async fetch calls:
 *     export async function getProjects(): Promise<Project[]> {
 *       return fetch('https://your-cms.com/api/projects').then(r => r.json());
 *     }
 * ============================================================
 */

import type { Project, CaseStudy, BlogPost, Report, NavLink } from "@/types";

/* ── NAVIGATION ────────────────────────────────────────────────────────── */

export const NAV_LINKS: NavLink[] = [
  { label: "Work",         href: "#work" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Blog",         href: "#blog" },
  { label: "Reports",      href: "#reports" },
  { label: "Hire Me",      href: "#contact", isCta: true },
];

/* ── SITE METADATA ─────────────────────────────────────────────────────── */

export const SITE_META = {
  name:        "OTAIGHO",
  initials:    "OTAIGHO",
  title:       "SEO Specialist & Web Developer",
  location:    "Abuja, Nigeria",
  email:       "iam.otaigho@gmail.com",
  siteUrl:     "https://yourportfolio.com",
  github:      "https://github.com/igho3",
  linkedin:    "https://www.linkedin.com/in/emmanuel-owarieta-igho-1baa99371?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  Instagram:     "https://instagram.com/iam_otaigho1",
  whatsapp:    "https://wa.me/09168028167",
  available:   true, // toggle to false to hide "Available" badge
} as const;

/* ── HERO STATS ────────────────────────────────────────────────────────── */
/*
 * HONESTY NOTE:
 * Only show numbers you can back up. Replace placeholder values below
 * with your real stats as you accumulate them.
 * To hide a stat entirely, remove it from this array.
 */
export const HERO_STATS = [
  {
    label:     "Projects Shipped",
    value:     "3",
    ariaLabel: "3 projects shipped",
  },
  {
    label:     "SEO Audits",
    value:     "In Progress",
    ariaLabel: "SEO audits in progress",
  },
  {
    label:     "Stack",
    value:     "React + TS",
    ariaLabel: "React and TypeScript",
  },
  {
    label:     "Available",
    value:     "Now",
    ariaLabel: "Currently available for work",
  },
] as const;

/* ── PROJECTS ──────────────────────────────────────────────────────────── */
/*
 * Replace placeholder # links with your real GitHub + live URLs.
 * Add real screenshots to /public/images/projects/[slug].webp
 * and uncomment the image/imageAlt fields.
 */
export const PROJECTS: Project[] = [
  {
    num:         "01 / 03",
    title:       "E-Commerce Store",
    slug:        "ecommerce-store",
    description: "Full-featured storefront with product filters, cart management, and Stripe-ready checkout. LCP under 2.5s on mobile.",
    tags:        ["React", "TypeScript", "Tailwind", "Context API"],
    liveUrl:     "#",   // ← Replace with: "https://your-ecommerce.vercel.app"
    githubUrl:   "#",   // ← Replace with: "https://github.com/you/ecommerce"
    // image:    "/images/projects/ecommerce-store.webp",
    // imageAlt: "E-Commerce Store — product grid with cart sidebar open",
  },
  {
    num:         "02 / 03",
    title:       "Movie Search App",
    slug:        "movie-search",
    description: "Search and explore 1M+ films via TMDB API. React Query caching reduced redundant API calls by 60%.",
    tags:        ["React", "TypeScript", "TMDB API", "React Query"],
    liveUrl:     "#",
    githubUrl:   "#",
    // image:    "/images/projects/movie-search.webp",
    // imageAlt: "Movie Search App — search results grid with film posters",
  },
  {
    num:         "03 / 03",
    title:       "Kanban Board",
    slug:        "kanban-board",
    description: "Drag-and-drop task manager with column management, card persistence via Zustand, and smooth DnD Kit animations.",
    tags:        ["React", "TypeScript", "DnD Kit", "Zustand"],
    liveUrl:     "#",
    githubUrl:   "#",
    // image:    "/images/projects/kanban-board.webp",
    // imageAlt: "Kanban Board — three columns with draggable task cards",
  },
];

/* ── SEO CASE STUDIES ──────────────────────────────────────────────────── */
/*
 * ⚠️  IMPORTANT — READ BEFORE EDITING
 * ─────────────────────────────────────────────────────────────────────────
 * Every case study below is marked  isComingSoon: true  because the audits
 * have NOT been run yet. The UI renders these in "Coming Soon" mode:
 *   - No fabricated metrics are shown
 *   - A visible "Coming Soon" badge replaces the numbers panel
 *   - The PDF download link is disabled
 *   - A disclaimer is always visible at the bottom of every card
 *
 * HOW TO ACTIVATE A CASE STUDY:
 *   1. Run the real audit (Screaming Frog, GSC, PageSpeed Insights, etc.)
 *   2. Fill in the real `problem`, `findings`, `improvements`, and `metrics`
 *   3. Add your PDF to /public/audits/[filename].pdf
 *   4. Set  isComingSoon: false  (or delete the field)
 *   5. Update `disclaimer` to reflect the nature of the real audit
 *
 * The headlines and descriptions below describe WHAT each audit will cover —
 * they are forward-looking, not claims about work already done.
 * ─────────────────────────────────────────────────────────────────────────
 */

/*
 * SHARED DISCLAIMER
 * Used on every case study card. Edit this one string to update all three.
 * Keep the wording honest — it tells visitors exactly what they are reading.
 */
const AUDIT_DISCLAIMER =
  "This is a sample SEO audit created to demonstrate technical analysis, " +
  "problem identification, and optimization strategy using industry tools " +
  "and AI-assisted insights.";

export const CASE_STUDIES: CaseStudy[] = [
  {
    num:          "01",
    auditType:    "Audit Type",
    name:         "Technical SEO Audit",
    badge:        "Technical SEO",
    isComingSoon: true,
    disclaimer:   AUDIT_DISCLAIMER,

    headline: "A full technical SEO audit covering crawlability, indexation & on-page structure",

    problem:
      "This audit will examine how well search engines can discover, crawl, and " +
      "index every page. The focus areas include robots.txt configuration, XML " +
      "sitemap health, canonical tag strategy, internal linking structure, and " +
      "structured data implementation.",

    findings: [
      { text: "Crawl configuration — robots.txt rules and crawl budget analysis" },
      { text: "Indexation health — coverage report and GSC error review" },
      { text: "Canonical tag audit — detecting duplicate and self-referencing canonicals" },
      { text: "Structured data — JSON-LD schema validation across key page types" },
    ],

    improvements: [
      { text: "Produce a prioritised fix list ordered by ranking impact" },
      { text: "Deliver corrected robots.txt, canonical, and sitemap templates" },
      { text: "Document before/after state for each resolved issue" },
    ],

    pdfPath:     "#",
    pdfFilename: "technical-seo-audit-report.pdf",

    metrics: [
      { label: "Issues Found",  value: undefined, growth: undefined },
      { label: "Pages Audited", value: undefined, growth: undefined },
      { label: "Est. Impact",   value: undefined, growth: undefined },
    ],
  },

  {
    num:          "02",
    auditType:    "Audit Type",
    name:         "Core Web Vitals Audit",
    badge:        "Performance SEO",
    isComingSoon: true,
    disclaimer:   AUDIT_DISCLAIMER,

    headline: "Diagnosing LCP, CLS & INP failures and building a concrete fix roadmap",

    problem:
      "This audit measures real-field performance against Google's Core Web Vitals " +
      "thresholds — Largest Contentful Paint, Cumulative Layout Shift, and " +
      "Interaction to Next Paint. Poor CWV scores are a confirmed Google ranking " +
      "signal and will be addressed with targeted, implementation-ready recommendations.",

    findings: [
      { text: "LCP analysis — hero image loading strategy, preload hints, server response time" },
      { text: "CLS audit — missing image dimensions, dynamic content injection, web fonts" },
      { text: "INP measurement — JavaScript execution cost and long task identification" },
      { text: "Lighthouse audit across desktop and mobile with annotated waterfall screenshots" },
    ],

    improvements: [
      { text: "Produce a scored Lighthouse report (before state) for each page type" },
      { text: "Deliver a code-level fix specification for each failing metric" },
      { text: "Set measurable targets: LCP < 2.5s, CLS < 0.1, INP < 200ms" },
    ],

    pdfPath:     "#",
    pdfFilename: "core-web-vitals-audit-report.pdf",

    metrics: [
      { label: "LCP Target",        value: undefined, growth: undefined },
      { label: "CLS Target",        value: undefined, growth: undefined },
      { label: "Lighthouse Target", value: undefined, growth: undefined },
    ],
  },

  {
    num:          "03",
    auditType:    "Audit Type",
    name:         "Keyword Research Report",
    badge:        "On-Page SEO",
    isComingSoon: true,
    disclaimer:   AUDIT_DISCLAIMER,

    headline: "Identifying low-competition keyword opportunities aligned to real search intent",

    problem:
      "This research report will map the keyword landscape for a target niche using " +
      "free and paid tools (Google Search Console, Keyword Planner, Ahrefs Free). " +
      "The goal is to surface long-tail, intent-matched opportunities that a new " +
      "or low-authority domain can realistically rank for within 3–6 months.",

    findings: [
      { text: "Head term vs long-tail distribution — where real ranking opportunity exists" },
      { text: "Search intent classification — informational, navigational, transactional" },
      { text: "Competitor gap analysis — keywords rivals rank for that the target site does not" },
      { text: "Local intent mapping — geo-specific queries relevant to the target market" },
    ],

    improvements: [
      { text: "Deliver a prioritised keyword matrix sorted by KD and monthly volume" },
      { text: "Map each keyword to a specific page or planned content piece" },
      { text: "Produce content briefs for the top 5 highest-opportunity terms" },
    ],

    pdfPath:     "#",
    pdfFilename: "keyword-research-report.pdf",

    metrics: [
      { label: "KW Opportunities", value: undefined, growth: undefined },
      { label: "Avg. KD Score",    value: undefined, growth: undefined },
      { label: "Est. Search Vol.", value: undefined, growth: undefined },
    ],
  },
];

/* ── BLOG POSTS ────────────────────────────────────────────────────────── */
/*
 * These are PLANNED articles — replace with real published posts once written.
 * The titles and excerpts describe what you intend to write, not work already done.
 * Update `date` to the actual publication date when you publish each piece.
 *
 * In production with contentlayer:
 *   Replace this static array with:
 *     import { allPosts } from "contentlayer/generated";
 *     export const BLOG_POSTS = allPosts.sort((a, b) => ... );
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug:          "how-to-run-a-technical-seo-audit",
    title:         "How to Run a Technical SEO Audit: A Step-by-Step Guide",
    excerpt:
      "A walkthrough of the exact tools and process I use to audit a site's " +
      "crawlability, indexation, and on-page structure — from robots.txt to GSC coverage reports.",
    category:      "Technical SEO",
    date:          "2025-01-01",   // ← update to your real publish date
    readTime:      "8 min read",
    targetKeyword: "how to run a technical seo audit",
    featured:      true,
    isPlanned:     true,           // ← remove this field when the post is actually published
  },
  {
    slug:          "core-web-vitals-explained",
    title:         "Core Web Vitals Explained: LCP, CLS & INP for Developers",
    excerpt:
      "A developer-focused breakdown of Google's three Core Web Vitals metrics, " +
      "how to measure them with free tools, and the most common causes of failure.",
    category:      "Performance",
    date:          "2025-01-01",
    readTime:      "6 min read",
    targetKeyword: "core web vitals explained developers",
    isPlanned:     true,
  },
  {
    slug:          "keyword-research-free-tools",
    title:         "Keyword Research with Free Tools: A Beginner's Workflow",
    excerpt:
      "How to find low-competition keywords using Google Search Console, " +
      "Google Keyword Planner, and AnswerThePublic — no paid subscriptions needed.",
    category:      "SEO Strategy",
    date:          "2025-01-01",
    readTime:      "5 min read",
    targetKeyword: "keyword research free tools beginners",
    isPlanned:     true,
  },
];

/* ── REPORTS ───────────────────────────────────────────────────────────── */
/*
 * ⚠️  IMPORTANT — READ BEFORE EDITING
 * ─────────────────────────────────────────────────────────────────────────
 * All three reports are marked  isComingSoon: true  because the PDFs have
 * NOT been produced yet. The UI shows a "Coming Soon" badge and disables
 * the download button for any report with this flag.
 *
 * HOW TO ACTIVATE A REPORT:
 *   1. Run the real audit and export the PDF.
 *   2. Place the PDF at the path listed in `pdfPath`.
 *   3. Fill in real `stats` values from the actual audit.
 *   4. Set  isComingSoon: false  (or remove the field).
 * ─────────────────────────────────────────────────────────────────────────
 */
export const REPORTS: Report[] = [
  {
    num:          "Report 01",
    title:        "Technical SEO Site Audit",
    description:
      "A deep-dive into crawlability, indexation, structured data, and " +
      "technical on-page factors — with a prioritised fix checklist. " +
      "Coming soon once the audit is complete.",
    pdfPath:      "#",                                 // ← replace with real path
    filename:     "technical-seo-audit-report.pdf",
    ariaLabel:    "Technical SEO Site Audit report — coming soon",
    isComingSoon: true,                                // ← set false when PDF is ready
    stats: {
      pages:       undefined,   // ← fill in when PDF is created
      statLabel:   "Issues Found",
      statValue:   undefined,
      stat2Label:  "Fixes Documented",
      stat2Value:  undefined,
    },
  },
  {
    num:          "Report 02",
    title:        "Core Web Vitals & Performance Audit",
    description:
      "LCP, CLS, INP, and TTFB analysis with annotated Lighthouse " +
      "screenshots and implementation-ready fix specifications. " +
      "Coming soon once the audit is complete.",
    pdfPath:      "#",
    filename:     "core-web-vitals-audit-report.pdf",
    ariaLabel:    "Core Web Vitals & Performance Audit report — coming soon",
    isComingSoon: true,
    stats: {
      pages:       undefined,
      statLabel:   "Metrics Audited",
      statValue:   undefined,
      stat2Label:  "Final Score",
      stat2Value:  undefined,
    },
  },
  {
    num:          "Report 03",
    title:        "Keyword Opportunity Research Report",
    description:
      "Competitor gap analysis, intent mapping, and a content calendar " +
      "built around prioritised low-competition keyword opportunities. " +
      "Coming soon once the research is complete.",
    pdfPath:      "#",
    filename:     "keyword-research-report.pdf",
    ariaLabel:    "Keyword Opportunity Research Report — coming soon",
    isComingSoon: true,
    stats: {
      pages:       undefined,
      statLabel:   "Keywords Found",
      statValue:   undefined,
      stat2Label:  "Content Briefs",
      stat2Value:  undefined,
    },
  },
];
