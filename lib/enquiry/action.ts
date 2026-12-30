"use server";

import { mailConfig } from "./config";
import {
  type EnquiryKind,
  type EnquiryState,
  fieldsFor,
  textOf,
  validate,
} from "./validate";

const subjects: Record<EnquiryKind, string> = {
  contact: "Website enquiry",
  partners: "Partnership enquiry",
  careers: "CV from the website",
};

/** Checks an enquiry and emails it to the group through Resend. */
export async function sendEnquiry(
  kind: EnquiryKind,
  _previous: EnquiryState,
  data: FormData,
): Promise<EnquiryState> {
  // The kind comes from the browser, so check it like any other input.
  if (!Object.hasOwn(fieldsFor, kind)) return { status: "failed", errors: {} };

  // A field people can't see. Bots fill it in: accept quietly, send nothing.
  if (textOf(data, "website")) return { status: "sent", errors: {} };

  const errors = validate(kind, data);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const mail = mailConfig(kind);
  if (!mail) return { status: "failed", errors: {} };

  const attachments: { filename: string; content: string }[] = [];
  const cv = data.get("cv");
  if (kind === "careers" && cv instanceof File) {
    const bytes = Buffer.from(await cv.arrayBuffer());
    if (bytes.subarray(0, 5).toString("latin1") !== "%PDF-")
      return { status: "invalid", errors: { cv: "cvType" } };
    attachments.push({ filename: "cv.pdf", content: bytes.toString("base64") });
  }

  const text = fieldsFor[kind]
    .filter((f) => f.type !== "file" && textOf(data, f.name))
    .map((f) => `${f.name}: ${textOf(data, f.name)}`)
    .join("\n\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${mail.key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: mail.from,
        to: [mail.to],
        reply_to: textOf(data, "email"),
        subject: `${subjects[kind]}: ${textOf(data, "name").replace(/\s+/g, " ")}`,
        text,
        attachments,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      console.error("Enquiry email failed", response.status);
      return { status: "failed", errors: {} };
    }
  } catch (error) {
    console.error("Enquiry email failed", (error as Error).name);
    return { status: "failed", errors: {} };
  }
  return { status: "sent", errors: {} };
}
