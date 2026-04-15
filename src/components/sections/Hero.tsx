/*
 * ============================================================
 * Hero Section — src/components/sections/Hero.tsx
 * ============================================================
 * The first section visitors (and Googlebot) see.
 *
 * SEO NOTES:
 *   - Contains the ONE H1 on the entire page.
 *   - H1 text: "I rank websites & build digital experiences."
 *   - Value prop mentions: location, primary + secondary keywords.
 *   - No images here (avoids LCP from below-the-fold images).
 *   - Stats use role="list" for structured screen reader output.
 *
 * DESIGN NOTES:
 *   - Radial gold glow — ambient atmosphere, not distracting.
 *   - Large decorative numeral "01" — editorial feel, aria-hidden.
 *   - Availability badge with pulsing green dot.
 *   - Scroll indicator animates down off the bottom edge.
 *
 * SERVER COMPONENT — no interactivity needed here.
 * ============================================================
 */

import Button      from "@/components/ui/Button";
import { SITE_META } from "@/lib/data";

/* Types for props */
interface HeroStat {
  label:     string;
  value:     string;
  ariaLabel: string;
}

interface HeroProps {
  stats: readonly HeroStat[];
  meta:  typeof SITE_META;
}

export default function Hero({ stats, meta }: HeroProps) {
  return (
    <section
      className="relative min-h-screen flex items-center pt-[90px] overflow-hidden"
      id="hero"
      aria-label="Introduction"
    >
      {/* ── AMBIENT RADIAL GLOW ────────────────────────────────────────── */}
      {/* Subtle gold light in top-right — sets mood without being garish */}
      <div
        className="absolute top-[-20%] right-[-5%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px]
                   bg-[radial-gradient(circle,rgba(198,167,94,0.035)_0%,transparent_65%)]
                   pointer-events-none"
        aria-hidden="true"
      />

      {/* ── DECORATIVE LARGE NUMERAL ───────────────────────────────────── */}
      {/* "01" in ghosted gold — editorial typographic touch */}
      <span
        className="absolute bottom-[6%] right-[4%] font-serif text-[clamp(7rem,16vw,15rem)]
                   font-bold leading-none pointer-events-none select-none
                   text-transparent hidden md:block"
        style={{ WebkitTextStroke: "1px rgba(198,167,94,0.035)" }}
        aria-hidden="true"
      >
        01
      </span>

      <div className="container-custom w-full">
        {/* Two-column grid: headline left, stats right */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">

          {/* ── LEFT COLUMN ─────────────────────────────────────────────── */}
          <div>

            {/* Availability badge */}
            <div className="reveal inline-flex items-center gap-[0.55rem] mb-8
                            text-[0.7rem] tracking-[0.18em] uppercase text-gray-muted">
              {meta.available && (
                <span
                  className="w-[6px] h-[6px] rounded-full bg-green-signal animate-blink"
                  aria-hidden="true"
                />
              )}
              {meta.available ? "Available for new projects" : "Currently unavailable"}
            </div>

            {/*
             * H1 — THE MOST IMPORTANT SEO ELEMENT.
             * Contains primary keyword: "rank websites" + "web developer"
             * Action-first: verb ("rank") before noun
             * Fluid font size via custom utility class (clamp-based)
             */}
            <h1
              className="reveal text-display font-serif font-light tracking-tighter
                         text-white-off mb-8"
              data-delay="1"
            >
              I rank websites<br />
              &amp; build{" "}
              <em className="text-gold not-italic font-light">digital</em>
              <br />
              experiences.
            </h1>

            {/*
             * Value proposition — secondary keywords:
             * "search-optimised websites", "climb rankings", location for local SEO
             */}
            <p
              className="reveal text-hero-vp font-light text-gray-muted
                         max-w-[44ch] mb-10"
              data-delay="2"
            >
              Junior Web Developer &amp; SEO Specialist based in{" "}
              <strong className="font-normal text-white-off">{meta.location}</strong>.
              {" "}I engineer fast, search-optimised websites that climb rankings
              and convert visitors into paying customers.
            </p>

            {/* CTA row */}
            <div
              className="reveal flex flex-wrap items-center gap-8"
              data-delay="3"
            >
              {/* Primary CTA — scrolls to work section */}
              <Button variant="gold" href="#work">
                View Selected Work
              </Button>

              {/* Secondary — links to case studies (SEO authority proof) */}
              <Button variant="ghost" href="#case-studies">
                SEO Case Studies
              </Button>
            </div>
          </div>

          {/* ── RIGHT COLUMN: STATS ─────────────────────────────────────── */}
          {/*
           * Credential statistics — social proof at a glance.
           * Each row has a left accent bar that slides up on hover.
           * role="list" → screen readers announce these as a list.
           */}
          <div
            className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-px"
            data-delay="2"
            role="list"
            aria-label="Key statistics"
          >
            {stats.map((stat) => {
              /*
               * Detect whether the value is a real number/metric or a
               * status string like "In Progress" / "Now".
               * Real metrics → large gold serif.
               * Status strings → small muted sans (no fake-number styling).
               */
              const isStatusValue = /[a-zA-Z\s]/.test(stat.value) &&
                                    !/^\d+[%+]?$/.test(stat.value);

              return (
                <div
                  key={stat.label}
                  role="listitem"
                  className="group relative flex items-center justify-between
                             px-7 py-6 bg-dark-card border border-border-default
                             overflow-hidden transition-[border-color] duration-350
                             hover:border-gold/20"
                >
                  {/* Left accent bar — scaleY animates on hover */}
                  <span
                    className="absolute left-0 top-0 bottom-0 w-px bg-gold
                               scale-y-0 origin-bottom
                               transition-transform duration-[450ms] ease-out-expo
                               group-hover:scale-y-100"
                    aria-hidden="true"
                  />

                  <span className="text-[0.7rem] tracking-[0.1em] uppercase text-gray-muted">
                    {stat.label}
                  </span>

                  {isStatusValue ? (
                    /* Status value — small, muted, clearly not a metric */
                    <span
                      className="text-[0.72rem] font-sans font-medium tracking-[0.08em]
                                 text-gray-muted uppercase"
                      aria-label={stat.ariaLabel}
                    >
                      {stat.value}
                    </span>
                  ) : (
                    /* Numeric/metric value — large gold serif */
                    <span
                      className="font-serif text-[2rem] font-light text-gold leading-none"
                      aria-label={stat.ariaLabel}
                    >
                      {stat.value}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* ── SCROLL INDICATOR ────────────────────────────────────────────── */}
      {/* Animated vertical line with "Scroll" label */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2
                   flex flex-col items-center gap-[0.45rem]
                   text-[0.62rem] tracking-[0.22em] uppercase text-gray-muted"
        aria-hidden="true"
      >
        <div
          className="w-px h-11 bg-gradient-to-b from-gold to-transparent
                     animate-scroll-pulse"
        />
        <span>Scroll</span>
      </div>

    </section>
  );
}
