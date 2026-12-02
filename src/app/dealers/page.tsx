import type { Metadata } from "next";
import Image from "next/image";
import { Building2, PackageOpen, Store, Truck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryLayout } from "@/components/forms/EnquiryLayout";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppLink";
import { emailConfigured } from "@/lib/email";
import { getPhoto } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";
import { waMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Dealer & Wholesale Enquiry",
  description:
    "Electrical shops, wholesalers, contractors and construction companies — send a dealership or wholesale supply enquiry to 3Star Cables.",
  path: "/dealers",
});

const who = [
  { icon: Store, t: "Electrical retail shops" },
  { icon: PackageOpen, t: "Wholesalers & distributors" },
  { icon: Building2, t: "Contractors & construction companies" },
  { icon: Truck, t: "Regular bulk buyers" },
];

export default function DealersPage() {
  const img = getPhoto("wireRollsWall");
  return (
    <>
      <PageHero
        eyebrow="Dealers & wholesale"
        title={
          <>
            Grow with
            <br />
            <span className="text-gold">3Star Cables</span>
          </>
        }
        intro="We supply trade customers as well as individual buyers. If you stock, resell or install cables in volume, let's talk about working together."
        image="cableSpools"
        crumbs={[{ href: "/", label: "Home" }, { label: "Dealers" }]}
        compact
      />

      <section className="bg-ink pb-16 sm:pb-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/[0.08]">
              {who.map((w) => (
                <li key={w.t} className="flex flex-col gap-4 bg-char p-6">
                  <w.icon className="h-7 w-7 text-gold" strokeWidth={1.5} />
                  <span className="text-sm font-semibold">{w.t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-white/10">
            <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xs font-semibold">Discuss dealership terms directly with our team.</p>
              <WhatsAppButton message={waMessages.dealer()} size="sm" label="WhatsApp" />
            </div>
          </Reveal>
        </div>
      </section>

      <EnquiryLayout
        waMessage={waMessages.dealer()}
        aside={{
          title: "Dealer enquiry",
          text: "Tell us about your business and the products you're interested in. We'll get in touch to discuss supply and terms.",
          points: ["House wiring, copper and aluminium cables", "Retail and bulk quantities", "Direct communication with our team"],
        }}
      >
        <EnquiryForm kind="dealer" emailEnabled={emailConfigured()} submitLabel="Send Dealer Enquiry" />
      </EnquiryLayout>
    </>
  );
}
