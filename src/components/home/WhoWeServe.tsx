import Image from "next/image";
import { Building2, HardHat, Home, PackageOpen, ShoppingBag, Truck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { getPhoto } from "@/lib/photo";

const audiences = [
  { icon: Home, name: "Homeowners", text: "Wiring for new homes, extensions and renovations." },
  { icon: HardHat, name: "Electricians", text: "The everyday wires and cables you install." },
  { icon: Building2, name: "Contractors", text: "Cable supply for residential and commercial projects." },
  { icon: ShoppingBag, name: "Retailers", text: "Stock for electrical shops and hardware stores." },
  { icon: PackageOpen, name: "Wholesale Buyers", text: "Bulk quantities on request." },
  { icon: Truck, name: "Dealers", text: "Partnership enquiries welcome." },
];

export function WhoWeServe() {
  const img = getPhoto("cableSpools");
  return (
    <section className="relative bg-paper py-24 text-ink sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            index="04"
            tone="light"
            eyebrow="Who we serve"
            title="From one home to whole projects"
            intro="3Star Cables supplies individual customers and the trade alike. Tell us who you are and what you need — we'll take it from there."
          />
          <Reveal className="relative mt-10 hidden aspect-[16/11] overflow-hidden rounded-2xl lg:block">
            <Image src={img.src} alt={img.alt} fill sizes="40vw" className="object-cover" />
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-ink/10 sm:grid-cols-2">
            {audiences.map((a, i) => (
              <Reveal
                as="li"
                key={a.name}
                delay={(i % 2) * 0.06 + Math.floor(i / 2) * 0.05}
                className="group flex h-full gap-5 bg-white p-7 transition-colors duration-500 hover:bg-ink hover:text-white sm:p-8">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ink text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                    <a.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold" style={{ fontStretch: "108%" }}>
                      {a.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/60 transition-colors duration-500 group-hover:text-white/65">
                      {a.text}
                    </p>
                  </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8 flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">Buying for a shop or in bulk?</p>
              <p className="text-sm text-ink/60">Send a dealer or wholesale enquiry.</p>
            </div>
            <ButtonLink href="/dealers" variant="dark" className="shrink-0">
              Dealer enquiry
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
