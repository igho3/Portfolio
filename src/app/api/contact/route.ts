/*
 * ============================================================
 * CONTACT API ROUTE — src/app/api/contact/route.ts
 * ============================================================
 * POST /api/contact — receives form submissions and sends email.
 *
 * DEPENDENCIES TO INSTALL:
 *   npm install resend zod
 *
 * SETUP:
 *   1. Create a free account at resend.com
 *   2. Add your domain in Resend dashboard
 *   3. Copy your API key to .env.local:
 *        RESEND_API_KEY=re_xxxxxxxxxxxx
 *        CONTACT_EMAIL=hello@yourportfolio.com
 *
 * HOW IT WORKS:
 *   1. Client POSTs JSON from the contact form
 *   2. Zod validates all fields (type-safe validation)
 *   3. Resend sends an email to CONTACT_EMAIL
 *   4. Returns JSON success/error response
 *
 * RATE LIMITING (production recommendation):
 *   npm install @upstash/ratelimit @upstash/redis
 *   Add rate limiting to prevent spam submissions.
 * ============================================================
 */

import { NextResponse } from "next/server";
import { z, ZodError } from "zod";
import type { ContactFormData, ContactApiResponse } from "@/types";

/*
 * Zod validation schema.
 * Zod parses AND validates — if any field fails, it throws
 * a ZodError with detailed messages.
 */
const contactSchema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  email:   z.string().email("Please provide a valid email"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000, "Message must be less than 2000 characters"),
});

export async function POST(request: Request): Promise<NextResponse<ContactApiResponse>> {
  try {
    // 1. Parse request body
    const body = (await request.json()) as unknown;

    // 2. Validate with Zod
    const validatedData = contactSchema.parse(body);
    const { name, email, service, message } = validatedData;

    /*
     * 3. SEND EMAIL WITH RESEND
     * ─────────────────────────────────────────────────────
     * UNCOMMENT and configure after: npm install resend
     *
     * import { Resend } from "resend";
     * const resend = new Resend(process.env.RESEND_API_KEY);
     *
     * await resend.emails.send({
     *   from:    "Portfolio Contact <noreply@yourportfolio.com>",
     *   to:      process.env.CONTACT_EMAIL ?? "hello@yourportfolio.com",
     *   subject: `New enquiry from ${body.name}: ${body.service}`,
     *   html: `
     *     <h2>New Portfolio Contact</h2>
     *     <p><strong>Name:</strong> ${body.name}</p>
     *     <p><strong>Email:</strong> ${body.email}</p>
     *     <p><strong>Service:</strong> ${body.service}</p>
     *     <p><strong>Message:</strong></p>
     *     <p>${body.message}</p>
     *   `,
     *   replyTo: body.email,
     * });
     */

    // 4. Placeholder response
    console.log("Contact form submission:", validatedData);

    return NextResponse.json(
      { success: true, message: "Message sent! I'll reply within 24 hours." },
      { status: 200 }
    );

  } catch (error) {
    // Handle Zod validation errors
    if (error instanceof ZodError) {
      const fieldErrors = error.flatten().fieldErrors;
      const firstError = Object.values(fieldErrors)[0]?.[0];
      
      return NextResponse.json(
        { success: false, message: firstError || "Validation error" },
        { status: 400 }
      );
    }

    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please email me directly at hello@yourportfolio.com",
      },
      { status: 500 }
    );
  }
}
