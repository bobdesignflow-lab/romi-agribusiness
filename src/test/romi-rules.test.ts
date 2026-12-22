import { describe, expect, it } from "vitest";

import {
  ALL_PRODUCTS,
  AVAILABILITY_LABEL,
  GENERAL_PRODUCT_ENQUIRY_MESSAGE,
  generalProductWhatsappUrl,
  productEnquiryMessage,
  productWhatsappUrl,
} from "@/lib/catalogue";
import {
  CONSULTANCY_ENQUIRY_FIELDS,
  GENERAL_ENQUIRY_FIELDS,
  INSTITUTIONAL_ENQUIRY_FIELDS,
  PRODUCT_ENQUIRY_FIELDS,
  formatEnquiryMessage,
  validateEnquiry,
  type EnquiryField,
} from "@/lib/enquiry";
import { PHONES, whatsappUrl } from "@/lib/site";

describe("product availability", () => {
  it("lists every product as available", () => {
    expect(ALL_PRODUCTS.length).toBeGreaterThan(0);
    expect(ALL_PRODUCTS.filter((p) => p.availability !== "available")).toEqual([]);
  });

  it("supports the three availability labels", () => {
    expect(AVAILABILITY_LABEL).toEqual({
      available: "Available",
      limited: "Limited Availability",
      enquire: "Enquire for Availability",
    });
  });

  it("includes category, origin and valid WhatsApp enquiry links to 0729 476 345", () => {
    for (const product of ALL_PRODUCTS) {
      expect(product.category.length).toBeGreaterThan(0);
      expect(product.origin.length).toBeGreaterThan(0);
      expect(productEnquiryMessage(product.name)).toBe(
        `Hello ROMI Agribusiness, I am interested in ${product.name}. Kindly share your current availability, pricing and supply options.`,
      );
      expect(productWhatsappUrl(product.name)).toBe(
        `https://wa.me/254729476345?text=${encodeURIComponent(productEnquiryMessage(product.name))}`,
      );
    }

    expect(generalProductWhatsappUrl()).toBe(
      `https://wa.me/254729476345?text=${encodeURIComponent(GENERAL_PRODUCT_ENQUIRY_MESSAGE)}`,
    );
  });

  it("lists no cattle or dairy", () => {
    const text = ALL_PRODUCTS.map((p) => `${p.name} ${p.description}`).join(" ");
    expect(text).not.toMatch(/cattle|dairy|milk|cow|beef/i);
  });
});

describe("enquiries", () => {
  const fields: EnquiryField[] = [
    { name: "name", label: "Name", kind: "text", required: true },
    { name: "phone", label: "Phone", kind: "tel", required: true },
    { name: "email", label: "Email", kind: "email" },
  ];

  it("go to both ROMI numbers, the 0729 line first", () => {
    expect(PHONES.map((p) => p.display)).toEqual(["0729 476 345", "0713 911 222"]);
    expect(whatsappUrl(PHONES[0].intl, "Hi there")).toBe(
      "https://wa.me/254729476345?text=Hi%20there",
    );
  });

  it("rejects a missing name and a bad phone or email", () => {
    const result = validateEnquiry(fields, { name: " ", phone: "abc", email: "nope" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors).sort()).toEqual(["email", "name", "phone"]);
  });

  it("accepts a valid enquiry and leaves empty optional fields out of the message", () => {
    const result = validateEnquiry(fields, { name: "Wanjiru", phone: "0712 345 678", email: "" });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(formatEnquiryMessage("General enquiry", fields, result.data)).toBe(
        "ROMI Agribusiness — General enquiry\nName: Wanjiru\nPhone: 0712 345 678",
      );
    }
  });

  it("defines all four tailored enquiry forms with required email rules", () => {
    expect(GENERAL_ENQUIRY_FIELDS.find((f) => f.name === "email")?.required).toBeFalsy();
    expect(PRODUCT_ENQUIRY_FIELDS.find((f) => f.name === "email")?.required).toBeFalsy();
    expect(PRODUCT_ENQUIRY_FIELDS.find((f) => f.name === "deliveryDate")?.required).toBeFalsy();
    expect(CONSULTANCY_ENQUIRY_FIELDS.find((f) => f.name === "email")?.required).toBe(true);
    expect(INSTITUTIONAL_ENQUIRY_FIELDS.find((f) => f.name === "email")?.required).toBe(true);

    const consultancyResult = validateEnquiry(CONSULTANCY_ENQUIRY_FIELDS, {
      fullName: "Kamau",
      phone: "0729 476 345",
      email: "",
      farmLocation: "Nyandarua",
      farmingType: "Crop farming",
      service: "Crop production guidance",
      stage: "Planning",
      assistance: "Need seed spacing advice",
    });
    expect(consultancyResult.ok).toBe(false);
    if (!consultancyResult.ok) {
      expect(consultancyResult.errors["email"]).toBe("Email address is required");
    }

    const productResult = validateEnquiry(PRODUCT_ENQUIRY_FIELDS, {
      fullName: "Wanjiru",
      phone: "0729 476 345",
      email: "",
      products: "Fresh Eggs",
      quantity: "10",
      unit: "trays",
      deliveryLocation: "Nairobi",
      deliveryDate: "2026-12-30",
      requirements: "",
    });
    expect(productResult.ok).toBe(true);
    if (productResult.ok) {
      const msg = formatEnquiryMessage(
        "Produce & Product Enquiry",
        PRODUCT_ENQUIRY_FIELDS,
        productResult.data,
      );
      expect(msg).toContain("Product(s) interested in: Fresh Eggs");
      expect(msg).toContain("Preferred unit: trays");
      expect(msg).toContain("Preferred delivery date: 2026-12-30");
    }
  });
});
