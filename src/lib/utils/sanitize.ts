/**
 * Sanitizes input string to prevent Cross-Site Scripting (XSS) attacks.
 * Strips HTML tags and trims whitespace.
 */
export function sanitizeString(val: string): string {
  if (!val) return "";
  
  // Strip HTML tags using regex
  const cleanHtml = val.replace(/<\/?[^>]+(>|$)/g, "");
  
  // Basic character encoding to prevent script injection
  return cleanHtml
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;")
    .trim();
}
