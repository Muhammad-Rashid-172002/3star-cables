import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "outline" | "ghost" | "dark";
type Size = "md" | "lg" | "sm";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold tracking-wide transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-[var(--ease-out-expo)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 select-none";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-ink shadow-[0_8px_30px_-8px_rgb(245_181_27/0.55)] hover:bg-gold-soft hover:shadow-[0_12px_40px_-8px_rgb(245_181_27/0.7)]",
  outline: "border border-white/25 text-white hover:border-gold hover:text-gold",
  ghost: "text-white hover:text-gold",
  dark: "bg-ink text-white hover:bg-char-2",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.82rem]",
  md: "h-12 px-6 text-[0.9rem]",
  lg: "h-14 px-8 text-[0.95rem]",
};

/** Animated sheen sweep used on gold buttons */
const Sheen = () => (
  <span
    aria-hidden
    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
  />
);

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function ButtonLink({
  href,
  variant = "gold",
  size = "md",
  className = "",
  children,
  external,
  ...rest
}: Common & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "className">) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const isExternal = external ?? /^https?:\/\//.test(href);
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {variant === "gold" && <Sheen />}
        <span className="relative inline-flex items-center gap-2.5">{children}</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {variant === "gold" && <Sheen />}
      <span className="relative inline-flex items-center gap-2.5">{children}</span>
    </Link>
  );
}

export function Button({
  variant = "gold",
  size = "md",
  className = "",
  children,
  ...rest
}: Common & Omit<ComponentProps<"button">, "className">) {
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {variant === "gold" && <Sheen />}
      <span className="relative inline-flex items-center gap-2.5">{children}</span>
    </button>
  );
}
