import { z } from "zod";

export type EnquiryField = {
  name: string;
  label: string;
  kind: "text" | "tel" | "email" | "textarea" | "select";
  required?: boolean;
  options?: readonly string[];
  placeholder?: string;
  wide?: boolean;
};

export type EnquiryResult =
  | { ok: true; data: Record<string, string> }
  | { ok: false; errors: Record<string, string> };

const PHONE = /^\+?[0-9][0-9\s-]{8,15}$/;

function schemaFor(field: EnquiryField) {
  const max = field.kind === "textarea" ? 1000 : 120;
  let s = z.string().trim().max(max, `Keep this under ${max} characters`);
  if (field.required) s = s.min(1, `${field.label} is required`);
  return s.superRefine((value, ctx) => {
    if (!value) return;
    if (field.kind === "tel" && !PHONE.test(value)) {
      ctx.addIssue({ code: "custom", message: "Enter a valid phone number" });
    }
    if (field.kind === "email" && !z.email().safeParse(value).success) {
      ctx.addIssue({ code: "custom", message: "Enter a valid email address" });
    }
    if (field.kind === "select" && field.options && !field.options.includes(value)) {
      ctx.addIssue({ code: "custom", message: "Choose one of the options" });
    }
  });
}

export function validateEnquiry(
  fields: readonly EnquiryField[],
  values: Record<string, string>,
): EnquiryResult {
  const data: Record<string, string> = {};
  const errors: Record<string, string> = {};
  for (const field of fields) {
    const parsed = schemaFor(field).safeParse(values[field.name] ?? "");
    if (parsed.success) data[field.name] = parsed.data;
    else errors[field.name] = parsed.error.issues[0]?.message ?? "Check this field";
  }
  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, data };
}

export function formatEnquiryMessage(
  title: string,
  fields: readonly EnquiryField[],
  data: Record<string, string>,
) {
  const lines = [`ROMI Agribusiness — ${title}`];
  for (const field of fields) {
    const value = data[field.name];
    if (value) lines.push(`${field.label}: ${value}`);
  }
  return lines.join("\n");
}
