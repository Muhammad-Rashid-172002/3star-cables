"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { categories, products, type CategorySlug } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { ButtonLink } from "@/components/ui/Button";

type Filter = "all" | CategorySlug;

export function Catalogue() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const fromUrl = params.get("category");
  const initial: Filter = categories.some((c) => c.slug === fromUrl) ? (fromUrl as CategorySlug) : "all";
  const [filter, setFilter] = useState<Filter>(initial);
  const [query, setQuery] = useState(params.get("q") ?? "");

  // keep state in sync when the URL changes (e.g. footer links while on this page)
  const [lastUrl, setLastUrl] = useState(fromUrl);
  if (fromUrl !== lastUrl) {
    setLastUrl(fromUrl);
    setFilter(categories.some((c) => c.slug === fromUrl) ? (fromUrl as CategorySlug) : "all");
  }

  const setUrl = (f: Filter, q: string) => {
    const sp = new URLSearchParams();
    if (f !== "all") sp.set("category", f);
    if (q.trim()) sp.set("q", q.trim());
    const qs = sp.toString();
    setLastUrl(f === "all" ? null : f);
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (filter !== "all" && p.category !== filter) return false;
      if (!q) return true;
      const cat = categories.find((c) => c.slug === p.category)?.name ?? "";
      return [p.name, p.summary, cat, ...p.applications].join(" ").toLowerCase().includes(q);
    });
  }, [filter, query]);

  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "All Products", count: products.length },
    ...categories.map((c) => ({ key: c.slug as Filter, label: c.name, count: products.filter((p) => p.category === c.slug).length })),
  ];

  return (
    <div>
      <div className="sticky top-[68px] z-30 -mx-5 border-b border-white/[0.06] bg-ink/90 px-5 py-4 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter by category"
            className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:pb-0"
          >
            {tabs.map((t) => {
              const active = filter === t.key;
              return (
                <button
                  key={t.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(t.key);
                    setUrl(t.key, query);
                  }}
                  className={`relative flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors ${
                    active ? "text-ink" : "text-white/70 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-gold"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                  <span className={`relative text-xs tabular-nums ${active ? "text-ink/60" : "text-white/35"}`}>{t.count}</span>
                </button>
              );
            })}
          </div>

          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setUrl(filter, e.target.value);
              }}
              placeholder="Search cables…"
              className="field !h-11 !rounded-full !py-0 !pl-11"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setUrl(filter, "");
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-white/50 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      <p className="mt-8 text-sm text-mute" aria-live="polite">
        Showing <span className="font-semibold text-white">{results.length}</span> {results.length === 1 ? "product" : "products"}
        {filter !== "all" && <> in {categories.find((c) => c.slug === filter)?.name}</>}
        {query.trim() && <> matching “{query.trim()}”</>}
      </p>

      <motion.div layout className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.04, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProductCard product={p} priority={i < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <div className="mt-4 rounded-2xl border border-dashed border-white/15 p-12 text-center">
          <p className="display text-2xl">No matching products</p>
          <p className="mx-auto mt-3 max-w-md text-mute">
            Try a different search, or send us your requirement and we&apos;ll check whether we can supply it.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => {
                setFilter("all");
                setQuery("");
                setUrl("all", "");
              }}
              className="h-12 rounded-full border border-white/25 px-6 text-sm font-semibold hover:border-gold hover:text-gold"
            >
              Clear filters
            </button>
            <ButtonLink href="/quote">Ask us</ButtonLink>
          </div>
        </div>
      )}
    </div>
  );
}
