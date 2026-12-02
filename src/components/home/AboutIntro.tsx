import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPhoto } from "@/lib/photo";

const focus = [
  { t: "Product availability", d: "A range of house wiring, copper and aluminium cables ready to supply." },
  { t: "Customer service", d: "Straightforward help choosing the right cable for the job." },
  { t: "Quality-focused sourcing", d: "Products selected with quality and dependability in mind." },
  { t: "Retail & wholesale supply", d: "Single orders for homes, bulk orders for trade and dealers." },
  { t: "Long-term relationships", d: "We aim to be the supplier our customers come back to." },
];

export function AboutIntro() {
  const a = getPhoto("wireRollsWall");
  const b = getPhoto("copperBraid");
  return (
    <section className="relative overflow-hidden bg-char py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Image composition */}
        <div className="relative order-2 lg:order-1">
          <ImageReveal className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-2xl ring-1 ring-white/10">
            <Image src={a.src} alt={a.alt} fill sizes="(min-width:1024px) 40vw, 80vw" className="object-cover" />
          </ImageReveal>
          <ImageReveal
            delay={0.2}
            className="absolute right-0 -bottom-10 aspect-square w-[52%] overflow-hidden rounded-2xl shadow-2xl ring-4 ring-char"
          >
            <Image src={b.src} alt={b.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
          </ImageReveal>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            index="02"
            eyebrow="About 3Star"
            title={
              <>
                A cable supplier
                <br />
                built on <span className="text-gold">service</span>
              </>
            }
            intro="3Star Cables is an electrical cable trading and supply business. We source and supply house wiring, copper cables and aluminium cables to everyone from homeowners to contractors and dealers — with a focus on dependable products and dependable service."
          />
          <ul className="mt-10 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {focus.map((f, i) => (
              <Reveal as="li" key={f.t} delay={i * 0.05} className="flex gap-4 py-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="font-semibold text-white">{f.t}</p>
                    <p className="mt-0.5 text-sm text-mute">{f.d}</p>
                  </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10">
            <ButtonLink href="/about" variant="outline">
              More about us <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
