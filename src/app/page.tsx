import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { AboutIntro } from "@/components/home/AboutIntro";
import { WhyChoose } from "@/components/home/WhyChoose";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { WhoWeServe } from "@/components/home/WhoWeServe";
import { CtaBand } from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "3Star Cables — Powering a Better Tomorrow",
    description:
      "House wiring, copper cables and aluminium cables from 3Star Cables. Retail and wholesale cable supply for homes, electricians, contractors and dealers.",
    path: "/",
  }),
  title: { absolute: "3Star Cables — Powering a Better Tomorrow" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryShowcase />
      <AboutIntro />
      <WhyChoose />
      <FeaturedProducts />
      <WhoWeServe />
      <CtaBand />
    </>
  );
}
