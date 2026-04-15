/*
 * ============================================================
 * Footer — src/components/layout/Footer.tsx
 * ============================================================
 * Simple three-column footer: logo | copyright | nav links.
 * Year updates automatically via JavaScript Date.
 *
 * This is a SERVER COMPONENT — no "use client" needed because
 * Next.js renders new Date() at request time on the server.
 * ============================================================
 */

interface FooterProps {
  initials: string;
  name:     string;
  title:    string;
  location: string;
}

export default function Footer({ initials, name, title, location }: FooterProps) {
  /* Year is computed at render time on the server */
  const year = new Date().getFullYear();

  const footerLinks = [
    { label: "Work",         href: "#work" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "Reports",      href: "#reports" },
    { label: "Contact",      href: "#contact" },
  ];

  return (
    <footer
      role="contentinfo"
      className="border-t border-border-default py-10"
    >
      <div className="container-custom flex flex-wrap items-center justify-between gap-4">

        {/* Logo */}
        <a
          href="#hero"
          className="font-serif text-[1.1rem] font-semibold tracking-wide text-white-off"
          aria-label="Back to top"
        >
          {initials.slice(0, -1)}
          <span className="text-gold">{initials.slice(-1)}.</span>
        </a>

        {/* Copyright */}
        <p className="text-[0.72rem] text-gray-muted">
          &copy; {year}{" "}
          <span className="text-white-off">{name}</span>
          {" — "}{title}, {location}
        </p>

        {/* Footer navigation */}
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-6" role="list">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.68rem] tracking-[0.09em] uppercase text-gray-muted
                             transition-colors duration-300 hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </footer>
  );
}
