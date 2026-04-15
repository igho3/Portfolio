import React, { memo } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import MiniBarChart from "@/components/ui/MiniBarChart";
import type { CaseStudy, CaseStudyMetric } from "@/types";

/*
 * ============================================================
 * CaseStudies — src/components/sections/CaseStudies.tsx
 * ============================================================
 * Renders the 3 SEO case study cards.
 *
 * COMING SOON MODE (isComingSoon: true):
 *   - The metrics panel is replaced with a "Coming Soon" notice.
 *   - No fabricated numbers are ever rendered.
 *   - The PDF download link is disabled.
 *   - A gold "Coming Soon" badge shows in the meta panel.
 *
 * ACTIVE MODE (isComingSoon: false / undefined):
 *   - Full metrics panel renders with real data.
 *   - PDF link is enabled.
 *
 * Updated to use the improved component structure from document index 2,
 * with memo, sub-components, and honest placeholder handling added.
 * ============================================================
 */

interface CaseStudiesProps {
  caseStudies: CaseStudy[];
}

export default function CaseStudies({ caseStudies }: CaseStudiesProps) {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="section-padding bg-white-off/[0.012]
                 border-t border-b border-border-default"
    >
      <div className="container-custom">

        {/* HEADER */}
        <header className="max-w-[620px] mb-[clamp(3rem,5.5vw,5rem)]">
          <SectionLabel className="reveal">SEO Case Studies</SectionLabel>

          <h2
            id="case-studies-heading"
            className="reveal text-heading-xl font-serif font-light
                       tracking-tight text-white-off mb-5"
            data-delay="1"
          >
            Data-driven SEO<br />
            <em className="text-gold not-italic">results</em> that speak.
          </h2>

          <p
            className="reveal text-[0.92rem] font-light text-gray-muted leading-[1.85]"
            data-delay="2"
          >
            Each case study follows a structured methodology — problem definition,
            technical analysis, and a documented improvement roadmap. Real data will
            be published here as audits are completed.
          </p>
        </header>

        {/* CASE STUDY LIST */}
        <div role="list" className="flex flex-col gap-px">
          {caseStudies.map((cs) => (
            <MemoizedCaseStudyCard key={cs.num} caseStudy={cs} />
          ))}
        </div>

      </div>
    </section>
  );
}

/* ── CASE STUDY CARD ─────────────────────────────────────────────────────── */

interface CardProps {
  caseStudy: CaseStudy;
}

