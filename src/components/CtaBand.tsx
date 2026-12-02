import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppLink";
import { getPhoto } from "@/lib/photo";
import { waMessages } from "@/lib/whatsapp";

export function CtaBand({
  title = "Looking for the right cable solution?",
  text = "Talk to our team about your cable requirements.",
}: {
  title?: string;
  text?: string;
}) {
  const img = getPhoto("copperSpiralDark");
  return (
    <section className="bg-ink px-3 py-3 sm:px-5 sm:py-5">
      <div className="grain relative isolate overflow-hidden rounded-[1.75rem] ring-1 ring-gold/20">
        <Image src={img.src} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_50%,rgba(8,10,14,0.35),#080A0E_75%)]" />
        <div className="container-x py-20 text-center sm:py-28">
          <Reveal>
            <p className="eyebrow">Let&apos;s talk cables</p>
            <h2 className="display mx-auto mt-5 max-w-[18ch] text-[2.2rem] sm:text-[3.4rem] lg:text-[4rem]">{title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">{text}</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppButton message={waMessages.general()} size="lg" />
              <ButtonLink href="/quote" variant="outline" size="lg">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
