import * as React from "react";

interface ContactEmailProps {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactEmail({ name, email, subject, message }: ContactEmailProps) {
  return (
    <div style={{
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      backgroundColor: "#f9fafb",
      padding: "24px 16px",
      color: "#1f2937"
    }}>
      <div style={{
        maxWidth: "600px",
        margin: "0 auto",
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
        border: "1px solid #f3f4f6"
      }}>
        {/* Banner header */}
        <div style={{
          backgroundColor: "#4f46e5",
          padding: "32px 24px",
          textAlign: "center"
        }}>
          <h1 style={{
            color: "#ffffff",
            fontSize: "24px",
            fontWeight: 700,
            margin: 0,
            letterSpacing: "-0.025em"
          }}>
            Crystal Paradigm
          </h1>
          <p style={{
            color: "#c7d2fe",
            fontSize: "14px",
            margin: "8px 0 0 0",
            fontWeight: 500
          }}>
            New Contact Submission
          </p>
        </div>

        {/* Content body */}
        <div style={{ padding: "32px 24px" }}>
          <h2 style={{
            fontSize: "18px",
            fontWeight: 600,
            color: "#111827",
            marginTop: 0,
            marginBottom: "24px"
          }}>
            You received a new inquiry from the contact form:
          </h2>

          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "24px" }}>
            <tbody>
              <tr>
                <td style={{ padding: "8px 0", fontWeight: 600, color: "#4f46e5", width: "120px" }}>Name:</td>
                <td style={{ padding: "8px 0", color: "#374151" }}>{name}</td>
              </tr>
              <tr>
                <td style={{ padding: "8px 0", fontWeight: 600, color: "#4f46e5" }}>Email:</td>
                <td style={{ padding: "8px 0", color: "#374151" }}>
                  <a href={`mailto:${email}`} style={{ color: "#4f46e5", textDecoration: "none" }}>{email}</a>
                </td>
              </tr>
              <tr>
                <td style={{ padding: "8px 0", fontWeight: 600, color: "#4f46e5" }}>Subject:</td>
                <td style={{ padding: "8px 0", color: "#374151" }}>{subject}</td>
              </tr>
            </tbody>
          </table>

          <div style={{
            backgroundColor: "#f9fafb",
            borderLeft: "4px solid #4f46e5",
            padding: "16px",
            borderRadius: "0 8px 8px 0",
            marginBottom: "24px"
          }}>
            <h3 style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "#374151",
              marginTop: 0,
              marginBottom: "8px"
            }}>
              Message:
            </h3>
            <p style={{
              fontSize: "14px",
              lineHeight: 1.6,
              color: "#4b5563",
              margin: 0,
              whiteSpace: "pre-wrap"
            }}>
              {message}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          backgroundColor: "#f9fafb",
          padding: "24px",
          textAlign: "center",
          borderTop: "1px solid #f3f4f6"
        }}>
          <p style={{
            fontSize: "12px",
            color: "#9ca3af",
            margin: 0
          }}>
            This email was sent automatically from the Crystal Paradigm portal.
          </p>
        </div>
      </div>
    </div>
  );
}

