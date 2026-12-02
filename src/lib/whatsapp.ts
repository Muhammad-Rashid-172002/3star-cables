import { hasWhatsApp, siteConfig } from "@/config/site";

/**
 * Builds a wa.me link with a prefilled message.
 * Returns null when no WhatsApp number is configured, so callers can fall back
 * to the Contact page instead of producing a broken link.
 */
export function whatsappUrl(message: string): string | null {
  if (!hasWhatsApp) return null;
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Same as whatsappUrl but always returns something navigable. */
export function whatsappHref(message: string): string {
  return whatsappUrl(message) ?? "/contact#enquiry";
}

export const waMessages = {
  general: () =>
    `Hello 3Star Cables, I would like to know more about your cable range.`,
  quote: () =>
    `Hello 3Star Cables, I would like to request a quotation. Please share prices and availability.`,
  product: (name: string, category: string, url?: string) =>
    [
      `Hello 3Star Cables, I am interested in the following product:`,
      ``,
      `Product: ${name}`,
      `Category: ${category}`,
      url ? `Link: ${url}` : null,
      ``,
      `Please share price, available sizes and stock.`,
    ]
      .filter((l) => l !== null)
      .join("\n"),
  dealer: () =>
    `Hello 3Star Cables, I am interested in dealership / wholesale supply. Please share the details.`,
};

/** Turn a label/value record into a readable WhatsApp message block. */
export function formatWhatsAppForm(title: string, fields: Record<string, string | undefined>) {
  const lines = Object.entries(fields)
    .filter(([, v]) => v && v.trim())
    .map(([k, v]) => `*${k}:* ${v!.trim()}`);
  return [`*${title}*`, ``, ...lines].join("\n");
}
