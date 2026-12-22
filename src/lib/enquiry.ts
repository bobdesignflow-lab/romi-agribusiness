import { z } from "zod";

export type EnquiryField = {
  name: string;
  label: string;
  kind: "text" | "tel" | "email" | "date" | "textarea" | "select";
  required?: boolean;
  options?: readonly string[];
  placeholder?: string;
  wide?: boolean;
};

export type EnquiryResult =
  { ok: true; data: Record<string, string> } | { ok: false; errors: Record<string, string> };

const PHONE = /^\+?[0-9][0-9\s-]{8,15}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function schemaFor(field: EnquiryField) {
  const max = field.kind === "textarea" ? 1000 : 120;
  let s = z.string().trim().max(max, `Keep this under ${max} characters`);
  if (field.required) s = s.min(1, `${field.label} is required`);
  return s.superRefine((value, ctx) => {
    if (!value) return;
    if (field.kind === "tel" && !PHONE.test(value)) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a valid phone number (e.g. 0729 476 345)",
      });
    }
    if (field.kind === "email" && !z.email().safeParse(value).success) {
      ctx.addIssue({ code: "custom", message: "Enter a valid email address" });
    }
    if (field.kind === "date" && !ISO_DATE.test(value)) {
      ctx.addIssue({ code: "custom", message: "Choose a valid date" });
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

export const GENERAL_ENQUIRY_FIELDS: readonly EnquiryField[] = [
  {
    name: "fullName",
    label: "Full name",
    kind: "text",
    required: true,
    placeholder: "Your full name",
  },
  {
    name: "phone",
    label: "Phone number",
    kind: "tel",
    required: true,
    placeholder: "e.g. 0729 476 345",
  },
  {
    name: "email",
    label: "Email address",
    kind: "email",
    placeholder: "you@example.com",
  },
  {
    name: "subject",
    label: "Enquiry subject",
    kind: "select",
    required: true,
    options: [
      "Produce & product enquiry",
      "Bulk or institutional supply",
      "Farm consultancy",
      "Farm visit or partnership",
      "General question",
      "Other",
    ],
  },
  {
    name: "message",
    label: "Message",
    kind: "textarea",
    required: true,
    placeholder: "How can we help you?",
  },
];

export const PREFERRED_UNIT_OPTIONS = ["kg", "bags", "trays", "crates", "other"] as const;

export const PRODUCT_ENQUIRY_FIELDS: readonly EnquiryField[] = [
  {
    name: "fullName",
    label: "Full name",
    kind: "text",
    required: true,
    placeholder: "Your full name",
  },
  {
    name: "phone",
    label: "Phone number",
    kind: "tel",
    required: true,
    placeholder: "e.g. 0729 476 345",
  },
  {
    name: "email",
    label: "Email address",
    kind: "email",
    placeholder: "you@example.com",
    wide: true,
  },
  {
    name: "products",
    label: "Product(s) interested in",
    kind: "text",
    required: true,
    placeholder: "e.g. Irish potatoes, fresh eggs, vegetables",
    wide: true,
  },
  {
    name: "quantity",
    label: "Quantity required",
    kind: "text",
    required: true,
    placeholder: "e.g. 10",
  },
  {
    name: "unit",
    label: "Preferred unit",
    kind: "select",
    required: true,
    options: PREFERRED_UNIT_OPTIONS,
  },
  {
    name: "deliveryLocation",
    label: "Delivery location",
    kind: "text",
    required: true,
    placeholder: "Town or county",
  },
  {
    name: "deliveryDate",
    label: "Preferred delivery date",
    kind: "date",
  },
  {
    name: "requirements",
    label: "Additional requirements",
    kind: "textarea",
    placeholder: "Packaging, grading, delivery timing or any other details",
  },
];

export const FARMING_TYPE_OPTIONS = [
  "Crop farming",
  "Poultry",
  "Sheep",
  "Goats",
  "Pigs",
  "Other",
] as const;

export const CONSULTANCY_SERVICE_OPTIONS = [
  "Farm establishment & planning",
  "Crop production guidance",
  "Livestock farming guidance",
  "Farm management",
  "Agricultural training",
  "Not sure yet",
] as const;

export const FARMING_STAGE_OPTIONS = ["Planning", "Starting", "Already operating"] as const;

export const CONSULTANCY_ENQUIRY_FIELDS: readonly EnquiryField[] = [
  {
    name: "fullName",
    label: "Full name",
    kind: "text",
    required: true,
    placeholder: "Your full name",
  },
  {
    name: "phone",
    label: "Phone number",
    kind: "tel",
    required: true,
    placeholder: "e.g. 0729 476 345",
  },
  {
    name: "email",
    label: "Email address",
    kind: "email",
    required: true,
    placeholder: "you@example.com",
  },
  {
    name: "farmLocation",
    label: "Farm location",
    kind: "text",
    required: true,
    placeholder: "County or town",
  },
  {
    name: "farmingType",
    label: "Type of farming",
    kind: "select",
    required: true,
    options: FARMING_TYPE_OPTIONS,
  },
  {
    name: "service",
    label: "Service required",
    kind: "select",
    required: true,
    options: CONSULTANCY_SERVICE_OPTIONS,
  },
  {
    name: "stage",
    label: "Current farming stage",
    kind: "select",
    required: true,
    options: FARMING_STAGE_OPTIONS,
    wide: true,
  },
  {
    name: "assistance",
    label: "Brief description of the assistance needed",
    kind: "textarea",
    required: true,
    placeholder: "Tell us about your farm, goals or challenges",
  },
];

export const INSTITUTION_TYPE_OPTIONS = [
  "School",
  "Hotel or restaurant",
  "Business",
  "Hospital or healthcare facility",
  "Other institution",
] as const;

export const SUPPLY_FREQUENCY_OPTIONS = ["One-time", "Weekly", "Monthly", "Other"] as const;

export const INSTITUTIONAL_ENQUIRY_FIELDS: readonly EnquiryField[] = [
  {
    name: "institutionName",
    label: "Institution/business name",
    kind: "text",
    required: true,
    placeholder: "Name of your school, hotel or business",
  },
  {
    name: "contactName",
    label: "Contact person's name",
    kind: "text",
    required: true,
    placeholder: "Full name",
  },
  {
    name: "phone",
    label: "Phone number",
    kind: "tel",
    required: true,
    placeholder: "e.g. 0729 476 345",
  },
  {
    name: "email",
    label: "Email address",
    kind: "email",
    required: true,
    placeholder: "contact@institution.example",
  },
  {
    name: "institutionType",
    label: "Type of institution/business",
    kind: "select",
    required: true,
    options: INSTITUTION_TYPE_OPTIONS,
    wide: true,
  },
  {
    name: "products",
    label: "Products required",
    kind: "textarea",
    required: true,
    placeholder: "e.g. Irish potatoes, fresh vegetables, eggs, maize, dried beans",
  },
  {
    name: "quantities",
    label: "Estimated quantities",
    kind: "text",
    required: true,
    placeholder: "e.g. 10 bags potatoes, 30 trays eggs",
  },
  {
    name: "frequency",
    label: "Supply frequency",
    kind: "select",
    required: true,
    options: SUPPLY_FREQUENCY_OPTIONS,
  },
  {
    name: "deliveryLocation",
    label: "Delivery location",
    kind: "text",
    required: true,
    placeholder: "Town or county",
    wide: true,
  },
  {
    name: "requirements",
    label: "Additional requirements",
    kind: "textarea",
    placeholder: "Preferred delivery days, grading, billing or other notes",
  },
];