export function renderContactEmailHtml({ name, email, subject, message }: ContactEmailProps): string {
  // Simple HTML escaping for values injected into HTML structure
  const escapeHtml = (str: string) => {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  const escapedName = escapeHtml(name);
  const escapedEmail = escapeHtml(email);
  const escapedSubject = escapeHtml(subject);
  const escapedMessage = escapeHtml(message).replace(/\n/g, "<br/>");

  return `
    <div style="font-family: 'Inter', system-ui, -apple-system, sans-serif; background-color: #f9fafb; padding: 24px 16px; color: #1f2937;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03); border: 1px solid #f3f4f6;">
        <div style="background-color: #4f46e5; padding: 32px 24px; text-align: center;">
          <h1 style="color: #ffffff; font-size: 24px; font-weight: 700; margin: 0; letter-spacing: -0.025em;">
            Crystal Paradigm
          </h1>
          <p style="color: #c7d2fe; font-size: 14px; margin: 8px 0 0 0; font-weight: 500;">
            New Contact Submission
          </p>
        </div>
        <div style="padding: 32px 24px;">
          <h2 style="font-size: 18px; font-weight: 600; color: #111827; margin-top: 0; margin-bottom: 24px;">
            You received a new inquiry from the contact form:
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tbody>
              <tr>
                <td style="padding: 8px 0; font-weight: 600; color: #4f46e5; width: 120px;">Name:</td>
                <td style="padding: 8px 0; color: #374151;">${escapedName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: 600; color: #4f46e5;">Email:</td>
                <td style="padding: 8px 0; color: #374151;">
                  <a href="mailto:${escapedEmail}" style="color: #4f46e5; text-decoration: none;">${escapedEmail}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: 600; color: #4f46e5;">Subject:</td>
                <td style="padding: 8px 0; color: #374151;">${escapedSubject}</td>
              </tr>
            </tbody>
          </table>
          <div style="background-color: #f9fafb; border-left: 4px solid #4f46e5; padding: 16px; border-radius: 0 8px 8px 0; margin-bottom: 24px;">
            <h3 style="font-size: 14px; font-weight: 600; color: #374151; margin-top: 0; margin-bottom: 8px;">
              Message:
            </h3>
            <p style="font-size: 14px; line-height: 1.6; color: #4b5563; margin: 0; white-space: pre-wrap;">
              ${escapedMessage}
            </p>
          </div>
        </div>
        <div style="background-color: #f9fafb; padding: 24px; text-align: center; border-top: 1px solid #f3f4f6;">
          <p style="font-size: 12px; color: #9ca3af; margin: 0;">
            This email was sent automatically from the Crystal Paradigm portal.
          </p>
        </div>
      </div>
    </div>
  `;
}

interface UserConfirmationProps {
  name: string;
}

export function renderUserConfirmationEmailHtml({ name }: UserConfirmationProps): string {
  const escapeHtml = (str: string) => {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  const escapedName = escapeHtml(name);

  return `
    <div style="font-family: 'Inter', system-ui, -apple-system, sans-serif; background-color: #f9fafb; padding: 24px 16px; color: #1f2937;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03); border: 1px solid #f3f4f6;">
        <!-- Header -->
        <div style="background-color: #4f46e5; padding: 36px 24px; text-align: center;">
          <h1 style="color: #ffffff; font-size: 24px; font-weight: 700; margin: 0; letter-spacing: -0.025em;">
            Crystal Paradigm
          </h1>
          <p style="color: #c7d2fe; font-size: 14px; margin: 8px 0 0 0; font-weight: 500;">
            Thank you for reaching out
          </p>
        </div>

        <!-- Content -->
        <div style="padding: 32px 24px; line-height: 1.6;">
          <p style="font-size: 16px; color: #111827; margin-top: 0; font-weight: 600;">
            Hello ${escapedName},
          </p>
          <p style="font-size: 15px; color: #4b5563; margin-bottom: 20px;">
            Thank you for contacting Crystal Paradigm. We have successfully received your inquiry through our web portal.
          </p>
          <p style="font-size: 15px; color: #4b5563; margin-bottom: 24px;">
            Our team is currently reviewing your collaboration details. We will contact you shortly to discuss next steps.
          </p>

          <!-- Link callouts -->
          <div style="background-color: #f9fafb; border-radius: 12px; padding: 20px; border: 1px solid #f3f4f6; margin-bottom: 28px; text-align: center;">
            <p style="font-size: 14px; color: #4b5563; margin-top: 0; margin-bottom: 16px;">
              In the meantime, feel free to explore our research works and ongoing materials discovery projects:
            </p>
            <a href="https://www.crystalparadigm.in" style="display: inline-block; background-color: #4f46e5; color: #ffffff; padding: 12px 24px; border-radius: 8px; font-weight: 600; text-decoration: none; font-size: 14px; box-shadow: 0 2px 4px rgba(79, 70, 229, 0.15); transition: background-color 0.2s;">
              Visit Website
            </a>
          </div>

          <p style="font-size: 15px; color: #4b5563; margin-bottom: 0;">
            Warm regards,<br />
            <strong>The Crystal Paradigm Team</strong>
          </p>
        </div>

        <!-- Footer -->
        <div style="background-color: #f9fafb; padding: 24px; text-align: center; border-top: 1px solid #f3f4f6;">
          <p style="font-size: 12px; color: #9ca3af; margin: 0; margin-bottom: 4px;">
            This email was sent automatically from the Crystal Paradigm portal.
          </p>
          <p style="font-size: 11px; color: #d1d5db; margin: 0;">
            Please do not reply directly to this automated confirmation email.
          </p>
        </div>
      </div>
    </div>
  `;
}
