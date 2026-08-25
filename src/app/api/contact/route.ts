import { NextResponse } from "next/server";
import { z } from "zod";
import "@/lib/env"; // Trigger env validation on load
import { db } from "@/lib/firebase";
import { resend } from "@/lib/resend";
import { renderContactEmailHtml, renderUserConfirmationEmailHtml } from "@/emails/ContactEmail";
import { sanitizeString } from "@/lib/utils/sanitize";

export const dynamic = "force-dynamic";

// Schema for contact form validation
const contactSchema = z.object({
  name: z
    .string()
    .transform((val) => val.trim())
    .pipe(
      z
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name must not exceed 100 characters")
        .refine(
          (val) => /[a-zA-Z\u00C0-\u024F]/.test(val),
          "Name must contain letters and cannot consist of only numbers or symbols"
        )
    ),
  email: z.string().email("Invalid email address"),
  collaboration_type: z.string().min(1, "Inquiry type is required").max(150, "Type is too long"),
  organization: z
    .string()
    .transform((val) => val.trim())
    .pipe(
      z
        .string()
        .min(1, "Organization is required")
        .max(100, "Organization is too long")
        .refine(
          (val) => /^[a-zA-Z0-9\s.\-&',]+$/.test(val),
          "Organization name cannot contain special characters"
        )
    ),
  message: z.string().min(1, "Message is required").max(5000, "Message is too long"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // 1. Validate payload structure using Zod
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, email, collaboration_type, organization, message } = result.data;

    // 2. Output sanitization & XSS Mitigation
    const sanitizedName = sanitizeString(name);
    const sanitizedEmail = sanitizeString(email);
    const sanitizedCollab = sanitizeString(collaboration_type);
    const sanitizedOrg = sanitizeString(organization);
    const sanitizedMessage = sanitizeString(message);

    // 3. Store submission inside Firestore
    const contactDoc = await db.collection("contacts").add({
      name: sanitizedName,
      email: sanitizedEmail,
      collaboration_type: sanitizedCollab,
      organization: sanitizedOrg,
      message: sanitizedMessage,
      status: "pending",
      createdAt: new Date().toISOString(),
    });

    const adminEmailConfig = process.env.ADMIN_RECEIVER_EMAIL || "info@crystalparadigm.com";
    const adminEmails = adminEmailConfig.split(",").map(email => email.trim());
    const senderEmail = process.env.RESEND_SENDER_EMAIL || "onboarding@resend.dev";

    // 4. Send email notifications via Resend (Optional side-effect)
    try {
      const hasRealKey = process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "re_yourResendApiKey";
      if (hasRealKey) {
        // Send alert to admin(s)
        await resend.emails.send({
          from: `Crystal Paradigm Contact <${senderEmail}>`,
          to: adminEmails,
          replyTo: sanitizedEmail,
          subject: `New Inquiry: ${sanitizedCollab} from ${sanitizedOrg}`,
          html: renderContactEmailHtml({
            name: sanitizedName,
            email: sanitizedEmail,
            subject: `Collaboration: ${sanitizedCollab} (${sanitizedOrg})`,
            message: sanitizedMessage,
          }),
        });

        // Send friendly confirmation receipt to the user/submitter
        await resend.emails.send({
          from: `Crystal Paradigm <${senderEmail}>`,
          to: [sanitizedEmail],
          subject: "Thank you for contacting Crystal Paradigm",
          html: renderUserConfirmationEmailHtml({
            name: sanitizedName,
          }),
        });
      } else {
        console.warn("[CONTACT_API] Skipping email dispatch: RESEND_API_KEY is set to placeholder.");
      }
    } catch (emailError) {
      console.error("[CONTACT_API_EMAIL_ERROR] Failed to dispatch email notification:", emailError);
    }

    return NextResponse.json({
      success: true,
      data: {
        id: contactDoc.id,
        status: "pending",
      },
    });
  } catch (error: any) {
    console.error("[CONTACT_API_ERROR]", error);
    
    return NextResponse.json(
      { error: "Internal Server Error. Please try again later." },
      { status: 500 }
    );
  }
}
