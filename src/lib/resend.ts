import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;

if (!resendApiKey && typeof window === "undefined") {
  throw new Error("[FATAL] RESEND_API_KEY environment variable is missing.");
}

export const resend = new Resend(resendApiKey || "");
