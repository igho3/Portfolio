/*
 * ============================================================
 * TYPES — src/types/index.ts
 * ============================================================
 * Central file for all shared TypeScript interfaces and types.
 *
 * WHY CENTRALISE TYPES?
 * - Single source of truth for data shapes
 * - Easier to update — change here, TypeScript flags broken usages
 * - Autocomplete works everywhere you import from "@/types"
 *
 * USAGE:
 *   import type { Project, BlogPost, CaseStudy } from "@/types";
 * ============================================================
 */

/* ── PROJECTS ──────────────────────────────────────────────────────────── */

/**
 * A single web application project.
 * Used in: SelectedWork section, project cards.
 */
export interface Project {
  /** Display number, e.g. "01 / 03" */
  num: string;
  /** H3 heading for the project card */
  title: string;
  /** One-sentence description. Include a performance/SEO keyword naturally. */
  description: string;
  /** Tech stack tags shown as pill badges */
  tags: string[];
  /** Absolute URL to the live deployed site */
  liveUrl: string;
  /** GitHub repository URL */
  githubUrl: string;
  /**
   * Optional path to a screenshot image.
   * Place images in: /public/images/projects/[slug].webp
   * When undefined, the placeholder gradient background renders instead.
   */
  image?: string;
  /** Alt text for the screenshot. Describe the UI for screen readers + SEO. */
  imageAlt?: string;
  /** URL slug, e.g. "ecommerce-store" → /projects/ecommerce-store */
  slug: string;
}

/* ── SEO CASE STUDIES ──────────────────────────────────────────────────── */

/** A single key finding bullet point inside a case study */
export interface CaseStudyFinding {
  text: string;
}

/** A single improvement bullet point inside a case study */
export interface CaseStudyImprovement {
  text: string;
}

/** A numeric outcome metric displayed in the right metrics panel */
export interface CaseStudyMetric {
  /** Short label, e.g. "Pages Indexed" */
  label: string;
  /**
   * Large display value shown in the metric card.
   * Set to undefined when the audit has not been run yet —
   * the UI will render a "—" placeholder instead of a number.
   */
  value?: string;
  /**
   * Growth indicator text, e.g. "↑ 90 days post-fix".
   * Leave undefined when no real data exists.
   */
  growth?: string;
  /**
   * Optional mini bar chart data (0–100 per bar, 8 bars recommended).
   * Omit entirely when no real data exists.
   */
  miniBarData?: number[];
  /** Whether bar values represent improvement (true) or decline (false) */
  isPositive?: boolean;
}

/**
 * A complete SEO case study.
 * Used in: CaseStudies section.
 *
 * SET isComingSoon: true WHEN:
 *   - You have not yet run the real audit.
 *   - The card renders in "Coming Soon" mode — no fabricated numbers.
 *   - Replace with real data once you have completed the audit.
 */
export interface CaseStudy {
  /** Display number, e.g. "01" */
  num: string;
  /** Audit category label, e.g. "Technical SEO" */
  auditType: string;
  /** Card name in left meta panel, e.g. "Technical SEO Audit" */
  name: string;
  /** Badge text, e.g. "Technical SEO" */
  badge: string;
  /** Full case study H3 headline — keyword-rich for SEO */
  headline: string;
  /** One-paragraph description of the audit scope (not fabricated results) */
  problem: string;
  /** What this audit covers / methodology — NOT fabricated findings */
  findings: CaseStudyFinding[];
  /** Planned improvements / what the audit will address */
  improvements: CaseStudyImprovement[];
  /**
   * Path to the downloadable PDF.
   * Place PDFs in: /public/audits/[filename].pdf
   */
  pdfPath: string;
  /** PDF download filename suggestion for the browser */
  pdfFilename: string;
  /** Metric cards. Leave value/growth undefined until real data exists. */
  metrics: CaseStudyMetric[];
  /**
   * Honest disclaimer displayed at the bottom of every case study card.
   * Always present — never optional — so visitors always know the context.
   * Example: "This is a sample SEO audit created to demonstrate technical
   * analysis, problem identification, and optimization strategy using
   * industry tools and AI-assisted insights."
   */
  disclaimer: string;
  /**
   * When true the card shows a "Coming Soon" overlay instead of metrics.
   * Set to false (or remove) once you have real audit data to display.
   */
  isComingSoon?: boolean;
}

