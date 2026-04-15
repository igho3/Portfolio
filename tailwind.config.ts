import type { Config } from "tailwindcss";

/*
 * Tailwind CSS Configuration
 * ─────────────────────────────────────────────────────────────────────────
 * This file maps your brand design tokens to Tailwind utility classes.
 *
 * HOW IT WORKS:
 *   Every key in `theme.extend` becomes a Tailwind class.
 *   e.g.  colors.gold   → bg-gold, text-gold, border-gold
 *         spacing.18    → p-18, m-18, gap-18, w-18
 *
 * ADDING A NEW COLOR:
 *   1. Add it under theme.extend.colors
 *   2. Use it as bg-[name], text-[name], border-[name]
 *
 * CONTENT PATHS:
 *   Tailwind scans these files for class names to include in the build.
 *   Add any new template directories here to avoid missing styles.
 * ─────────────────────────────────────────────────────────────────────────
 */
const config: Config = {
  // Files Tailwind scans for class names (tree-shaking unused CSS)
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      /* ── COLORS ──────────────────────────────────────────────────────────
       * Usage: bg-black-primary, text-gold, border-gray-muted
       */
      colors: {
        // Brand palette
        "black-primary":  "#0B0B0B",   // page background
        "white-off":      "#F5F5F5",   // primary text on dark bg
        gold:             "#C6A75E",   // accent — buttons, borders, hovers
        "gold-light":     "#D9BC82",   // lighter gold for hover states
        "gray-muted":     "#9CA3AF",   // secondary text
        "dark-card":      "#111111",   // card backgrounds
        "dark-elevated":  "#161616",   // slightly elevated surfaces
        "border-default": "#222222",   // default borders
        "border-soft":    "#1C1C1C",   // subtle/inner borders

        // Semantic status colors (used in growth indicators)
        "green-signal":   "#4ade80",   // positive metric
        "red-signal":     "#f87171",   // negative metric / error
      },

      /* ── TYPOGRAPHY ──────────────────────────────────────────────────────
       * Cormorant Garamond → luxury serif for display headings
       * DM Sans            → clean humanist sans for body text
       *
       * Usage: font-serif (headings), font-sans (body)
       */
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans:  ['"DM Sans"', "-apple-system", "system-ui", "sans-serif"],
      },

      /* ── FONT SIZES ──────────────────────────────────────────────────────
       * Fluid type scale using clamp() for responsive typography.
       * Usage: text-display, text-heading-xl, text-heading-lg
       */
      fontSize: {
        display:     ["clamp(3.2rem, 6.5vw, 5.8rem)", { lineHeight: "1.03" }],
        "heading-xl":["clamp(2.4rem, 4.5vw, 3.75rem)", { lineHeight: "1.06" }],
        "heading-lg":["clamp(1.8rem, 3vw, 2.8rem)",   { lineHeight: "1.2"  }],
        "label":     ["0.68rem",  { lineHeight: "1",    letterSpacing: "0.28em" }],
        "body-sm":   ["0.85rem",  { lineHeight: "1.8"  }],
        "body-xs":   ["0.72rem",  { lineHeight: "1.7"  }],
      },

      /* ── LETTER SPACING ──────────────────────────────────────────────────
       * Matches the design spec tracking values.
       */
      letterSpacing: {
        tighter: "-0.025em",
        tight:   "-0.02em",
        normal:  "0em",
        wide:    "0.06em",
        wider:   "0.10em",
        widest:  "0.28em",
      },

      /* ── SPACING ─────────────────────────────────────────────────────────
       * Extends the default 0-96 scale with custom section padding values.
       * Usage: py-section (section vertical padding)
       */
      spacing: {
        "section": "clamp(5rem, 9vw, 9rem)",   // consistent section vertical padding
        "18":  "4.5rem",
        "22":  "5.5rem",
        "26":  "6.5rem",
        "30":  "7.5rem",
        "34":  "8.5rem",
        "18px":"18px",
      },

      /* ── MAX WIDTH ───────────────────────────────────────────────────────
       * Container max-width matches design spec (1180px)
       */
      maxWidth: {
        container: "1180px",
      },

      /* ── ANIMATION ───────────────────────────────────────────────────────
       * Custom keyframes for page-specific animations.
       * Usage: animate-blink, animate-scroll-pulse
       */
      keyframes: {
        // Status dot — pulsing green availability indicator
        blink: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%":      { opacity: "0.4", transform: "scale(1.6)" },
        },
        // Scroll hint line — grows and fades
        "scroll-pulse": {
          "0%":   { transform: "scaleY(0)", transformOrigin: "top", opacity: "0" },
          "40%":  { opacity: "1" },
          "100%": { transform: "scaleY(1)", transformOrigin: "top", opacity: "0" },
        },
        // Reveal animation — matches CSS .reveal class
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // Loader progress bar
        "loader-fill": {
          "from": { width: "0%" },
          "to":   { width: "100%" },
        },
        // Marquee ticker
        marquee: {
          "from": { transform: "translateX(0)" },
          "to":   { transform: "translateX(-50%)" },
        },
      },
      animation: {
        blink:        "blink 2.4s ease-in-out infinite",
        "scroll-pulse":"scroll-pulse 2.2s ease-in-out infinite",
        "fade-up":    "fade-up 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "loader-fill":"loader-fill 1.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        marquee:      "marquee 30s linear infinite",
      },

      /* ── BACKDROP BLUR ───────────────────────────────────────────────────
       * Used on the navbar glass effect.
       */
      backdropBlur: {
        nav: "16px",
      },

      /* ── CUSTOM EASING ───────────────────────────────────────────────────
       * Matches the --ease-out CSS variable in the original design.
       */
      transitionTimingFunction: {
        "ease-out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "ease-circ":     "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
