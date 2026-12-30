/** Shared by the form (instant feedback) and the server action (the real check). */

export type EnquiryKind = "contact" | "partners" | "careers";

export type FieldError =
  "required" | "email" | "long" | "cvRequired" | "cvType" | "cvSize";

export type EnquiryState = {
  status: "idle" | "sent" | "invalid" | "failed";
  errors: Partial<Record<string, FieldError>>;
};

type Field = {
  name: string;
  type?: "email" | "tel" | "textarea" | "select" | "file";
  optional?: boolean;
  max?: number;
  autoComplete?: string;
};

export const MAX_CV_BYTES = 4 * 1024 * 1024;

const name: Field = { name: "name", max: 120, autoComplete: "name" };
const email: Field = {
  name: "email",
  type: "email",
  max: 200,
  autoComplete: "email",
};
const phone: Field = {
  name: "phone",
  type: "tel",
  optional: true,
  max: 40,
  autoComplete: "tel",
};
const topic: Field = { name: "topic", type: "select", max: 80 };
const message: Field = { name: "message", type: "textarea", max: 4000 };

export const fieldsFor: Record<EnquiryKind, Field[]> = {
  contact: [
    name,
    email,
    {
      name: "company",
      optional: true,
      max: 160,
      autoComplete: "organization",
    },
    phone,
    topic,
    message,
  ],
  partners: [
    name,
    email,
    { name: "company", max: 160, autoComplete: "organization" },
    { name: "country", max: 80, autoComplete: "country-name" },
    topic,
    message,
  ],
  careers: [
    name,
    email,
    phone,
    topic,
    { name: "cv", type: "file" },
    { ...message, optional: true },
  ],
};

export const textOf = (data: FormData, field: string) => {
  const value = data.get(field);
  return typeof value === "string" ? value.trim() : "";
};

export function validate(kind: EnquiryKind, data: FormData) {
  const errors: EnquiryState["errors"] = {};
  for (const f of fieldsFor[kind]) {
    if (f.type === "file") {
      const file = data.get(f.name);
      if (!(file instanceof File) || file.size === 0)
        errors[f.name] = "cvRequired";
      else if (!/\.pdf$/i.test(file.name)) errors[f.name] = "cvType";
      else if (file.size > MAX_CV_BYTES) errors[f.name] = "cvSize";
      continue;
    }
    const value = textOf(data, f.name);
    if (!value) {
      if (!f.optional) errors[f.name] = "required";
    } else if (value.length > (f.max ?? 200)) errors[f.name] = "long";
    else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value))
      errors[f.name] = "email";
  }
  return errors;
}
