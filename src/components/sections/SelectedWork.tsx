/*
 * ============================================================
 * SelectedWork — src/components/sections/SelectedWork.tsx
 * ============================================================
 * Displays 3 project cards in a responsive grid.
 *
 * SEO NOTES:
 *   - H2: "Engineered for performance & scale." (semantic section heading)
 *   - Each project card uses <article> with <h3> title
 *   - data-* attributes on articles carry SoftwareApplication schema data
 *     (injected by search engines — not rendered visually)
 *   - Tech stack tags are plain text — crawlable
 *
 * DESIGN NOTES:
 *   - Card hovers: border-color → gold, thumbnail scales 1.04x
 *   - "View Project →" pill fades in from below on hover
 *   - Tech tags gain a gold tint on card hover
 *   - When you add real screenshots: replace .work-thumb placeholder
 *     with <Image> from next/image. Always set width + height to
 *     prevent CLS (Cumulative Layout Shift = negative ranking signal).
 * ============================================================
 */

import Image         from "next/image";
import SectionLabel  from "@/components/ui/SectionLabel";
import Button        from "@/components/ui/Button";
import type { Project } from "@/types";

interface SelectedWorkProps {
  projects: Project[];
}

export default function SelectedWork({ projects }: SelectedWorkProps) {
  return (
    <section
      className="section-padding"
      id="work"
      aria-labelledby="work-heading"
    >
      <div className="container-custom">

        {/* ── SECTION HEADER ─────────────────────────────────────────────── */}
        <div className="max-w-[620px] mb-[clamp(3rem,5.5vw,5rem)]">
          <SectionLabel className="reveal">Selected Work</SectionLabel>

          <h2
            id="work-heading"
            className="reveal heading text-heading-xl font-serif font-light
                       tracking-tight text-white-off mb-5"
            data-delay="1"
          >
            Engineered for<br />
            <em className="text-gold not-italic">performance</em> &amp; scale.
          </h2>

          <p
            className="reveal text-[0.92rem] font-light text-gray-muted leading-[1.85]"
            data-delay="2"
          >
            Three focused web applications built with React, TypeScript, and modern
            tooling — each optimised for Core Web Vitals and SEO discoverability.
          </p>
        </div>

        {/* ── PROJECT GRID ───────────────────────────────────────────────── */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
          role="list"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              delay={index as 0 | 1 | 2}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

/* ── PROJECT CARD ────────────────────────────────────────────────────────── */

interface ProjectCardProps {
  project: Project;
  delay:   0 | 1 | 2;
}

function ProjectCard({ project, delay }: ProjectCardProps) {
  /*
   * Gradient backgrounds for the placeholder thumbnails.
   * Replace with real screenshot images when available.
   */
  const thumbGradients = [
    "linear-gradient(140deg, #0f0e0a 0%, #1a1710 100%)",
    "linear-gradient(140deg, #0a0d12 0%, #111825 100%)",
    "linear-gradient(140deg, #0e0a10 0%, #19111f 100%)",
  ];

  const thumbGradient = thumbGradients[delay] ?? thumbGradients[0];

  return (
    <article
      className="group reveal bg-dark-card border border-border-default
                 overflow-hidden cursor-pointer
                 transition-[border-color] duration-400
                 hover:border-gold/[0.22]"
      role="listitem"
      aria-label={`${project.title} project`}
      data-delay={String(delay)}
      /* SoftwareApplication schema data for Google */
      data-title={project.title}
      data-url={project.liveUrl}
    >

      {/* ── THUMBNAIL ──────────────────────────────────────────────────── */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0f0f0f]">

        {project.image ? (
          /*
           * Real screenshot — use when you have actual project images.
           * width + height prevent CLS (Core Web Vitals — Layout Shift).
           * loading="lazy" defers loading until near viewport.
           */
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.title} screenshot`}
            width={800}
            height={500}
            loading="lazy"
            className="w-full h-full object-cover
                       transition-transform duration-[650ms] ease-out-expo
                       group-hover:scale-[1.04]"
          />
        ) : (
          /*
           * PLACEHOLDER — remove when you add real images.
           * Subtle grid texture gives visual depth.
           */
          <div
            className="absolute inset-0 transition-transform duration-[650ms] ease-out-expo
                       group-hover:scale-[1.04]"
            style={{ background: thumbGradient }}
          >
            {/* Grid texture overlay */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(198,167,94,0.04) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(198,167,94,0.04) 1px, transparent 1px)
                `,
                backgroundSize: "32px 32px",
              }}
            />
            {/* Placeholder label */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-base text-gold/35 tracking-[0.08em] text-center px-4">
                {project.title}
              </span>
            </div>
          </div>
        )}

        {/* Hover overlay with "View Project →" pill */}
        <div
          className="absolute inset-0 bg-gold/[0.07] flex items-center justify-center
                     opacity-0 transition-opacity duration-400
                     group-hover:opacity-100"
          aria-hidden="true"
        >
          <span
            className="text-[0.65rem] tracking-[0.16em] uppercase text-gold
                       border border-gold/45 px-[1.1rem] py-2
                       bg-black-primary/85 backdrop-blur-sm
                       translate-y-2 opacity-0
                       transition-all duration-400 ease-out-expo
                       group-hover:translate-y-0 group-hover:opacity-100"
          >
            View Project →
          </span>
        </div>
      </div>

      {/* ── CARD BODY ──────────────────────────────────────────────────── */}
      <div
        className="p-6 border-t border-border-default
                   transition-[border-color] duration-350
                   group-hover:border-gold/[0.15]"
      >
        {/* Number label */}
        <p className="text-[0.65rem] text-gold tracking-[0.1em] mb-[0.45rem]">
          {project.num}
        </p>

        {/* H3 title */}
        <h3 className="font-serif text-[1.25rem] font-normal text-white-off
                       leading-[1.25] mb-2
                       transition-colors duration-300
                       group-hover:text-gold">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-[0.82rem] text-gray-muted leading-[1.75] mb-[1.1rem]">
          {project.description}
        </p>

        {/* Tech stack tags */}
        <div
          className="flex flex-wrap gap-[0.35rem] mb-[1.1rem]"
          aria-label="Technologies used"
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[0.6rem] tracking-[0.08em] uppercase
                         text-gray-muted border border-border-default
                         px-[0.55rem] py-[0.22rem] rounded-px
                         transition-[border-color,color] duration-300
                         group-hover:border-gold/[0.18] group-hover:text-gold/65"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links row */}
        <div className="flex gap-5 pt-4 border-t border-border-soft">
          <Button
            variant="ghost"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            ariaLabel={`Live demo of ${project.title}`}
          >
            Live Demo
          </Button>
          <Button
            variant="ghost"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            ariaLabel={`GitHub repository for ${project.title}`}
          >
            GitHub
          </Button>
        </div>
      </div>
    </article>
  );
}
