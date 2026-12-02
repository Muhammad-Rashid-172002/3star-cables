"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { navLinks } from "@/config/site";
import { waMessages, whatsappHref, whatsappUrl } from "@/lib/whatsapp";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on route change and lock scroll while open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const wa = waMessages.general();

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? "border-b border-white/[0.06] bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent"
        }`}
      >
        <div
          className={`container-x flex items-center justify-between transition-[height] duration-500 ${
            scrolled ? "h-[68px]" : "h-[84px]"
          }`}
        >
          <Link href="/" aria-label="3Star Cables — Home" className="relative z-10">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`relative block px-4 py-2 text-[0.88rem] font-medium transition-colors ${
                      isActive(l.href) ? "text-white" : "text-white/65 hover:text-white"
                    }`}
                  >
                    {l.label}
                    {isActive(l.href) && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-gold"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink href="/quote" size="sm" className="hidden sm:inline-flex">
              Get a Quote
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-[84px] lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2.6rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2.6rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2.6rem)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="conductor mx-5" />
            <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto py-6">
              <ul>
                {[...navLinks, { href: "/quote", label: "Request a Quote" }].map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-white/[0.07]"
                  >
                    <Link
                      href={l.href}
                      className={`flex items-center justify-between py-5 ${
                        isActive(l.href) ? "text-gold" : "text-white"
                      }`}
                    >
                      <span className="display text-[1.6rem]">{l.label}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-50" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="container-x pb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              <a
                href={whatsappHref(wa)}
                {...(whatsappUrl(wa) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex h-14 items-center justify-center gap-3 rounded-full bg-[#1FAF54] font-semibold text-white"
              >
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
              <p className="mt-5 text-center text-xs tracking-[0.3em] text-white/40 uppercase">Powering a better tomorrow</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