const CaseStudyCard = ({ caseStudy: cs }: CardProps) => {
  const isComingSoon = cs.isComingSoon === true;

  return (
    <article
      role="listitem"
      aria-label={`${cs.name} SEO case study`}
      className="group relative overflow-hidden
                 bg-dark-card border border-border-default
                 grid grid-cols-1 lg:grid-cols-[220px_1fr_230px]
                 transition-colors duration-300
                 hover:border-gold/20"
    >
      {/* Gold top-edge sweep on hover */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px
                   bg-gradient-to-r from-gold to-transparent
                   scale-x-0 origin-left
                   transition-transform duration-500
                   group-hover:scale-x-100"
      />

      {/* ── META PANEL ───────────────────────────────────────────────── */}
      <aside className="flex flex-col p-10 border-b lg:border-b-0 lg:border-r border-border-default">
        <p
          aria-hidden="true"
          className="font-serif text-[4rem] font-light text-gold/[0.12] leading-none mb-6"
        >
          {cs.num}
        </p>

        <p className="text-[0.62rem] tracking-[0.14em] uppercase text-gray-muted mb-1">
          {cs.auditType}
        </p>

        {/* H3 lives in meta panel for this layout */}
        <h3 className="font-serif text-[1.15rem] text-white-off mb-5 leading-[1.25]">
          {cs.name}
        </h3>

        {/* Badge — "Coming Soon" when not yet run, otherwise the audit type */}
        <span
          className={[
            "self-start mt-auto text-[0.6rem] uppercase tracking-[0.12em]",
            "border px-2 py-[2px]",
            isComingSoon
              ? "text-gray-muted border-gray-muted/30"
              : "text-gold border-gold/30",
          ].join(" ")}
        >
          {isComingSoon ? "Coming Soon" : cs.badge}
        </span>
      </aside>

      {/* ── CONTENT PANEL ────────────────────────────────────────────── */}
      <section className="p-10 border-b lg:border-b-0 lg:border-r border-border-default">

        {/* Sub-headline — describes the audit scope, not fabricated outcomes */}
        <p className="font-serif text-[1.45rem] font-light text-white-off mb-7 leading-[1.3]">
          {cs.headline}
        </p>

        {/* Scope / problem description */}
        <Block title={isComingSoon ? "Audit Scope" : "The Problem"} content={cs.problem} />

        {/* Findings — "What this covers" when planned, real findings when complete */}
        <ListBlock
          title={isComingSoon ? "What This Audit Covers" : "Key Findings"}
          items={cs.findings}
        />

        {/* Improvements — "Planned deliverables" vs real results */}
        <ListBlock
          title={isComingSoon ? "Planned Deliverables" : "SEO Improvements"}
          items={cs.improvements}
        />

        {/* ── DISCLAIMER ────────────────────────────────────────────────
         * Always rendered on every card, regardless of isComingSoon.
         * Visually separated with a top border so it reads as a footnote,
         * not as part of the main content.
         */}
        <p className="text-[0.7rem] text-gray-muted leading-[1.65] mt-6 pt-5
                       border-t border-border-soft italic">
          {cs.disclaimer}
        </p>

        {/* PDF download — disabled with explanation when coming soon */}
        {isComingSoon ? (
          <p className="inline-flex items-center gap-2 text-[0.7rem] uppercase
                         tracking-wider text-gray-muted mt-4 cursor-not-allowed">
            PDF report available once audit is complete
          </p>
        ) : (
          <a
            href={cs.pdfPath}
            download={cs.pdfFilename}
            aria-label={`Download ${cs.name} report`}
            className="inline-flex items-center gap-2 text-[0.7rem]
                       uppercase tracking-wider text-gold mt-4
                       hover:gap-3 transition-all"
          >
            Download Full Report ↓
          </a>
        )}
      </section>

      {/* ── METRICS PANEL ────────────────────────────────────────────── */}
      <aside className="flex flex-col gap-px p-8">
        {isComingSoon ? (
          /* Coming Soon state — no fabricated numbers, ever */
          <ComingSoonMetrics />
        ) : (
          /* Real data — only renders when isComingSoon is false */
          cs.metrics?.map((m) => (
            <MetricCard key={m.label} metric={m} />
          ))
        )}
      </aside>
    </article>
  );
};

/* Memoised to avoid re-renders when parent re-renders */
const MemoizedCaseStudyCard = memo(CaseStudyCard);

/* ── SUB-COMPONENTS ──────────────────────────────────────────────────────── */

/** Plain text block: label + paragraph */
function Block({ title, content }: { title: string; content: string }) {
  return (
    <div className="mb-6">
      <p className="text-[0.62rem] uppercase tracking-widest text-gold mb-1">
        {title}
      </p>
      <p className="text-[0.85rem] text-gray-muted leading-[1.8]">
        {content}
      </p>
    </div>
  );
}

/** Bulleted list block: label + list of items */
function ListBlock({ title, items }: { title: string; items: { text: string }[] }) {
  return (
    <div className="mb-6">
      <p className="text-[0.62rem] uppercase tracking-widest text-gold mb-2">
        {title}
      </p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.text}
            className="flex gap-2 text-[0.83rem] text-gray-muted leading-[1.6]"
          >
            <span className="text-gold flex-shrink-0">—</span>
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Shown in the metrics panel when isComingSoon is true.
 * Communicates clearly that no real data exists yet.
 */
function ComingSoonMetrics() {
  return (
    <div className="flex flex-col items-center justify-center flex-1
                    p-8 text-center border border-border-soft border-dashed">
      <p className="text-[0.6rem] uppercase tracking-widest text-gold mb-3">
        Audit Pending
      </p>
      <p className="text-[0.78rem] text-gray-muted leading-[1.7]">
        Real metrics will appear here once this audit has been completed and
        the results verified.
      </p>
      <p className="text-[0.68rem] text-gray-muted/60 mt-4 italic">
        No placeholder numbers are shown.
      </p>
    </div>
  );
}

/**
 * A single metric card — only rendered when isComingSoon is false
 * and real data exists.
 */
function MetricCard({ metric }: { metric: CaseStudyMetric }) {
  return (
    <div className="p-5 bg-white-off/[0.015] border border-border-soft">
      <p className="text-[0.62rem] uppercase text-gray-muted mb-1">
        {metric.label}
      </p>

      {/* value is optional — render "—" if undefined (no fabrication) */}
      <p className="font-serif text-[1.75rem] text-gold mb-1">
        {metric.value ?? "—"}
      </p>

      {metric.growth && (
        <p
          className={`text-[0.7rem] ${
            metric.isPositive ? "text-green-signal" : "text-red-signal"
          }`}
        >
          {metric.growth}
        </p>
      )}

      {metric.miniBarData && (
        <MiniBarChart data={metric.miniBarData} isPositive={metric.isPositive} />
      )}
    </div>
  );
}
