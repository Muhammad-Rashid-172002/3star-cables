/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  3STAR CABLES — CENTRAL SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every business contact detail on the website comes from this one file.
 *
 *  Nothing here is invented: fields that the business has not yet confirmed are
 *  left empty, and the website simply hides them until they are filled in.
 *
 *  Values can be set either directly below, or through environment variables
 *  (recommended for the WhatsApp number so it can differ between environments).
 *  See README.md → "Configuration".
 */

// NOTE: NEXT_PUBLIC_* values must be referenced literally (process.env.NEXT_PUBLIC_X)
// so Next.js can inline them into the browser bundle.
const env = (value: string | undefined) => (value ?? "").trim();

/** Digits only, international format, no "+" or spaces — e.g. 923001234567 */
function normaliseWhatsApp(raw: string) {
  return raw.replace(/[^\d]/g, "");
}

export const siteConfig = {
  name: "3Star Cables",
  legalName: "3Star Cables",
  tagline: "Powering a Better Tomorrow",
  description:
    "3Star Cables supplies house wiring, copper cables and aluminium cables to homeowners, electricians, contractors, retailers, dealers and wholesale buyers.",

  /** Public URL of the deployed site, used for canonical URLs, sitemap and Open Graph. */
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000").replace(/\/$/, ""),

  contact: {
    /**
     * WhatsApp business number in international format (digits only).
     * Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local, or type it here.
     * While empty, WhatsApp buttons send visitors to the Contact page instead.
     */
    whatsappNumber: normaliseWhatsApp(env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) || ""),

    /** Public phone number exactly as it should be displayed, e.g. "+92 300 1234567". */
    phoneDisplay: env(process.env.NEXT_PUBLIC_PHONE) || "",

    /** Public enquiry email address shown on the site. */
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || "",

    /** Shop / office address. One line per array item. */
    address: (env(process.env.NEXT_PUBLIC_ADDRESS) || "")
      .split("|")
      .map((l) => l.trim())
      .filter(Boolean),

    /** Business hours, e.g. "Mon–Sat, 9:00–19:00". */
    hours: env(process.env.NEXT_PUBLIC_BUSINESS_HOURS) || "",
  },
} as const;

export const hasWhatsApp = siteConfig.contact.whatsappNumber.length >= 8;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/dealers", label: "Dealers" },
  { href: "/contact", label: "Contact" },
] as const;
