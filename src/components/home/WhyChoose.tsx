import { Boxes, Handshake, MessagesSquare, Store } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: Handshake,
    title: "Customer-Focused Service",
    text: "We listen to what your installation needs and help you choose the right cable — not just the nearest one on the shelf.",
  },
  {
    icon: Boxes,
    title: "Product Variety",
    text: "House wiring, copper cables and aluminium cables under one roof, so one call covers the whole job.",
  },
  {
    icon: Store,
    title: "Retail & Wholesale Support",
    text: "Whether you need a single coil or regular bulk supply, we support both retail customers and trade buyers.",
  },
  {
    icon: MessagesSquare,
    title: "Reliable Communication",
    text: "Clear answers on price and availability, by phone or WhatsApp — so you can plan your work with confidence.",
  },
];

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-gold/[0.07] blur-[120px]"
      />
      <div className="container-x relative">
        <SectionHeading
          index="03"
          eyebrow="Why choose 3Star"
          align="center"
          title="Supply you can rely on"
          intro="Good cable is only half of it. The other half is a supplier who answers, advises and delivers what was agreed."
        />

        <div className="mt-16 grid border-t border-l border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal
              key={r.title}
              delay={i * 0.08}
              className="group relative border-r border-b border-white/[0.08] p-8 transition-colors duration-500 hover:bg-char sm:p-10 max-sm:px-6 max-sm:py-7"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
              <span className="text-xs text-white/30 tabular-nums">0{i + 1}</span>
              <r.icon className="mt-5 h-9 w-9 sm:mt-8 text-gold" strokeWidth={1.4} />
              <h3 className="mt-6 font-[family-name:var(--font-display)] text-lg font-bold" style={{ fontStretch: "108%" }}>
                {r.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{r.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
