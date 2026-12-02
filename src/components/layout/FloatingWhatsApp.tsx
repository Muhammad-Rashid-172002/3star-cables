"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { getProduct } from "@/data/products";
import { categories } from "@/data/products";
import { siteConfig } from "@/config/site";
import { waMessages, whatsappUrl } from "@/lib/whatsapp";

/** Floating WhatsApp button. On a product page it pre-fills that product's details. */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const productSlug = pathname.startsWith("/products/") ? pathname.split("/")[2] : undefined;
  const product = productSlug ? getProduct(productSlug) : undefined;

  const message = product
    ? waMessages.product(
        product.name,
        categories.find((c) => c.slug === product.category)?.name ?? "",
        `${siteConfig.url}/products/${product.slug}`,
      )
    : waMessages.general();

  const url = whatsappUrl(message);
  const href = url ?? "/contact#enquiry";

  return (
    <motion.a
      href={href}
      {...(url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={url ? "Chat with 3Star Cables on WhatsApp" : "Send 3Star Cables an enquiry"}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center gap-2 rounded-full bg-[#1FAF54] sm:w-auto sm:justify-start sm:pr-5 sm:pl-4 text-white shadow-[0_10px_30px_-6px_rgb(0_0_0/0.6)] ring-1 ring-white/15 sm:right-6 sm:bottom-6"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#1FAF54]/40 [animation-duration:2.6s]" aria-hidden />
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </motion.a>
  );
}
