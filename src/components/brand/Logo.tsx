/**
 * TEMPORARY 3STAR CABLES LOGO TREATMENT
 * ─────────────────────────────────────
 * Built from the brand elements in the brief (three golden stars, a stylised
 * "3", bold white STAR wordmark, golden CABLES line). Replace with the official
 * artwork when available: export it as /public/brand/logo.svg and swap the
 * <svg> below for <Image src="/brand/logo.svg" … />.
 */

type Props = {
  className?: string;
  /** "full" shows the CABLES line, "compact" is the mark + STAR only */
  variant?: "full" | "compact";
  title?: string;
};

function Star({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return <polygon points={pts.join(" ")} />;
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g fill="#F5B51B">
        <Star cx={17} cy={11} r={6} />
        <Star cx={32} cy={7} r={7} />
        <Star cx={47} cy={11} r={6} />
      </g>
      {/* Stylised 3 */}
      <path
        fill="#F5B51B"
        d="M15 21h31c3.6 0 5.5 2 5.5 5.2v3.3c0 2.3-1 3.9-2.9 4.8 2.2.8 3.4 2.6 3.4 5.1v4.3c0 4.2-2.4 6.3-6.6 6.3H15l2.6-7.6h21.6c1.1 0 1.6-.5 1.6-1.6v-1.5c0-1.1-.5-1.6-1.6-1.6H24.4l2.4-7.1h12.3c1.1 0 1.6-.5 1.6-1.6v-.8c0-1-.5-1.5-1.6-1.5H15z"
      />
    </svg>
  );
}

export function Logo({ className, variant = "full", title = "3Star Cables" }: Props) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className="font-[family-name:var(--font-display)] text-[1.35rem] font-black tracking-[0.02em] text-white"
          style={{ fontStretch: "125%" }}
        >
          STAR
        </span>
        {variant === "full" && (
          <span
            className="mt-1 font-[family-name:var(--font-display)] text-[0.56rem] font-bold tracking-[0.42em] text-gold"
            style={{ fontStretch: "112%" }}
          >
            CABLES
          </span>
        )}
      </span>
      <span className="sr-only">{title}</span>
    </span>
  );
}
