/*
 * ============================================================
 * UTILITIES — src/lib/utils.ts
 * ============================================================
 * Small, pure helper functions used throughout the app.
 * All functions are typed and have JSDoc comments.
 * ============================================================
 */

/**
 * Merges class names — filters out falsy values.
 *
 * Usage:
 *   cn("base-class", isActive && "active", undefined)
 *   // → "base-class active"
 *
 * In production, replace with `clsx` or `tailwind-merge`:
 *   npm install clsx tailwind-merge
 *   import { clsx } from "clsx";
 *   import { twMerge } from "tailwind-merge";
 *   export function cn(...inputs) { return twMerge(clsx(inputs)); }
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Formats an ISO date string for display.
 * e.g. "2024-11-15" → "Nov 15, 2024"
 *
 * @param dateString - ISO format date "YYYY-MM-DD"
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year:  "numeric",
    month: "short",
    day:   "numeric",
  });
}

/**
 * Creates a URL slug from a string.
 * e.g. "Hello World" → "hello-world"
 *
 * @param text - Input string to slugify
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .trim();
}

/**
 * Truncates a string to a maximum word count.
 * Used in blog post excerpts.
 *
 * @param text     - Input string
 * @param maxWords - Maximum number of words (default 20)
 */
export function truncate(text: string, maxWords: number = 20): string {
  const words = text.split(" ");
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(" ") + "…";
}
