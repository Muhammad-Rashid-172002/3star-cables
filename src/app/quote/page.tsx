import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { EnquiryLayout } from "@/components/forms/EnquiryLayout";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { getCategory, getProduct } from "@/data/products";
import { emailConfigured } from "@/lib/email";
import { pageMetadata } from "@/lib/seo";
import { waMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Request a Quote",
  description: "Request a price from 3Star Cables for house wiring, copper cables or aluminium cables. Tell us the product, quantity and city.",
  path: "/quote",
});

type Props = { searchParams: Promise<{ product?: string }> };

export default async function QuotePage({ searchParams }: Props) {
  const { product: slug } = await searchParams;
  const product = slug ? getProduct(slug) : undefined;
  const initial: Record<string, string> = product
    ? { productCategory: getCategory(product.category)?.name ?? "", productName: product.name }
    : {};

  return (
    <>
      <PageHero
        eyebrow="Request a quote"
        title={
          <>
            Get a price for
            <br />
            <span className="text-gold">your order</span>
          </>
        }
        intro="Share the product and quantity you need. We'll confirm pricing, available sizes and stock."
        image="cableReel"
        crumbs={[{ href: "/", label: "Home" }, { label: "Request a Quote" }]}
        compact
      />
      <EnquiryLayout
        waMessage={product ? waMessages.product(product.name, initial.productCategory) : waMessages.quote()}
        aside={{
          title: "How quotes work",
          text: "Send your requirement with as much detail as you have. If you're not sure of the exact cable, describe the job — we'll help you choose.",
          points: ["Tell us product and quantity", "We confirm price and availability", "Agree delivery or collection"],
        }}
      >
        <EnquiryForm key={slug ?? "none"} kind="quote" emailEnabled={emailConfigured()} initial={initial} submitLabel="Request Quote" />
      </EnquiryLayout>
    </>
  );
}
