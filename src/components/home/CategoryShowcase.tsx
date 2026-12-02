"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories, productsIn } from "@/data/products";
import { getPhoto } from "@/lib/photo";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Desktop: three tall panels — the hovered/focused one expands.
 * Mobile/tablet: stacked image cards.
 */
export function CategoryShowcase() {
  const [active, setActive] = useState(0);

  return (
    <section id="range" className="relative scroll-mt-20 bg-ink py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="01"
            eyebrow="Our range"
            title={
              <>
                Three categories.
                <br />
                <span className="text-white/40">One trusted supplier.</span>
              </>
            }
          />
          <p className="max-w-sm text-mute lg:pb-2">
            From the wire behind a light switch to the cable feeding a building — explore the core of the 3Star range.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-4 lg:h-[34rem] lg:flex-row">
          {categories.map((c, i) => {
            const img = getPhoto(c.image);
            const isActive = active === i;
            const count = productsIn(c.slug).length;
            return (
              <motion.div
                key={c.slug}
                layout
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`relative min-h-[22rem] overflow-hidden rounded-2xl ring-1 ring-white/10 sm:min-h-[26rem] lg:min-h-0 ${
                  isActive ? "lg:flex-[1.7]" : "lg:flex-1"
                }`}
              >
                <Link href={`/products?category=${c.slug}`} className="group absolute inset-0 block">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width:1024px) 55vw, 100vw"
                    className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/5" />
                  <div
                    className={`absolute inset-0 bg-ink/40 transition-opacity duration-700 ${isActive ? "opacity-0" : "lg:opacity-100"} opacity-0`}
                  />

                  <div className="absolute top-5 left-5 flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-[0.7rem] font-semibold tracking-[0.18em] text-white/80 uppercase backdrop-blur-md">
                    <span className="text-gold">0{i + 1}</span> · {count} products
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <h3 className="display text-[1.9rem] sm:text-[2.3rem] lg:text-[1.9rem] xl:text-[2.2rem]">{c.name}</h3>
                    <p
                      className={`mt-3 max-w-md text-sm leading-relaxed text-white/75 transition-all duration-700 sm:text-base ${
                        isActive ? "lg:max-h-40 lg:opacity-100" : "lg:max-h-0 lg:opacity-0"
                      } overflow-hidden`}
                    >
                      {c.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                      Explore Products
                      <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/50 transition-all group-hover:rotate-45 group-hover:bg-gold group-hover:text-ink">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
