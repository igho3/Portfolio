"use client";
/*
 * ============================================================
 * useReveal — Scroll Reveal Hook
 * src/hooks/useReveal.ts
 * ============================================================
 * Uses IntersectionObserver to add .visible to all .reveal
 * elements when they enter the viewport.
 *
 * WHY A HOOK?
 * - Keeps the effect logic out of layout.tsx
 * - "use client" directive means it only runs in the browser
 * - IntersectionObserver is more performant than scroll listeners
 *   (runs off the main thread, no layout thrashing)
 *
 * USAGE:
 *   // In any client component or layout:
 *   import { useReveal } from "@/hooks/useReveal";
 *   export default function MyComponent() {
 *     useReveal(); // activates on mount
 *     return <div className="reveal">Content</div>;
 *   }
 *
 * HOW IT WORKS:
 *   1. On mount, find all elements with className "reveal"
 *   2. Watch each with IntersectionObserver
 *   3. When 8% of the element enters the viewport → add "visible"
 *   4. Unobserve after reveal fires (animate once only)
 *   5. Cleanup on unmount (prevent memory leaks)
 * ============================================================
 */

import { useEffect } from "react";

export function useReveal(): void {
  useEffect(() => {
    // Graceful fallback for older browsers that lack IntersectionObserver
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        el.classList.add("visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // Stop watching once revealed — fires once only, like AOS once:true
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold:   0.08,               // trigger when 8% of element is visible
        rootMargin:  "0px 0px -40px 0px",// trigger slightly before entering viewport
      }
    );

    // Observe all .reveal elements currently in the DOM
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    elements.forEach((el) => observer.observe(el));

    // Cleanup — disconnect observer when component unmounts
    return () => observer.disconnect();
  }, []); // empty deps = run once on mount
}
