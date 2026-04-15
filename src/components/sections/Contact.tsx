"use client";
/*
 * ============================================================
 * Contact — src/components/sections/Contact.tsx
 * ============================================================
 * Contact section with contact info on left and form on right.
 *
 * "use client" — required because the form uses:
 *   - useState for field values, loading, and status
 *   - fetch() to POST to /api/contact
 *   - DOM manipulation (disabled button during submission)
 *   - Zod for client-side validation
 *
 * SEO NOTES:
 *   - H2: "Let's build something remarkable."
 *   - Location mentioned explicitly: Port Harcourt, Nigeria (local SEO)
 *   - Email address is plain text (crawlable, not obfuscated)
 *   - aria-live="polite" on status message (screen reader accessible)
 *
 * FORM SUBMISSION:
 *   POSTs to /api/contact (src/app/api/contact/route.ts).
 *   Configure Resend in route.ts to actually send emails.
 *
 * VALIDATION:
 *   Client-side: Zod validation (matches server-side schema)
 *   Server-side: Zod validation in route.ts
 * ============================================================
 */

import { useState } from "react";
import { z, ZodError } from "zod";
import SectionLabel from "@/components/ui/SectionLabel";
import Button        from "@/components/ui/Button";
import type { ContactFormData, ContactApiResponse } from "@/types";
import { SITE_META } from "@/lib/data";

/* Zod validation schema (matches server-side schema) */
const contactSchema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  email:   z.string().email("Please provide a valid email"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000, "Message must be less than 2000 characters"),
});

interface ContactProps {
  meta: typeof SITE_META;
}

/* Contact info link type */
interface ContactLink {
  icon:    string;
  label:   string;
  href:    string;
  display: string;
}

