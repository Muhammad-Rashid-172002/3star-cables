import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight, Info, PackageCheck } from "lucide-react";
import { getCategory, getProduct, products } from "@/data/products";
import { getPhoto } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { waMessages } from "@/lib/whatsapp";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductCard } from "@/components/products/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppLink";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const category = getCategory(product.category);
  return pageMetadata({
    title: `${product.name} — ${category?.name}`,
    description: `${product.summary} Request price and availability from 3Star Cables.`,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;
  const images = product.images.map((k) => {
    const p = getPhoto(k);
    return { src: p.src, alt: `${product.name} — ${p.alt}` };
  });
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);
  const waMsg = waMessages.product(product.name, category.name, `${siteConfig.url}/products/${product.slug}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description.join(" "),
    category: category.name,
    brand: { "@type": "Brand", name: "3Star Cables" },
    url: `${siteConfig.url}/products/${product.slug}`,
  };

  return (
    <>
      <section className="bg-ink pt-32 pb-20 sm:pt-36 sm:pb-28">
        <div className="container-x">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/50">
              <li>
                <Link href="/" className="hover:text-gold">Home</Link>
              </li>
              <li aria-hidden><ChevronRight className="h-3 w-3" /></li>
              <li>
                <Link href="/products" className="hover:text-gold">Products</Link>
              </li>
              <li aria-hidden><ChevronRight className="h-3 w-3" /></li>
              <li>
                <Link href={`/products?category=${category.slug}`} className="hover:text-gold">{category.name}</Link>
              </li>
              <li aria-hidden><ChevronRight className="h-3 w-3" /></li>
              <li aria-current="page" className="text-white/80">{product.name}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7">
              <ProductGallery images={images} name={product.name} />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <Link
                href={`/products?category=${category.slug}`}
                className="eyebrow inline-flex items-center gap-3 hover:text-gold-soft"
              >
                <span className="h-px w-8 bg-gold" aria-hidden />
                {category.name}
              </Link>
              <h1 className="display mt-5 text-[2.2rem] sm:text-[3rem]">{product.name}</h1>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-white/75">
                {product.description.map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>

              <div className="mt-8 flex items-start gap-3 rounded-xl border border-white/10 bg-char p-4 text-sm">
                <PackageCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <p className="text-white/75">
                  {product.availability ?? "Sizes, pricing and stock are confirmed on enquiry. Message us with your required quantity."}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <WhatsAppButton message={waMsg} label="Enquire on WhatsApp" size="lg" className="flex-1" />
                <ButtonLink href={`/quote?product=${product.slug}`} variant="outline" size="lg" className="flex-1">
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>

              <div className="mt-10">
                <h2 className="eyebrow text-white/60">Typical applications</h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {product.applications.map((a) => (
                    <li key={a} className="flex items-center gap-2.5 text-sm text-white/80">
                      <Check className="h-4 w-4 text-gold" strokeWidth={2.5} /> {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Specifications */}
          <Reveal className="mt-16 rounded-2xl border border-white/[0.08] bg-char">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5 sm:px-8">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold" style={{ fontStretch: "108%" }}>
                Specifications
              </h2>
            </div>
            {product.specifications.length > 0 ? (
              <dl className="divide-y divide-white/[0.06]">
                {product.specifications.map((s) => (
                  <div key={s.label} className="grid grid-cols-2 gap-4 px-6 py-4 text-sm sm:px-8">
                    <dt className="text-mute">{s.label}</dt>
                    <dd className="text-white">{s.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="flex gap-3 px-6 py-6 text-sm text-white/70 sm:px-8">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <p>
                  Detailed specifications — sizes, core options and ratings — are provided on request so you receive
                  accurate information for the exact item you are ordering.{" "}
                  <Link href={`/quote?product=${product.slug}`} className="font-semibold text-gold hover:underline">
                    Ask for specifications
                  </Link>
                  .
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-white/[0.06] bg-char py-20 sm:py-24">
          <div className="container-x">
            <div className="flex items-end justify-between gap-6">
              <h2 className="display text-[1.8rem] sm:text-[2.4rem]">More {category.name}</h2>
              <Link href={`/products?category=${category.slug}`} className="hidden text-sm font-semibold text-gold hover:underline sm:block">
                View all
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
