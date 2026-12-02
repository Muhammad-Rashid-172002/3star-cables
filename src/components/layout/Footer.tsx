import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { hasWhatsApp, navLinks, siteConfig } from "@/config/site";
import { categories } from "@/data/products";
import { waMessages, whatsappHref } from "@/lib/whatsapp";

export function Footer() {
  const { contact } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#05070a]">
      {/* Oversized wordmark */}
      <div
        aria-hidden
        className="display pointer-events-none absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 text-[22vw] leading-none whitespace-nowrap text-white/[0.025]"
      >
        3STAR
      </div>

      <div className="container-x relative grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="col-span-2 lg:col-span-4">
          <Logo />
          <p className="eyebrow mt-6">Powering a better tomorrow</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mute">
            Electrical cable trading and supply — house wiring, copper cables and aluminium cables for homes, trade
            and projects.
          </p>
          <a
            href={whatsappHref(waMessages.general())}
            {...(hasWhatsApp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-gold hover:text-gold"
          >
            <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <FooterCol title="Company" className="lg:col-span-2">
          {navLinks.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
          <FooterLink href="/quote">Request a Quote</FooterLink>
        </FooterCol>

        <FooterCol title="Products" className="lg:col-span-3">
          <FooterLink href="/products">All Products</FooterLink>
          {categories.map((c) => (
            <FooterLink key={c.slug} href={`/products?category=${c.slug}`}>
              {c.name}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Contact" className="col-span-2 lg:col-span-3">
          {contact.phoneDisplay && (
            <ContactRow icon={<Phone className="h-4 w-4" />}>
              <a href={`tel:${contact.phoneDisplay.replace(/[^\d+]/g, "")}`} className="hover:text-gold">
                {contact.phoneDisplay}
              </a>
            </ContactRow>
          )}
          {contact.email && (
            <ContactRow icon={<Mail className="h-4 w-4" />}>
              <a href={`mailto:${contact.email}`} className="break-all hover:text-gold">
                {contact.email}
              </a>
            </ContactRow>
          )}
          {contact.address.length > 0 && (
            <ContactRow icon={<MapPin className="h-4 w-4" />}>
              <address className="not-italic">
                {contact.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </ContactRow>
          )}
          {contact.hours && <ContactRow icon={<Clock className="h-4 w-4" />}>{contact.hours}</ContactRow>}
          <ContactRow icon={<WhatsAppIcon className="h-4 w-4" />}>
            <a
              href={whatsappHref(waMessages.general())}
              {...(hasWhatsApp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="hover:text-gold"
            >
              {hasWhatsApp ? `WhatsApp +${contact.whatsappNumber}` : "Send us an enquiry"}
            </a>
          </ContactRow>
        </FooterCol>
      </div>

      <div className="container-x relative">
        <div className="conductor" />
        <div className="flex flex-col gap-2 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} 3Star Cables. All rights reserved.</p>
          <p>Product photography is representative.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="eyebrow">{title}</h2>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-white/70 transition-colors hover:text-gold">
        {children}
      </Link>
    </li>
  );
}

function ContactRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-sm text-white/70">
      <span className="mt-0.5 text-gold">{icon}</span>
      <span>{children}</span>
    </li>
  );
}
