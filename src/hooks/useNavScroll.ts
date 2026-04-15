"use client";
/*
 * ============================================================
 * useNavScroll — Navbar scroll compression hook
 * src/hooks/useNavScroll.ts
 * ============================================================
 * Returns a boolean `scrolled` that is true when the window
 * has scrolled more than 50px from the top.
 *
 * The Navbar component uses this to switch from its expanded
 * state (large padding) to a compressed state (small padding).
 *
 * PERFORMANCE:
 * - Uses requestAnimationFrame to throttle the scroll handler.
 *   This prevents layout recalculation on every scroll frame.
 * - passive: true on the event listener tells the browser this
 *   handler never calls preventDefault() — allows scroll
 *   optimisations at the browser level.
 * ============================================================
 */

import { useState, useEffect } from "react";

export function useNavScroll(threshold: number = 50): boolean {
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > threshold);
          ticking = false;
        });
        ticking = true;
      }
    };

    // passive: true = performance optimisation for scroll listeners
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Cleanup — remove listener when Navbar unmounts
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return scrolled;
}
