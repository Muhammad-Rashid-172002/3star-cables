import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { Catalogue } from "@/components/products/Catalogue";
import { CtaBand } from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Products — House Wiring, Copper & Aluminium Cables",
  description:
    "Browse the 3Star Cables catalogue: house wiring, copper cables and aluminium cables. Request prices and availability by WhatsApp or online.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product catalogue"
        title={
          <>
            The 3Star <span className="text-gold">range</span>
          </>
        }
        intro="House wiring, copper cables and aluminium cables. Sizes, specifications and stock vary — request a price and we'll confirm exactly what's available for your order."
        image="blackCablesStack"
        crumbs={[{ href: "/", label: "Home" }, { label: "Products" }]}
        compact
      />
      <section className="bg-ink pt-6 pb-24 sm:pb-32">
        <div className="container-x">
          <Suspense fallback={<div className="h-96" />}>
            <Catalogue />
          </Suspense>
        </div>
      </section>
      <CtaBand title="Can't see what you need?" text="Send us your requirement and we'll check whether we can supply it." />
    </>
  );
}
