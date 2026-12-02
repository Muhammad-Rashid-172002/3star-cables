import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappHref, whatsappUrl } from "@/lib/whatsapp";

type Props = {
  message: string;
  label?: string;
  variant?: "gold" | "outline" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
};

/** WhatsApp button with a prefilled message. Falls back to the contact page if no number is configured. */
export function WhatsAppButton({ message, label = "WhatsApp Us", variant = "gold", size = "md", className }: Props) {
  const configured = whatsappUrl(message) !== null;
  return (
    <ButtonLink
      href={whatsappHref(message)}
      external={configured}
      variant={variant}
      size={size}
      className={className}
      aria-label={configured ? `${label} (opens WhatsApp)` : `${label} — contact page`}
    >
      <WhatsAppIcon className="h-[1.15rem] w-[1.15rem]" />
      {label}
    </ButtonLink>
  );
}
