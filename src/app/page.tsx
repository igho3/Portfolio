/*
 * ============================================================
 * HOMEPAGE — src/app/page.tsx
 * ============================================================
 * The root page of the portfolio.
 *
 * This is a SERVER COMPONENT (no "use client" directive).
 * Server components render on the server → faster initial page load,
 * better SEO (content is in the HTML that Google crawls).
 *
 * The page is assembled from section components.
 * Data is imported from src/lib/data.ts and passed as props.
 *
 * SEO SECTION ORDER (follows search intent hierarchy):
 *   1. Hero       → brand introduction, primary keyword in H1
 *   2. Work        → portfolio proof (projects)
 *   3. Case Studies → SEO expertise proof (E-E-A-T)
 *   4. Blog        → topical authority content
 *   5. Reports     → downloadable assets (trust + backlinks)
 *   6. Contact     → conversion goal
 * ============================================================
 */

import Navbar       from "@/components/layout/Navbar";
import Footer       from "@/components/layout/Footer";
import Hero         from "@/components/sections/Hero";
import SelectedWork from "@/components/sections/SelectedWork";
import CaseStudies  from "@/components/sections/CaseStudies";
import Blog         from "@/components/sections/Blog";
import Reports      from "@/components/sections/Reports";
import Contact      from "@/components/sections/Contact";
import Loader       from "@/components/ui/Loader";

import {
  PROJECTS,
  CASE_STUDIES,
  BLOG_POSTS,
  REPORTS,
  HERO_STATS,
  SITE_META,
  NAV_LINKS,
} from "@/lib/data";

export default function HomePage() {
  return (
    <>
      {/* Page entrance loader — fades out after 1.4s */}
      <Loader name={SITE_META.name} />

      {/* Sticky navigation */}
      <Navbar links={NAV_LINKS} initials={SITE_META.initials} />

      <main id="main">
        {/* 1. HERO — H1, value prop, stats, CTAs */}
        <Hero stats={HERO_STATS} meta={SITE_META} />

        {/* 2. SELECTED WORK — 3 project cards */}
        <SelectedWork projects={PROJECTS} />

        {/* 3. SEO CASE STUDIES — 3 case studies with metrics */}
        <CaseStudies caseStudies={CASE_STUDIES} />

        {/* 4. BLOG — featured post + 2 secondary posts */}
        <Blog posts={BLOG_POSTS} />

        {/* 5. REPORTS — 3 downloadable PDF cards */}
        <Reports reports={REPORTS} />

        {/* 6. CONTACT — form + contact info */}
        <Contact meta={SITE_META} />
      </main>

      <Footer initials={SITE_META.initials} name={SITE_META.name} title={SITE_META.title} location={SITE_META.location} />
    </>
  );
}
