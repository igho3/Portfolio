/*
 * ============================================================
 * Reports — src/components/sections/Reports.tsx
 * ============================================================
 * Displays 3 downloadable PDF SEO report cards.
 *
 * COMING SOON MODE (isComingSoon: true on a Report):
 *   - Download button is replaced with a "Coming Soon" notice.
 *   - Stats show "—" for any undefined values.
 *   - A "Coming Soon" corner badge replaces the PDF icon text.
 *   - No fabricated page counts or metric numbers are shown.
 *
 * ACTIVE MODE (isComingSoon: false / undefined):
 *   - Download button is fully enabled.
 *   - Real stats render normally.
 *
 * To activate a report: set isComingSoon: false in data.ts and
 * place the real PDF at the path listed in `pdfPath`.
 * ============================================================
 */

import SectionLabel from "@/components/ui/SectionLabel";
import type { Report } from "@/types";

interface ReportsProps {
  reports: Report[];
}

export default function Reports({ reports }: ReportsProps) {
  return (
    <section
      className="section-padding bg-white-off/[0.012]
                 border-t border-b border-border-default"
      id="reports"
      aria-labelledby="reports-heading"
    >
      <div className="container-custom">

        {/* ── SECTION HEADER ─────────────────────────────────────────────── */}
        <div className="flex flex-wrap items-end justify-between gap-6
                        mb-[clamp(3rem,5.5vw,5rem)]">
          <div>
            <SectionLabel className="reveal">SEO Reports</SectionLabel>

            <h2
              id="reports-heading"
              className="reveal text-heading-xl font-serif font-light
                         tracking-tight text-white-off"
              data-delay="1"
            >
              In-depth SEO<br />
              <em className="text-gold not-italic">research</em> reports.
            </h2>
          </div>

          <p
            className="reveal text-[0.92rem] font-light text-gray-muted
                       leading-[1.85] max-w-[360px]"
            data-delay="2"
          >
            Three audit reports covering technical SEO, Core Web Vitals, and keyword
            research. Each report will be available for free download once the
            corresponding audit is complete.
          </p>
        </div>

        {/* ── REPORTS GRID ───────────────────────────────────────────────── */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
          role="list"
        >
          {reports.map((report, index) => (
            <ReportCard
              key={report.num}
              report={report}
              delay={index as 0 | 1 | 2}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

/* ── REPORT CARD ─────────────────────────────────────────────────────────── */

interface ReportCardProps {
  report: Report;
  delay:  0 | 1 | 2;
}

function ReportCard({ report, delay }: ReportCardProps) {
  const isComingSoon = report.isComingSoon === true;

  return (
    <article
      className={[
        "group reveal relative bg-dark-card border border-border-default",
        "p-10 overflow-hidden",
        "transition-[border-color,background] duration-400",
        isComingSoon
          ? "hover:border-gray-muted/20"
          : "hover:border-gold/28 hover:bg-gold/[0.022]",
      ].join(" ")}
      role="listitem"
      aria-label={`${report.title}${isComingSoon ? " — coming soon" : " PDF report"}`}
      data-delay={String(delay)}
    >
      {/* ── DOCUMENT FOLD EFFECT ────────────────────────────────────────── */}
      {/* Gold triangle (bottom layer) */}
      <span
        className={[
          "absolute top-0 right-0 w-0 h-0",
          "transition-[border-width] duration-300",
          "group-hover:border-t-[44px] group-hover:border-r-[44px]",
          isComingSoon
            ? "border-t-gray-muted/20 border-r-transparent border-t-[36px] border-r-[36px]"
            : "border-t-gold/25 border-r-transparent border-t-[36px] border-r-[36px]",
        ].join(" ")}
        style={{ borderStyle: "solid" }}
        aria-hidden="true"
      />
      {/* Black triangle (top layer) */}
      <span
        className="absolute top-0 right-0 w-0 h-0
                   border-t-black-primary border-l-transparent
                   border-t-[36px] border-l-[36px]
                   transition-[border-width] duration-300
                   group-hover:border-t-[44px] group-hover:border-l-[44px]"
        style={{ borderStyle: "solid" }}
        aria-hidden="true"
      />

      {/* ── PDF DOCUMENT ICON ────────────────────────────────────────────── */}
      <div
        className={[
          "relative flex items-center justify-center",
          "w-11 h-14 mb-6",
          "border rounded-[3px_8px_3px_3px]",
          "transition-[background] duration-300",
          isComingSoon
            ? "border-gray-muted/20 bg-gray-muted/[0.04]"
            : "border-gold/20 bg-gold/[0.06] group-hover:bg-gold/12",
        ].join(" ")}
        role="img"
        aria-label={isComingSoon ? "Pending PDF document" : "PDF document"}
      >
        {/* Dog-ear on icon */}
        <span
          className={[
            "absolute top-[-1px] right-[-1px] w-[10px] h-[10px] rounded-bl",
            isComingSoon ? "bg-gray-muted/12" : "bg-gold/12",
          ].join(" ")}
          aria-hidden="true"
        />
        <span
          className={[
            "text-[0.58rem] font-medium tracking-[0.06em] mt-1",
            isComingSoon ? "text-gray-muted" : "text-gold",
          ].join(" ")}
        >
          {isComingSoon ? "TBD" : "PDF"}
        </span>
      </div>

      {/* Number label */}
      <p className={`text-[0.65rem] tracking-[0.1em] mb-[0.45rem] ${
        isComingSoon ? "text-gray-muted" : "text-gold"
      }`}>
        {report.num}
      </p>

      {/* H3 title */}
      <h3
        className={[
          "font-serif text-[1.25rem] font-normal leading-[1.3] mb-[0.65rem]",
          "transition-colors duration-300",
          isComingSoon
            ? "text-white-off/70"
            : "text-white-off group-hover:text-gold",
        ].join(" ")}
      >
        {report.title}
      </h3>

      <p className="text-[0.82rem] text-gray-muted leading-[1.75] mb-7">
        {report.description}
      </p>

      {/* ── STATS STRIP ─────────────────────────────────────────────────── */}
      {/*
       * Renders "—" for any undefined stat value.
       * This prevents fabricated numbers from ever appearing.
       */}
      <div
        className="flex justify-between py-4
                   border-t border-b border-border-default mb-6"
        aria-label="Report statistics"
      >
        <StatCell
          value={report.stats?.pages !== undefined ? String(report.stats.pages) : undefined}
          label="Pages"
        />
        <StatCell
          value={report.stats?.statValue !== undefined ? String(report.stats.statValue) : undefined}
          label={report.stats?.statLabel ?? "Stat"}
        />
        <StatCell
          value={report.stats?.stat2Value !== undefined ? String(report.stats.stat2Value) : undefined}
          label={report.stats?.stat2Label ?? "Stat"}
        />
      </div>

      {/* ── DOWNLOAD BUTTON ─────────────────────────────────────────────── */}
      {isComingSoon ? (
        /*
         * Coming Soon state — button is replaced with an honest message.
         * Never shows a download link when the PDF does not exist.
         */
        <div
          className="flex items-center justify-center gap-2
                     w-full py-3 text-[0.7rem] font-medium tracking-[0.12em] uppercase
                     text-gray-muted bg-white-off/[0.025] border border-border-default
                     rounded-px cursor-not-allowed"
          aria-label={`${report.title} — not yet available`}
        >
          Coming Soon
        </div>
      ) : (
        <a
          href={report.pdfPath}
          download={report.filename}
          className="flex items-center justify-center gap-[0.45rem]
                     w-full py-3 text-[0.7rem] font-medium tracking-[0.12em] uppercase
                     text-black-primary bg-gold rounded-px
                     transition-[background,transform] duration-300
                     hover:bg-gold-light hover:-translate-y-px"
          aria-label={report.ariaLabel}
        >
          ↓ Download PDF Report
        </a>
      )}
    </article>
  );
}

/* ── STAT CELL HELPER ────────────────────────────────────────────────────── */
/*
 * Renders a single stat. When value is undefined, shows "—" honestly
 * rather than a placeholder number.
 */
function StatCell({
  value,
  label,
}: {
  value?: string;
  label: string;
}) {
  return (
    <div className="text-center">
      <span className="block font-serif text-[1.35rem] text-gold leading-none">
        {value ?? "—"}
      </span>
      <span className="text-[0.58rem] tracking-[0.1em] uppercase text-gray-muted mt-[3px] block">
        {label}
      </span>
    </div>
  );
}

