import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, HeartHandshake, Layers, ShieldCheck, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/products";
import { getPhoto } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "3Star Cables is an electrical cable trading and supply business — house wiring, copper cables and aluminium cables for homes, trade and projects.",
  path: "/about",
});

/*
 * EDITABLE CONTENT — The text on this page deliberately avoids founding years,
 * experience figures, certifications, factory details, customer counts and
 * awards, because these have not been confirmed. Add verified facts here.
 */

const commitments = [
  {
    icon: ShieldCheck,
    t: "Quality-focused sourcing",
    d: "We choose the products we supply with care, because the cable inside a wall is expected to last for years.",
  },
  {
    icon: HeartHandshake,
    t: "Honest advice",
    d: "If a different cable suits your job better, we'll tell you. Clear information beats a quick sale.",
  },
  {
    icon: Layers,
    t: "A practical range",
    d: "House wiring, copper and aluminium cables — the essentials electricians and builders reach for every day.",
  },
  {
    icon: Users,
    t: "Relationships that last",
    d: "From a homeowner's first order to a dealer's regular supply, we want every customer to come back.",
  },
];

export default function AboutPage() {
  const story = getPhoto("copperCoilGold");
  const range = getPhoto("houseWiresCoiled");
  return (
    <>
      <PageHero
        eyebrow="About 3Star Cables"
        title={
          <>
            Powering a <span className="text-gold-sheen">better</span>
            <br />
            tomorrow.
          </>
        }
        intro="We are an electrical cable trading and supply business, connecting customers with the cables they need — and the service they deserve."
        image="copperSpiralDark"
        crumbs={[{ href: "/", label: "Home" }, { label: "About Us" }]}
      />

      {/* Story */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              index="01"
              eyebrow="Our business"
              title={
                <>
                  Trading &amp; supply,
                  <br />
                  <span className="text-white/40">done properly</span>
                </>
              }
            />
            <Reveal className="mt-8 space-y-5 text-base leading-relaxed text-white/75 sm:text-lg">
              <p>
                3Star Cables trades in and supplies electrical cables. Our focus is simple: have the right products
                available, explain them clearly, and deliver what we promise.
              </p>
              <p>
                We serve homeowners wiring a new house, electricians on their daily jobs, contractors running projects,
                and shops and dealers who stock cables for their own customers.
              </p>
              <p>
                Our name carries a promise in its tagline — <em className="text-gold not-italic">Powering a Better Tomorrow</em>.
                Every coil we supply becomes part of someone&apos;s home, business or project, and we take that seriously.
              </p>
            </Reveal>
          </div>
          <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src={story.src} alt={story.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            <p className="eyebrow absolute bottom-6 left-6 flex gap-1.5">
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </p>
          </ImageReveal>
        </div>
      </section>

      {/* Commitment */}
      <section className="bg-char py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            index="02"
            eyebrow="Our commitment"
            title="What our customers can expect"
            align="center"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {commitments.map((c, i) => (
              <Reveal
                key={c.t}
                delay={(i % 2) * 0.08}
                className="group flex gap-6 rounded-2xl border border-white/[0.07] bg-ink p-7 transition-colors duration-500 hover:border-gold/40 sm:p-9"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold/10 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                  <c.icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold" style={{ fontStretch: "108%" }}>
                    {c.t}
                  </h3>
                  <p className="mt-2 leading-relaxed text-mute">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Range */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="03"
              eyebrow="Our product range"
              title="Three core categories"
              intro="Our range is built around the cables used most in residential, commercial and project work."
            />
            <Reveal className="relative mt-10 aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10">
              <Image src={range.src} alt={range.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-6">
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {categories.map((c, i) => (
                <Reveal as="li" key={c.slug} delay={i * 0.06}>
                  <Link href={`/products?category=${c.slug}`} className="group flex items-start gap-6 py-8">
                    <span className="display text-3xl text-white/15 transition-colors group-hover:text-gold">0{i + 1}</span>
                    <div className="flex-1">
                      <h3 className="display text-2xl transition-colors group-hover:text-gold sm:text-[1.9rem]">{c.name}</h3>
                      <p className="mt-2 max-w-lg leading-relaxed text-mute">{c.description}</p>
                    </div>
                    <ArrowUpRight className="mt-2 h-6 w-6 shrink-0 text-white/30 transition-all group-hover:rotate-45 group-hover:text-gold" />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
