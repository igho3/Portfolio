# Portfolio — SEO Specialist & Web Developer

A premium, SEO-optimised portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy and configure environment variables
cp .env.local.example .env.local
# Edit .env.local with your values

# 3. Start development server
npm run dev
# → http://localhost:3000
```

---

## Dependencies

| Package | Purpose | Required? |
|---|---|---|
| `next@14` | Framework — App Router, SSR, Image optimisation | ✅ Core |
| `react@18` + `react-dom` | UI library | ✅ Core |
| `typescript` | Type safety | ✅ Core |
| `tailwindcss` | Utility CSS | ✅ Core |
| `postcss` + `autoprefixer` | Tailwind processing | ✅ Core |
| `resend` | Email delivery for contact form | ⚡ Add when ready |
| `zod` | Server-side form validation | ⚡ Add when ready |

### Install core (already in package.json):
```bash
npm install
```

### Install contact form email (when ready):
```bash
npm install resend zod
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          ← Root layout: fonts, metadata, JSON-LD schema
│   ├── page.tsx            ← Homepage: assembles all sections
│   ├── sitemap.ts          ← Auto-generates /sitemap.xml
│   ├── robots.ts           ← Auto-generates /robots.txt
│   └── api/
│       └── contact/
│           └── route.ts    ← POST /api/contact — email handler
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      ← Fixed nav with scroll compression + mobile menu
│   │   └── Footer.tsx      ← Footer with auto year
│   ├── sections/
│   │   ├── Hero.tsx        ← H1, value prop, stats, CTAs
│   │   ├── SelectedWork.tsx← 3 project cards
│   │   ├── CaseStudies.tsx ← 3 SEO case studies with metrics
│   │   ├── Blog.tsx        ← Featured post + 2 secondary posts
│   │   ├── Reports.tsx     ← 3 downloadable PDF cards
│   │   └── Contact.tsx     ← Contact form + info
│   └── ui/
│       ├── Button.tsx      ← Gold / ghost button variants
│       ├── Loader.tsx      ← Page entrance loader
│       ├── MiniBarChart.tsx← Pure CSS bar chart for metrics
│       ├── RevealInit.tsx  ← Activates scroll reveal (client)
│       └── SectionLabel.tsx← Gold label above headings
│
├── hooks/
│   ├── useReveal.ts        ← IntersectionObserver scroll animations
│   └── useNavScroll.ts     ← Navbar scroll compression
│
├── lib/
│   ├── data.ts             ← ALL portfolio content (edit this to update)
│   ├── seo.ts              ← Metadata builder + JSON-LD schemas
│   └── utils.ts            ← cn(), formatDate(), slugify()
│
├── styles/
│   └── globals.css         ← Tailwind imports + custom CSS
│
└── types/
    └── index.ts            ← All TypeScript interfaces
```

---

## Personalisation Checklist

Edit `src/lib/data.ts` to update all content:

- [ ] `SITE_META` — your name, email, social links, location
- [ ] `PROJECTS` — real GitHub + live URLs for your 3 projects
- [ ] `CASE_STUDIES` — real audit data and metrics
- [ ] `BLOG_POSTS` — your article titles and slugs
- [ ] `REPORTS` — update PDF stats

Replace placeholder images:
- [ ] `/public/images/projects/ecommerce-store.webp`
- [ ] `/public/images/projects/movie-search.webp`
- [ ] `/public/images/projects/kanban-board.webp`
- [ ] `/public/images/og-default.png` (1200×630px)
- [ ] `/public/images/avatar.webp`

Add your PDFs:
- [ ] `/public/audits/technical-seo-audit.pdf`
- [ ] `/public/audits/core-web-vitals-audit.pdf`
- [ ] `/public/audits/keyword-research-report.pdf`

---

## Deployment (Vercel — recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# RESEND_API_KEY, CONTACT_EMAIL, NEXT_PUBLIC_SITE_URL
```

After deploying:
1. Submit `yourportfolio.com/sitemap.xml` to Google Search Console
2. Verify ownership via GSC HTML tag (add to layout.tsx metadata)
3. Test with Google Rich Results Test (check Person schema)
