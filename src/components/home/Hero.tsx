"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { categories } from "@/data/products";
import { getPhoto } from "@/lib/photo";

const ease = [0.16, 1, 0.3, 1] as const;
const headline = ["Powering", "a better", "tomorrow."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const hero = getPhoto("copperCoilGold");

  return (
    <section ref={ref} className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      {/* Photography */}
      <motion.div className="absolute inset-0 -z-20" style={{ y: imgY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18, opacity: 0 }}
          animate={{ scale: 1.04, opacity: 1 }}
          transition={{ duration: 2.4, ease }}
        >
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover object-[70%_50%] sm:object-center"
          />
        </motion.div>
      </motion.div>

      {/* Art direction: deep black falloff + warm gold glow */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#080A0E_0%,rgba(8,10,14,0.92)_30%,rgba(8,10,14,0.45)_62%,rgba(8,10,14,0.15)_100%)] max-sm:bg-[linear-gradient(180deg,rgba(8,10,14,0.55)_0%,rgba(8,10,14,0.75)_45%,#080A0E_88%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent" />
      <div
        aria-hidden
        className="absolute top-1/3 right-[12%] -z-10 h-[38rem] w-[38rem] rounded-full bg-gold/20 blur-[140px] max-sm:hidden"
      />

      <motion.div style={{ opacity: fade }} className="container-x flex flex-1 flex-col justify-end pt-32 pb-10 sm:justify-center sm:pb-16">
        <motion.div
          className="eyebrow flex items-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
        >
          <Stars />
          <span>3Star Cables</span>
        </motion.div>

        <h1 className="display mt-6 max-w-[14ch] text-[2.75rem] leading-[0.95] sm:text-[4.4rem] lg:text-[5.6rem]">
          {headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${i === 2 ? "text-gold-sheen" : ""}`}
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.45 + i * 0.12, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-7 font-[family-name:var(--font-display)] text-lg font-semibold tracking-wide text-white sm:text-xl"
          style={{ fontStretch: "110%" }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95, ease }}
        >
          Quality Connections. Reliable Solutions.
        </motion.p>
        <motion.p
          className="mt-3 max-w-xl text-[0.98rem] leading-relaxed text-white/70 sm:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease }}
        >
          Discover 3Star Cables — electrical cable solutions for residential, commercial and everyday electrical needs.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2, ease }}
        >
          <ButtonLink href="/products" size="lg">
            Explore Our Products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline" size="lg">
            Contact Us
          </ButtonLink>
        </motion.div>
      </motion.div>

      {/* Category rail */}
      <motion.div
        className="container-x relative hidden pb-8 sm:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="conductor" />
        <div className="grid grid-cols-3">
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              href={`/products?category=${c.slug}`}
              className="group flex items-center justify-between gap-4 border-white/10 py-5 pr-6 transition-colors not-first:border-l not-first:pl-6 hover:text-gold"
            >
              <span className="flex items-baseline gap-3">
                <span className="text-xs text-white/35 tabular-nums">0{i + 1}</span>
                <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.14em] uppercase">
                  {c.name}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </motion.div>

      <motion.a
        href="#range"
        aria-label="Scroll to product range"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/40 hover:text-gold"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2.2 }}
      >
        <ChevronDown />
      </motion.a>
    </section>
  );
}

function Stars() {
  return (
    <span className="flex gap-1" aria-hidden>
      {[0, 1, 2].map((i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 fill-gold"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.35 + i * 0.1, type: "spring", stiffness: 300, damping: 15 }}
        >
          <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6z" />
        </motion.svg>
      ))}
    </span>
  );
}