/* ── BLOG POSTS ────────────────────────────────────────────────────────── */

/**
 * A blog article preview.
 * Used in: Blog section cards and the featured post.
 * In production, generate these from MDX frontmatter via contentlayer.
 */
export interface BlogPost {
  /** Post URL slug: /blog/[slug] */
  slug: string;
  /** Article H3 title — should match the <title> on the post page */
  title: string;
  /** One-sentence excerpt for card and meta description */
  excerpt: string;
  /** Category label, e.g. "Technical SEO" */
  category: string;
  /** ISO date string: "2024-11-15" — used in <time datetime=""> */
  date: string;
  /** Estimated reading time label, e.g. "8 min read" */
  readTime: string;
  /**
   * Target keyword for this post (for your reference — not rendered).
   * Helps you remember what keyword each post was written to rank for.
   */
  targetKeyword?: string;
  /** Whether this is the featured large post (left column) */
  featured?: boolean;
  /**
   * When true: card shows a "Planned" badge — the article is not yet published.
   * The link is disabled. Set to false (or remove) when the post goes live.
   */
  isPlanned?: boolean;
}

/* ── REPORTS (PDFs) ────────────────────────────────────────────────────── */

/**
 * A downloadable PDF SEO report.
 * Used in: Reports section.
 *
 * IMPORTANT — HONESTY RULE:
 * Only populate `stats` with numbers from reports you have actually run.
 * Set isComingSoon: true when the PDF does not exist yet — the card
 * renders a "Coming Soon" badge and disables the download button.
 */
export interface Report {
  /** Display number label, e.g. "Report 01" */
  num: string;
  /** Document title — H3 */
  title: string;
  /** Description of what this report covers / will cover */
  description: string;
  /**
   * Path to PDF in /public folder.
   * Example: "/audits/technical-seo-audit.pdf"
   * Set to "#" when the report is not yet ready.
   */
  pdfPath: string;
  /** Browser download filename */
  filename: string;
  /** ARIA label for the download button */
  ariaLabel: string;
  /**
   * Stats strip shown on the card.
   * All values are OPTIONAL — render "—" when not yet known.
   * Replace with real data once you have completed the audit.
   */
  stats?: {
    /** Page count of the report — leave undefined until PDF exists */
    pages?: number;
    /** Second stat label */
    statLabel?: string;
    /** Second stat value — undefined renders "—" */
    statValue?: string | number;
    /** Third stat label */
    stat2Label?: string;
    /** Third stat value — undefined renders "—" */
    stat2Value?: string | number;
  };
  /**
   * When true: card shows "Coming Soon" — download button is disabled.
   * When false/undefined: card shows download button normally.
   */
  isComingSoon?: boolean;
}

/* ── CONTACT FORM ──────────────────────────────────────────────────────── */

/**
 * Shape of the contact form data submitted to /api/contact.
 * Validated server-side with Zod in src/app/api/contact/route.ts.
 */
export interface ContactFormData {
  name: string;
  email: string;
  service: string;
  message: string;
}

/** Response returned from POST /api/contact */
export interface ContactApiResponse {
  success: boolean;
  message: string;
}

/* ── NAVIGATION ────────────────────────────────────────────────────────── */

/** A single navigation link */
export interface NavLink {
  label: string;
  href: string;
  /** If true, renders as the "Hire Me" CTA button style */
  isCta?: boolean;
}

/* ── SEO / METADATA ────────────────────────────────────────────────────── */

/**
 * Parameters for the generateMetadata() helper in src/lib/seo.ts.
 * Used on every page to generate consistent, keyword-rich metadata.
 */
export interface PageMetaParams {
  title: string;
  description: string;
  /** Canonical URL path, e.g. "/blog/technical-seo-audit" */
  canonicalPath?: string;
  /** OG image URL — defaults to /images/og-default.png */
  ogImage?: string;
  /** Article publish date for blog post pages */
  publishDate?: string;
}
