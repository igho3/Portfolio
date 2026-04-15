"use client";
/*
 * ============================================================
 * Navbar — Fixed navigation
 * src/components/layout/Navbar.tsx
 * ============================================================
 * "use client" — needed for:
 *   - useNavScroll() hook (reads window.scrollY)
 *   - useState for mobile menu open/close
 *   - Event listeners (hamburger button, Escape key)
 *
 * FEATURES:
 *   - Transparent on top of hero, glass blur when scrolled
 *   - Compresses padding on scroll (nav--small)
 *   - Gold underline animation on hover
 *   - Mobile fullscreen overlay menu
 *   - "Hire Me" renders as gold CTA button
 *   - ARIA: aria-expanded on hamburger, role="dialog" on mobile menu
 *
 * PROPS:
 *   links    — array of NavLink objects from data.ts
 *   initials — e.g. "YN" for the wordmark logo
 * ============================================================
 */

import { useState, useEffect, useCallback } from "react";
import { useNavScroll } from "@/hooks/useNavScroll";
import type { NavLink } from "@/types";
import { cn } from "@/lib/utils";

interface NavbarProps {
  links:    NavLink[];
  initials: string;
}

export default function Navbar({ links, initials }: NavbarProps) {
  const scrolled                  = useNavScroll(50);
  const [menuOpen, setMenuOpen]   = useState<boolean>(false);

  /* ── Toggle mobile menu ──────────────────────────────────────────────── */
  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  /* ── Lock body scroll when mobile menu is open ───────────────────────── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* ── Close on Escape key ─────────────────────────────────────────────── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) closeMenu();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [menuOpen, closeMenu]);

  return (
    <>
      {/* ── DESKTOP / MAIN NAV ────────────────────────────────────────── */}
      <nav
        role="navigation"
        aria-label="Primary navigation"
        className={cn(
          /* Base styles */
          "fixed top-0 left-0 right-0 z-[1000]",
          "border-b border-gold/[0.06]",
          "bg-black-primary/[0.82] backdrop-blur-nav",
          "transition-[padding] duration-400 ease-out-expo",
          /* Compressed state when scrolled */
          scrolled ? "py-4" : "py-[1.6rem]"
        )}
      >
        <div className="container-custom flex items-center justify-between">

          {/* Logo / Wordmark — links back to top */}
          <a
            href="#hero"
            className="font-serif text-[1.3rem] font-semibold tracking-wide text-white-off
                       transition-colors duration-300 hover:text-gold"
            aria-label="Go to homepage"
          >
            {initials.slice(0, -1)}
            <span className="text-gold">{initials.slice(-1)}</span>
            {/* The period after initials */}
            <span className="text-gold">.</span>
          </a>

          {/* Desktop navigation links */}
          <ul className="hidden md:flex items-center gap-9" role="list">
            {links.map((link) => (
              <li key={link.href}>
                {link.isCta ? (
                  /* Hire Me — rendered as CTA bordered button */
                  <a
                    href={link.href}
                    className="text-[0.7rem] font-medium tracking-wider uppercase
                               text-gold border border-gold/35 px-[1.15rem] py-[0.45rem]
                               rounded-sm transition-all duration-300
                               hover:bg-gold hover:text-black-primary"
                  >
                    {link.label}
                  </a>
                ) : (
                  /* Regular nav link with gold underline animation */
                  <a
                    href={link.href}
                    className="relative text-[0.72rem] font-light tracking-wider uppercase
                               text-gray-muted transition-colors duration-300
                               hover:text-gold
                               after:absolute after:bottom-[-3px] after:left-0
                               after:h-px after:w-0 after:bg-gold
                               after:transition-[width] after:duration-400 after:ease-out-expo
                               hover:after:w-full"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile hamburger button */}
          <button
            className="flex md:hidden flex-col gap-[5px] bg-transparent border-none p-1"
            id="hamburger"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={toggleMenu}
          >
            {/* Three bars — animate to X when open */}
            <span
              className={cn(
                "block w-[22px] h-px bg-white-off transition-transform duration-300",
                menuOpen && "translate-y-[6px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block w-[22px] h-px bg-white-off transition-opacity duration-300",
                menuOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block w-[22px] h-px bg-white-off transition-transform duration-300",
                menuOpen && "-translate-y-[6px] -rotate-45"
              )}
            />
          </button>

        </div>
      </nav>

      {/* ── MOBILE FULLSCREEN MENU ────────────────────────────────────── */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className={cn(
          "fixed inset-0 z-[999] bg-black-primary",
          "flex flex-col items-center justify-center gap-10",
          "transition-opacity duration-300",
          menuOpen ? "flex opacity-100" : "hidden opacity-0"
        )}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMenu}
            className={cn(
              "font-serif text-[2.75rem] font-light tracking-[0.03em]",
              "transition-colors duration-300",
              link.isCta ? "text-gold" : "text-white-off hover:text-gold"
            )}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
