"use client";
/*
 * ============================================================
 * RevealInit — Scroll Reveal Initialiser
 * src/components/ui/RevealInit.tsx
 * ============================================================
 * A zero-render client component whose only purpose is to
 * call useReveal() in the browser.
 *
 * WHY IS THIS NEEDED?
 * Next.js 14 App Router renders layouts as Server Components
 * by default. Hooks (useEffect, IntersectionObserver) can only
 * run in Client Components. This thin wrapper bridges the gap:
 *
 *   layout.tsx (Server) → <RevealInit /> (Client) → useReveal()
 *
 * This component renders nothing visible — it just activates
 * the IntersectionObserver that watches all .reveal elements.
 * ============================================================
 */

import { useReveal } from "@/hooks/useReveal";

export default function RevealInit(): null {
  // Activate scroll reveal — side-effect only, no output
  useReveal();
  return null;
}
