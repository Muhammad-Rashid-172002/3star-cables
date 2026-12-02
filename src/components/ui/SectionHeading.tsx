import { Reveal } from "./Reveal";

type Props = {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export function SectionHeading({ index, eyebrow, title, intro, align = "left", tone = "dark", className = "" }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`eyebrow flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        {index && <span className={tone === "light" ? "text-ink/40" : "text-white/35"}>{index}</span>}
        <span className="h-px w-8 bg-gold" aria-hidden />
        <span className={tone === "light" ? "text-gold-deep" : ""}>{eyebrow}</span>
      </p>
      <h2
        className={`display mt-5 text-[2rem] sm:text-[2.6rem] lg:text-[3.1rem] ${tone === "light" ? "text-ink" : "text-white"}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${tone === "light" ? "text-ink/65" : "text-mute"}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
