/**
 * Shared form schema + validation — used by both the browser and the API route,
 * so the server never trusts the client.
 */

export type FieldType = "text" | "tel" | "email" | "select" | "textarea";

export type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  autoComplete?: string;
  maxLength?: number;
  /** grid span on desktop */
  wide?: boolean;
};

export type FormKind = "contact" | "quote" | "dealer";

const productCategoryOptions = ["House Wiring", "Copper Cables", "Aluminium Cables", "Not sure / Other"];

export const formSchemas: Record<FormKind, { title: string; fields: FieldDef[] }> = {
  contact: {
    title: "Contact Enquiry",
    fields: [
      { name: "fullName", label: "Full Name", type: "text", required: true, autoComplete: "name", maxLength: 80 },
      { name: "phone", label: "Phone Number", type: "tel", required: true, autoComplete: "tel", placeholder: "e.g. +92 300 1234567" },
      { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 120, placeholder: "Optional" },
      {
        name: "enquiryType",
        label: "Enquiry Type",
        type: "select",
        required: true,
        options: ["Product information", "Price & availability", "Bulk / wholesale order", "Dealership", "Other"],
      },
      { name: "message", label: "Message", type: "textarea", required: true, maxLength: 2000, wide: true, placeholder: "How can we help?" },
    ],
  },
  quote: {
    title: "Quote Request",
    fields: [
      { name: "customerName", label: "Customer Name", type: "text", required: true, autoComplete: "name", maxLength: 80 },
      { name: "phone", label: "Phone Number", type: "tel", required: true, autoComplete: "tel", placeholder: "e.g. +92 300 1234567" },
      { name: "productCategory", label: "Product Category", type: "select", required: true, options: productCategoryOptions },
      { name: "productName", label: "Product Name", type: "text", maxLength: 120, placeholder: "e.g. Single Core House Wire" },
      { name: "quantity", label: "Required Quantity", type: "text", required: true, maxLength: 80, placeholder: "e.g. 10 coils / 500 metres" },
      { name: "city", label: "City", type: "text", required: true, autoComplete: "address-level2", maxLength: 60 },
      { name: "message", label: "Additional Message", type: "textarea", maxLength: 2000, wide: true, placeholder: "Sizes, colours, delivery timing…" },
    ],
  },
  dealer: {
    title: "Dealer / Wholesale Enquiry",
    fields: [
      { name: "businessName", label: "Business Name", type: "text", required: true, autoComplete: "organization", maxLength: 120 },
      { name: "contactPerson", label: "Contact Person", type: "text", required: true, autoComplete: "name", maxLength: 80 },
      { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", placeholder: "e.g. +92 300 1234567" },
      { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 120, placeholder: "Optional" },
      { name: "city", label: "City", type: "text", required: true, autoComplete: "address-level2", maxLength: 60 },
      {
        name: "businessType",
        label: "Business Type",
        type: "select",
        required: true,
        options: ["Electrical retail shop", "Wholesaler / distributor", "Electrical contractor", "Construction company", "Other"],
      },
      { name: "message", label: "Message", type: "textarea", maxLength: 2000, wide: true, placeholder: "Products of interest, expected volumes…" },
    ],
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validatePhone(v: string) {
  if (!/^[+\d\s\-().]+$/.test(v)) return false;
  const digits = v.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function validate(kind: FormKind, data: Record<string, string>) {
  const errors: Record<string, string> = {};
  for (const f of formSchemas[kind].fields) {
    const v = (data[f.name] ?? "").trim();
    if (f.required && !v) {
      errors[f.name] = `${f.label} is required.`;
      continue;
    }
    if (!v) continue;
    if (f.maxLength && v.length > f.maxLength) errors[f.name] = `Please keep this under ${f.maxLength} characters.`;
    else if (f.type === "tel" && !validatePhone(v)) errors[f.name] = "Enter a valid phone number (10–15 digits, e.g. +92 300 1234567).";
    else if (f.type === "email" && !EMAIL_RE.test(v)) errors[f.name] = "Enter a valid email address.";
    else if (f.type === "select" && f.options && !f.options.includes(v)) errors[f.name] = "Please choose an option.";
    else if (f.type === "text" && f.required && v.length < 2) errors[f.name] = `${f.label} looks too short.`;
  }
  return errors;
}

/** Ordered label → value pairs for emails and WhatsApp messages. */
export function toLabelled(kind: FormKind, data: Record<string, string>) {
  const out: Record<string, string> = {};
  for (const f of formSchemas[kind].fields) {
    const v = (data[f.name] ?? "").trim();
    if (v) out[f.label] = v;
  }
  return out;
}
