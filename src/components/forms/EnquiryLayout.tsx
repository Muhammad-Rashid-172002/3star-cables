import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/WhatsAppLink";
import { Reveal } from "@/components/ui/Reveal";

/** Two-column layout: side panel with direct contact options + form card. */
export function EnquiryLayout({
  aside,
  waMessage,
  children,
  id,
}: {
  aside: { title: string; text: string; points?: string[] };
  waMessage: string;
  children: React.ReactNode;
  id?: string;
}) {
  const { contact } = siteConfig;
  const rows = [
    contact.phoneDisplay && { icon: Phone, label: "Call", value: contact.phoneDisplay, href: `tel:${contact.phoneDisplay.replace(/[^\d+]/g, "")}` },
    contact.email && { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    contact.address.length > 0 && { icon: MapPin, label: "Visit", value: contact.address.join(", ") },
    contact.hours && { icon: Clock, label: "Hours", value: contact.hours },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href?: string }[];

  return (
    <section id={id} className="scroll-mt-24 bg-ink pb-24 sm:pb-32">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="display text-[1.7rem] sm:text-[2rem]">{aside.title}</h2>
            <p className="mt-4 leading-relaxed text-mute">{aside.text}</p>
            {aside.points && (
              <ul className="mt-6 space-y-3">
                {aside.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-white/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-char p-6">
              <p className="text-sm font-semibold">Prefer a quick chat?</p>
              <p className="mt-1 text-sm text-mute">Message us directly on WhatsApp.</p>
              <WhatsAppButton message={waMessage} className="mt-5 w-full !bg-[#1FAF54] !text-white !shadow-none hover:!brightness-110" />
              {rows.length > 0 && (
                <ul className="mt-6 space-y-4 border-t border-white/[0.08] pt-6">
                  {rows.map((r) => (
                    <li key={r.label} className="flex gap-3">
                      <r.icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <div className="text-sm">
                        <p className="text-xs tracking-wider text-white/40 uppercase">{r.label}</p>
                        {r.href ? (
                          <a href={r.href} className="break-all text-white hover:text-gold">
                            {r.value}
                          </a>
                        ) : (
                          <p className="text-white">{r.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-8">
          <div className="relative rounded-[1.5rem] border border-white/[0.08] bg-char p-6 sm:p-10">
            <span className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden />
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
