import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { EnquiryLayout } from "@/components/forms/EnquiryLayout";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { emailConfigured } from "@/lib/email";
import { pageMetadata } from "@/lib/seo";
import { waMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: "Contact 3Star Cables about house wiring, copper cables and aluminium cables — send an enquiry or message us on WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Let&apos;s talk about
            <br />
            your <span className="text-gold">cable needs</span>
          </>
        }
        intro="Questions about a product, price or availability? Send us a message and our team will respond."
        image="boardWiring"
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
        compact
      />
      <EnquiryLayout
        id="enquiry"
        waMessage={waMessages.general()}
        aside={{
          title: "Get in touch",
          text: "Tell us what you're working on and which cables you need. The more detail you share, the more precise our answer can be.",
          points: ["Product and price enquiries", "Retail and bulk orders", "Dealer and wholesale partnerships"],
        }}
      >
        <EnquiryForm kind="contact" emailEnabled={emailConfigured()} />
      </EnquiryLayout>
    </>
  );
}
