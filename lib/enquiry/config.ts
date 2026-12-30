import type { EnquiryKind } from "./validate";

/** Server only: email settings for a form, or null while they are not set. */
export function mailConfig(kind: EnquiryKind) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.FORMS_FROM_EMAIL;
  const to =
    (kind === "partners" && process.env.PARTNERS_TO_EMAIL) ||
    (kind === "careers" && process.env.CAREERS_TO_EMAIL) ||
    process.env.CONTACT_TO_EMAIL;
  return key && from && to ? { key, from, to } : null;
}
