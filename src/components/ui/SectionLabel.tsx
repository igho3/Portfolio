/*
 * ============================================================
 * SectionLabel — Gold label component
 * src/components/ui/SectionLabel.tsx
 * ============================================================
 * Renders the small gold label with a leading horizontal line
 * that appears above every section heading.
 *
 * Example output:
 *   ─── SELECTED WORK
 *
 * USAGE:
 *   <SectionLabel>Selected Work</SectionLabel>
 *   <SectionLabel className="mb-4">SEO Case Studies</SectionLabel>
 * ============================================================
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children:   ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        /* Uses the .section-label CSS class defined in globals.css
         * which handles the ::before pseudo-element (horizontal line).
         * Additional Tailwind utilities extend it. */
        "section-label",
        className
      )}
    >
      {children}
    </span>
  );
}
