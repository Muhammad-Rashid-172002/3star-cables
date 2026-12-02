import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/products";
import { getPhoto } from "@/lib/photo";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const img = getPhoto(product.images[0]);
  const category = getCategory(product.category);
  const href = `/products/${product.slug}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-char ring-1 ring-white/[0.07] transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(245_181_27/0.35)] hover:ring-gold/40">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden>
        <Image
          src={img.src}
          alt=""
          fill
          priority={priority}
          sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 100vw"
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-char/90 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-[0.68rem] font-semibold tracking-[0.16em] text-gold uppercase backdrop-blur-md">
          {category?.name}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-[family-name:var(--font-display)] text-[1.15rem] leading-snug font-bold" style={{ fontStretch: "108%" }}>
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{product.summary}</p>

        <div className="relative z-10 mt-6 flex items-center gap-2 border-t border-white/[0.07] pt-5">
          <Link
            href={href}
            className="inline-flex h-10 items-center gap-1.5 rounded-full px-1 text-sm font-semibold text-white transition-colors hover:text-gold"
          >
            View Details <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </Link>
          <Link
            href={`/quote?product=${product.slug}`}
            className="ml-auto inline-flex h-10 items-center rounded-full border border-gold/40 px-4 text-[0.82rem] font-semibold text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            Request Price
          </Link>
        </div>
      </div>
    </article>
  );
}
