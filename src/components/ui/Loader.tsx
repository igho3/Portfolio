"use client";
/*
 * ============================================================
 * Loader — Page Entrance Loader
 * src/components/ui/Loader.tsx
 * ============================================================
 * Renders a branded fullscreen loader that fades out after
 * 1.4s (matching the CSS progress bar animation duration).
 *
 * "use client" — needed because we use useState/useEffect
 * to control the fade-out transition.
 *
 * PROPS:
 *   name — your display name shown in the loader
 *
 * HOW TO REMOVE:
 *   Delete <Loader /> from src/app/page.tsx if you don't want it.
 * ============================================================
 */

import { useEffect, useState } from "react";

interface LoaderProps {
  /** Your display name, e.g. "Your Name" */
  name: string;
}

export default function Loader({ name }: LoaderProps) {
  /*
   * visible: controls the opacity fade-out transition.
   * mounted: controls removal from DOM after transition completes.
   */
  const [visible, setVisible]   = useState<boolean>(true);
  const [mounted, setMounted]   = useState<boolean>(true);

  useEffect(() => {
    // After 1.4s (progress bar animation) → start fade out
    const fadeTimer = setTimeout(() => setVisible(false), 1400);

    // After fade completes (0.6s) → remove from DOM entirely
    const removeTimer = setTimeout(() => setMounted(false), 2100);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  // Once removed from state, render nothing
  if (!mounted) return null;

  // Split name for "First <gold>Last</gold>" styling
  const nameParts = name.split(" ");
  const firstName = nameParts[0];
  const lastName  = nameParts.slice(1).join(" ");

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={[
        "fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-7",
        "bg-black-primary",
        "transition-opacity duration-[600ms] ease-out",
        visible ? "opacity-100" : "opacity-0 pointer-events-none",
      ].join(" ")}
    >
      {/* Brand name */}
      <p className="font-serif text-[1.8rem] font-light tracking-[0.12em] text-white-off">
        {firstName}{" "}
        <span className="text-gold">{lastName}</span>
      </p>

      {/* Progress track */}
      <div className="w-44 h-px bg-border-default overflow-hidden">
        {/* Animated gold fill — duration matches JS timeout above */}
        <div className="h-full bg-gold animate-loader-fill" />
      </div>
    </div>
  );
}
