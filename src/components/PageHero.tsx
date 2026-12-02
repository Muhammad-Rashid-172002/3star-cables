import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { PhotoKey } from "@/data/images";
import { getPhoto } from "@/lib/photo";
import { Reveal } from "@/components/ui/Reveal";

type Crumb = { href?: string; label: string };

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  crumbs,
  compact = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image: PhotoKey;
  crumbs: Crumb[];
  compact?: boolean;
}) {
  const img = getPhoto(image);
  return (
    <section className={`grain relative isolate overflow-hidden bg-ink ${compact ? "pt-36 pb-14 sm:pt-40" : "pt-40 pb-20 sm:pt-48 sm:pb-28"}`}>
      <Image src={img.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-45" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#080A0E_25%,rgba(8,10,14,0.7)_60%,rgba(8,10,14,0.4))]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-ink to-transparent" />
      <div className="container-x">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/50">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden />}
                {c.href ? (
                  <Link href={c.href} className="hover:text-gold">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white/80">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Reveal>
          <p className="eyebrow mt-8 flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden />
            {eyebrow}
          </p>
          <h1 className="display mt-5 max-w-4xl text-[2.5rem] sm:text-[3.6rem] lg:text-[4.4rem]">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>}
        </Reveal>
      </div>
    </section>
  );
}
