/*
 * ============================================================
 * Button — Reusable Button / Anchor component
 * src/components/ui/Button.tsx
 * ============================================================
 * Two variants:
 *   "gold"  → filled gold button (primary CTA)
 *   "ghost" → text-only with arrow (secondary action)
 *
 * Can render as either a <button> or an <a> tag.
 * When href is provided → renders as <a>.
 * When onClick is provided → renders as <button>.
 *
 * USAGE:
 *   <Button variant="gold" href="#work">View Selected Work</Button>
 *   <Button variant="ghost" href="/blog">All Articles →</Button>
 *   <Button variant="gold" onClick={handleSubmit}>Send Message</Button>
 * ============================================================
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  variant?:   "gold" | "ghost";
  href?:      string;
  onClick?:   () => void;
  type?:      "button" | "submit" | "reset";
  children:   ReactNode;
  className?: string;
  disabled?:  boolean;
  download?:  string;         // for PDF download links
  ariaLabel?: string;
  target?:    string;
  rel?:       string;
}

export default function Button({
  variant   = "gold",
  href,
  onClick,
  type      = "button",
  children,
  className,
  disabled,
  download,
  ariaLabel,
  target,
  rel,
}: ButtonProps) {

  /* ── Shared base styles ──────────────────────────────────────────────── */
  const base = "inline-flex items-center gap-2 font-sans font-medium uppercase tracking-wider transition-all duration-300";

  /* ── Variant styles ──────────────────────────────────────────────────── */
  const variants = {
    gold: [
      "text-[0.72rem] tracking-[0.14em]",
      "px-[2.1rem] py-[0.85rem] rounded-sm border",
      "bg-gold text-black-primary border-gold",
      "hover:bg-gold-light hover:border-gold-light hover:-translate-y-px",
      "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0",
    ].join(" "),

    ghost: [
      "text-[0.72rem] tracking-[0.1em]",
      "text-gray-muted",
      "hover:text-gold",
    ].join(" "),
  };

  /* ── Arrow span — slides right on hover ─────────────────────────────── */
  const arrowClass = "inline-block transition-transform duration-300 ease-out-expo group-hover:translate-x-1";

  const classes = cn(base, variants[variant], "group", className);

  /* ── Render as <a> when href is provided ────────────────────────────── */
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        download={download}
        target={target}
        rel={rel}
      >
        {children}
        <span className={arrowClass} aria-hidden="true">→</span>
      </a>
    );
  }

  /* ── Render as <button> ─────────────────────────────────────────────── */
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
      <span className={arrowClass} aria-hidden="true">→</span>
    </button>
  );
}