export default function Contact({ meta }: ContactProps) {

  /* ── FORM STATE ──────────────────────────────────────────────────────── */
  const [formData, setFormData] = useState<ContactFormData>({
    name:    "",
    email:   "",
    service: "",
    message: "",
  });
  const [loading, setLoading]   = useState<boolean>(false);
  const [status,  setStatus]    = useState<{ text: string; ok: boolean } | null>(null);

  /* ── FORM HANDLERS ───────────────────────────────────────────────────── */

  /** Update a single form field in state */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /** Submit form to /api/contact */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    // Client-side validation with Zod
    try {
      contactSchema.parse(formData);
    } catch (error) {
      if (error instanceof ZodError) {
        const firstError = error.errors[0]?.message;
        setStatus({ text: firstError || "Please check your form", ok: false });
      }
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(formData),
      });

      const data: ContactApiResponse = await res.json();

      if (data.success) {
        setStatus({ text: data.message, ok: true });
        // Reset form on success
        setFormData({ name: "", email: "", service: "", message: "" });
        // Auto-clear success message after 6s
        setTimeout(() => setStatus(null), 6000);
      } else {
        setStatus({ text: data.message, ok: false });
      }
    } catch {
      setStatus({
        text: `Something went wrong. Email me directly: ${meta.email}`,
        ok:   false,
      });
    } finally {
      setLoading(false);
    }
  };

  /* ── CONTACT INFO LINKS ──────────────────────────────────────────────── */
  const contactLinks: ContactLink[] = [
    { icon: "@",  label: "Email me",                 href: `mailto:${meta.email}`,  display: meta.email },
    { icon: "in", label: "LinkedIn profile",          href: meta.linkedin,           display: "linkedin.com/in/yourusername" },
    { icon: "gh", label: "GitHub profile",            href: meta.github,             display: "github.com/yourusername" },
    { icon: "wa", label: "WhatsApp me directly",      href: meta.whatsapp,           display: "WhatsApp me directly" },
  ];

  /* ── RENDER ──────────────────────────────────────────────────────────── */
  return (
    <section
      className="section-padding"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container-custom">

        {/* ── SECTION HEADER (for mobile only — hidden in grid) ────────── */}
        <div className="mb-8 lg:hidden">
          <SectionLabel>Get In Touch</SectionLabel>
        </div>

        {/* Two-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* ── LEFT: copy + contact info ──────────────────────────────── */}
          <div>
            <SectionLabel className="reveal hidden lg:inline-flex">
              Get In Touch
            </SectionLabel>

            {/* H2 headline */}
            <h2
              id="contact-heading"
              className="reveal text-contact-h font-serif font-light
                         tracking-tight text-white-off mb-5"
              data-delay="1"
            >
              Let&apos;s build<br />
              something<br />
              <em className="text-gold not-italic">remarkable.</em>
            </h2>

            <p
              className="reveal text-[0.92rem] font-light text-gray-muted
                         leading-[1.85] max-w-[38ch] mb-10"
              data-delay="2"
            >
              Available for web development and SEO engagements.
              Based in <strong className="font-normal text-white-off">{meta.location}</strong> —
              working globally. Typical response time: under 24 hours.
            </p>

            {/* Contact info links */}
            <div
              className="reveal flex flex-col gap-[0.85rem]"
              data-delay="3"
            >
              {contactLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group flex items-center gap-4 text-gray-muted text-[0.88rem]
                             transition-colors duration-300 hover:text-gold"
                  aria-label={link.label}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {/* Icon box */}
                  <span
                    className="w-[34px] h-[34px] flex-shrink-0
                               flex items-center justify-center
                               text-[0.68rem] font-medium text-gray-muted
                               border border-border-default
                               transition-[border-color,color,background] duration-300
                               group-hover:border-gold group-hover:text-gold group-hover:bg-gold/[0.06]"
                  >
                    {link.icon}
                  </span>
                  {link.display}
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT: contact form ────────────────────────────────────── */}
          <form
            className="reveal flex flex-col gap-[1.1rem]"
            id="contact-form"
            onSubmit={handleSubmit}
            aria-label="Contact form — send a project enquiry"
            noValidate
            data-delay="1"
          >
            {/* Name + Email row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormGroup label="Full Name" htmlFor="f-name" required>
                <input
                  type="text"
                  id="f-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={formCtrlClass}
                  placeholder="John Doe"
                  required
                  autoComplete="name"
                  aria-required="true"
                />
              </FormGroup>

              <FormGroup label="Email Address" htmlFor="f-email" required>
                <input
                  type="email"
                  id="f-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={formCtrlClass}
                  placeholder="john@company.com"
                  required
                  autoComplete="email"
                  aria-required="true"
                />
              </FormGroup>
            </div>

            {/* Service select */}
            <FormGroup label="Service Needed" htmlFor="f-service">
              <select
                id="f-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={`${formCtrlClass} appearance-none`}
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='7' viewBox='0 0 10 7'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%239CA3AF' stroke-width='1.2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 1rem center",
                }}
              >
                <option value="" disabled>Choose a service...</option>
                <option value="web-dev">Web Development</option>
                <option value="seo-audit">Technical SEO Audit</option>
                <option value="seo-strategy">SEO Strategy &amp; Content</option>
                <option value="bundle">Web Dev + SEO Bundle</option>
                <option value="other">Other — let me explain</option>
              </select>
            </FormGroup>

            {/* Message textarea */}
            <FormGroup label="Your Message" htmlFor="f-msg" required>
              <textarea
                id="f-msg"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={`${formCtrlClass} resize-y min-h-[110px]`}
                placeholder="Tell me about your project, goals, and timeline..."
                required
                rows={5}
                aria-required="true"
              />
            </FormGroup>

            {/* Footer: note + submit button */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-[0.72rem] text-gray-muted max-w-[28ch] leading-[1.6]">
                I&apos;ll respond within 24 hours. All enquiries are confidential.
              </p>

              <Button
                variant="gold"
                type="submit"
                disabled={loading}
                ariaLabel="Send contact message"
              >
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </div>

            {/* Status message — aria-live announces to screen readers */}
            {status && (
              <p
                role="alert"
                aria-live="polite"
                className={`text-[0.82rem] mt-1 ${
                  status.ok ? "text-green-signal" : "text-red-signal"
                }`}
              >
                {status.text}
              </p>
            )}
          </form>
        </div>

      </div>
    </section>
  );
}

/* ── FORM GROUP HELPER ───────────────────────────────────────────────────── */

function FormGroup({
  label,
  htmlFor,
  required,
  children,
}: {
  label:    string;
  htmlFor:  string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[0.38rem]">
      <label
        htmlFor={htmlFor}
        className="text-[0.62rem] font-medium tracking-[0.16em] uppercase text-gray-muted"
      >
        {label}
        {required && (
          <span className="text-gold ml-1" aria-label="required">
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

/* ── SHARED FORM CONTROL CLASSES ─────────────────────────────────────────── */
const formCtrlClass = [
  "w-full",
  "bg-white-off/[0.025] border border-border-default rounded-sm",
  "px-4 py-[0.85rem]",
  "font-sans text-[0.87rem] font-light text-white-off",
  "placeholder:text-gray-muted/35",
  "outline-none",
  "transition-[border-color,background] duration-300",
  "focus:border-gold focus:bg-gold/[0.03]",
  // Select option bg
  "[&>option]:bg-dark-elevated",
].join(" ");
