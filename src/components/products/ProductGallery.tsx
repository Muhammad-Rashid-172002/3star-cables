"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Img = { src: string; alt: string };

export function ProductGallery({ images, name }: { images: Img[]; name: string }) {
  const [i, setI] = useState(0);
  const current = images[i];
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-char ring-1 ring-white/10 lg:aspect-[5/4]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image src={current.src} alt={current.alt} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <span className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-[0.68rem] text-white/70 backdrop-blur-md">
          Representative image
        </span>
      </div>
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3" role="group" aria-label={`${name} images`}>
          {images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setI(idx)}
              aria-label={`Show image ${idx + 1} of ${images.length}`}
              aria-pressed={idx === i}
              className={`relative aspect-square overflow-hidden rounded-xl ring-2 transition-all ${
                idx === i ? "ring-gold" : "opacity-60 ring-transparent hover:opacity-100"
              }`}
            >
              <Image src={img.src} alt="" fill sizes="12vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
