/*
 * ============================================================
 * Blog Section — src/components/sections/Blog.tsx
 * ============================================================
 * Displays SEO-optimised article previews.
 *
 * SEO NOTES:
 *   - H2: "SEO knowledge, written to rank."
 *   - Each article uses <article> with <h3> title
 *   - The featured post title is the primary keyword target for that article
 *   - <time datetime="ISO-date"> gives Google the publication date
 *   - Category labels help Google understand topical relevance
 *   - Anchor text on "Read Article →" uses descriptive labels
 *
 * LAYOUT:
 *   - Featured post: full-width 2-column card (large left)
 *   - Two secondary posts: right column, stacked
 *
 * IN PRODUCTION (with contentlayer):
 *   Replace static BLOG_POSTS data with:
 *     import { allPosts } from "contentlayer/generated";
 *     const posts = allPosts.sort(...).slice(0, 3);
 *   Each post would be full MDX with frontmatter.
 * ============================================================
 */

import SectionLabel  from "@/components/ui/SectionLabel";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types";

interface BlogProps {
  posts: BlogPost[];
}

export default function Blog({ posts }: BlogProps) {
  /* Split into featured (first) and secondary posts */
  const featured   = posts.find((p) => p.featured) ?? posts[0];
  const secondary  = posts.filter((p) => !p.featured).slice(0, 2);

  return (
    <section
      className="section-padding"
      id="blog"
      aria-labelledby="blog-heading"
    >
      <div className="container-custom">

        {/* ── SECTION HEADER ─────────────────────────────────────────────── */}
        <div className="flex flex-wrap items-end justify-between gap-4
                        mb-[clamp(3rem,5.5vw,5rem)]">
          <div className="max-w-[620px]">
            <SectionLabel className="reveal">Insights &amp; Articles</SectionLabel>

            <h2
              id="blog-heading"
              className="reveal text-heading-xl font-serif font-light
                         tracking-tight text-white-off mb-5"
              data-delay="1"
            >
              SEO knowledge,<br />
              <em className="text-gold not-italic">written</em> to rank.
            </h2>

            <p
              className="reveal text-[0.92rem] font-light text-gray-muted leading-[1.85]"
              data-delay="2"
            >
              Every article is keyword-researched, structured for featured snippets,
              and written to prove expertise to both readers and search engines.
            </p>
          </div>

          {/* All articles link */}
          <a
            href="/blog"
            className="reveal inline-flex items-center gap-2 text-[0.72rem] tracking-[0.12em]
                       uppercase text-gold transition-[gap] duration-300 hover:gap-4"
          >
            Browse All Articles →
          </a>
        </div>

        {/* ── BLOG GRID ──────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-px">

          {/* Featured post — large left card */}
          {featured && (
            <article
              className="group reveal flex flex-col bg-dark-card border border-border-default
                         overflow-hidden transition-[border-color] duration-400
                         hover:border-gold/20"
              aria-label={`${featured.isPlanned ? "Planned article" : "Featured article"}: ${featured.title}`}
            >
              {/* Placeholder thumbnail with gold grid texture */}
              <div
                className="aspect-[16/7] bg-[linear-gradient(140deg,#0e0e0a_0%,#181610_100%)]
                           relative overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(198,167,94,0.04) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(198,167,94,0.04) 1px, transparent 1px)
                    `,
                    backgroundSize: "44px 44px",
                  }}
                />
                {/* Planned badge overlaid on thumbnail */}
                {featured.isPlanned && (
                  <span className="absolute top-4 left-4 text-[0.6rem] tracking-[0.14em]
                                   uppercase text-gray-muted border border-gray-muted/30
                                   px-2 py-[2px] bg-black-primary/80">
                    Planned
                  </span>
                )}
              </div>

              {/* Post body */}
              <div className="flex flex-col flex-1 p-9">
                {/* Meta row: category + reading time */}
                <div className="flex items-center gap-[0.9rem] mb-[0.9rem]">
                  <span className="text-[0.62rem] font-medium tracking-[0.14em]
                                   uppercase text-gold">
                    {featured.category}
                  </span>
                  <span className="w-px h-px rounded-full bg-border-default" aria-hidden="true" />
                  <span className="text-[0.7rem] text-gray-muted">
                    {featured.readTime}
                  </span>
                </div>

                {/* H3 — main article title */}
                <h3
                  className={[
                    "font-serif text-[clamp(1.2rem,1.8vw,1.65rem)] font-light",
                    "leading-[1.25] mb-[0.9rem]",
                    "transition-colors duration-300",
                    featured.isPlanned
                      ? "text-white-off/70"
                      : "text-white-off group-hover:text-gold",
                  ].join(" ")}
                >
                  {featured.title}
                </h3>

                <p className="flex-1 text-[0.85rem] text-gray-muted leading-[1.82] mb-6">
                  {featured.excerpt}
                </p>

                {/* Date + Read link — link disabled when planned */}
                <div className="flex items-center justify-between mt-auto">
                  <time
                    dateTime={featured.date}
                    className="text-[0.7rem] text-gray-muted"
                  >
                    {featured.isPlanned ? "Coming soon" : formatDate(featured.date)}
                  </time>

                  {featured.isPlanned ? (
                    <span className="text-[0.7rem] tracking-[0.1em] uppercase text-gray-muted/60
                                     cursor-not-allowed">
                      Not yet published
                    </span>
                  ) : (
                    <a
                      href={`/blog/${featured.slug}`}
                      className="inline-flex items-center gap-[0.45rem] text-[0.7rem]
                                 tracking-[0.1em] uppercase text-gold
                                 transition-[gap] duration-300 hover:gap-[0.7rem]"
                      aria-label={`Read full article: ${featured.title}`}
                    >
                      Read Article →
                    </a>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* Secondary posts — right column */}
          <div className="flex flex-col gap-px">
            {secondary.map((post, index) => (
              <article
                key={post.slug}
                className="group reveal flex flex-col flex-1 bg-dark-card
                           border border-border-default p-[1.6rem]
                           transition-[border-color] duration-400
                           hover:border-gold/[0.18]"
                role="listitem"
                aria-label={`${post.isPlanned ? "Planned article" : "Article"}: ${post.title}`}
                data-delay={String((index + 1) as 1 | 2)}
              >
                {/* Meta row */}
                <div className="flex items-center gap-[0.9rem] mb-[0.9rem]">
                  <span className="text-[0.62rem] font-medium tracking-[0.14em]
                                   uppercase text-gold">
                    {post.category}
                  </span>
                  <span className="w-px h-px rounded-full bg-border-default" aria-hidden="true" />
                  <span className="text-[0.7rem] text-gray-muted">{post.readTime}</span>
                  {/* Planned badge inline */}
                  {post.isPlanned && (
                    <span className="text-[0.6rem] tracking-[0.12em] uppercase
                                     text-gray-muted border border-gray-muted/30 px-[0.4rem] py-px ml-auto">
                      Planned
                    </span>
                  )}
                </div>

                <h3
                  className={[
                    "font-serif text-[0.98rem] font-normal leading-[1.3] mb-2",
                    "transition-colors duration-300",
                    post.isPlanned
                      ? "text-white-off/70"
                      : "text-white-off group-hover:text-gold",
                  ].join(" ")}
                >
                  {post.title}
                </h3>

                <p className="flex-1 text-[0.8rem] text-gray-muted leading-[1.75] mb-[0.9rem]">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <time dateTime={post.date} className="text-[0.7rem] text-gray-muted">
                    {post.isPlanned ? "Coming soon" : formatDate(post.date)}
                  </time>

                  {post.isPlanned ? (
                    <span className="text-[0.7rem] tracking-[0.1em] uppercase
                                     text-gray-muted/60 cursor-not-allowed">
                      Not yet published
                    </span>
                  ) : (
                    <a
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-[0.45rem] text-[0.7rem]
                                 tracking-[0.1em] uppercase text-gold
                                 transition-[gap] duration-300 hover:gap-[0.7rem]"
                      aria-label={`Read full article: ${post.title}`}
                    >
                      Read Article →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
