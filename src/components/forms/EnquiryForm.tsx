"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Loader2, Send } from "lucide-react";
import { formSchemas, toLabelled, validate, type FieldDef, type FormKind } from "@/lib/forms";
import { formatWhatsAppForm, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

type Status =
  | { s: "idle" }
  | { s: "sending" }
  | { s: "sent" }
  | { s: "whatsapp" }
  | { s: "error"; code: string; message: string };

type Props = {
  kind: FormKind;
  /** Whether server-side email delivery is configured (decided on the server). */
  emailEnabled: boolean;
  initial?: Record<string, string>;
  submitLabel?: string;
};

export function EnquiryForm({ kind, emailEnabled, initial = {}, submitLabel = "Send Enquiry" }: Props) {
  const schema = formSchemas[kind];
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(schema.fields.map((f) => [f.name, initial[f.name] ?? ""])),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>({ s: "idle" });
  const [honey, setHoney] = useState("");

  const waAvailable = whatsappUrl("x") !== null;

  const update = (name: string, v: string) => {
    const next = { ...values, [name]: v };
    setValues(next);
    if (touched[name] || errors[name]) {
      const e = validate(kind, next);
      setErrors((prev) => ({ ...prev, [name]: e[name] ?? "" }));
    }
  };

  const blur = (name: string) => {
    setTouched((t) => ({ ...t, [name]: true }));
    const e = validate(kind, values);
    setErrors((prev) => ({ ...prev, [name]: e[name] ?? "" }));
  };

  const runValidation = () => {
    const e = validate(kind, values);
    setErrors(e);
    setTouched(Object.fromEntries(schema.fields.map((f) => [f.name, true])));
    if (Object.keys(e).length) {
      const first = schema.fields.find((f) => e[f.name]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return false;
    }
    return true;
  };

  const openWhatsApp = () => {
    const url = whatsappUrl(formatWhatsAppForm(`${schema.title} — 3Star Cables website`, toLabelled(kind, values)));
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus({ s: "whatsapp" });
  };

  const submitEmail = async () => {
    setStatus({ s: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, data: values, website: honey }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus({ s: "sent" });
        return;
      }
      if (json.code === "invalid" && json.errors) setErrors(json.errors);
      setStatus({ s: "error", code: json.code ?? "unknown", message: json.message ?? "Something went wrong." });
    } catch {
      setStatus({ s: "error", code: "network", message: "Network error — check your connection and try again." });
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status.s === "sending") return;
    if (!runValidation()) return;
    if (emailEnabled) await submitEmail();
    else openWhatsApp();
  };

  const reset = () => {
    setValues(Object.fromEntries(schema.fields.map((f) => [f.name, ""])));
    setErrors({});
    setTouched({});
    setStatus({ s: "idle" });
  };

  if (status.s === "sent" || status.s === "whatsapp") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="rounded-2xl border border-gold/30 bg-gold/[0.06] p-8 text-center sm:p-12"
      >
        {status.s === "sent" ? (
          <CheckCircle2 className="mx-auto h-12 w-12 text-gold" strokeWidth={1.5} />
        ) : (
          <WhatsAppIcon className="mx-auto h-12 w-12 text-[#1FAF54]" />
        )}
        <h3 className="display mt-6 text-2xl sm:text-3xl">{status.s === "sent" ? "Enquiry sent" : "Almost done"}</h3>
        <p className="mx-auto mt-3 max-w-md text-white/70">
          {status.s === "sent"
            ? "Thank you — your enquiry has been delivered to the 3Star Cables team. We will get back to you shortly."
            : "WhatsApp has opened with your enquiry already typed. Tap send in WhatsApp to deliver it to our team."}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {status.s === "whatsapp" && (
            <button
              type="button"
              onClick={openWhatsApp}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1FAF54] px-6 text-sm font-semibold text-white"
            >
              <WhatsAppIcon className="h-4 w-4" /> Open WhatsApp again
            </button>
          )}
          <button
            type="button"
            onClick={reset}
            className="h-12 rounded-full border border-white/20 px-6 text-sm font-semibold hover:border-gold hover:text-gold"
          >
            Send another enquiry
          </button>
        </div>
      </motion.div>
    );
  }

  const sending = status.s === "sending";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby={`${uid}-note`}>
      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} name="website" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {schema.fields.map((f) => (
          <Field
            key={f.name}
            f={f}
            id={`${uid}-${f.name}`}
            value={values[f.name]}
            error={touched[f.name] ? errors[f.name] : undefined}
            onChange={(v) => update(f.name, v)}
            onBlur={() => blur(f.name)}
            disabled={sending}
          />
        ))}
      </div>

      <AnimatePresence>
        {status.s === "error" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="overflow-hidden"
          >
            <div className="flex gap-3 rounded-xl border border-[#f26b5b]/40 bg-[#f26b5b]/10 p-4 text-sm">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#f26b5b]" />
              <div>
                <p className="font-semibold text-white">Your enquiry was not sent.</p>
                <p className="mt-1 text-white/70">
                  {status.message}
                  {waAvailable && status.code !== "invalid" && " You can send it on WhatsApp instead."}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {emailEnabled ? (
          <button
            type="submit"
            disabled={sending}
            className="group relative inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-gold px-8 font-semibold text-ink shadow-[0_8px_30px_-8px_rgb(245_181_27/0.55)] transition-all hover:bg-gold-soft active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
          >
            {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-4 w-4" />}
            {sending ? "Sending…" : submitLabel}
          </button>
        ) : (
          waAvailable && (
            <button
              type="submit"
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#1FAF54] px-8 font-semibold text-white transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-5 w-5" /> Send via WhatsApp
            </button>
          )
        )}
        {emailEnabled && waAvailable && (
          <button
            type="button"
            disabled={sending}
            onClick={() => runValidation() && openWhatsApp()}
            className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 text-sm font-semibold text-white transition-colors hover:border-[#1FAF54] hover:text-[#1FAF54]"
          >
            <WhatsAppIcon className="h-4 w-4" /> Send via WhatsApp instead
          </button>
        )}
      </div>

      <p id={`${uid}-note`} className="text-xs leading-relaxed text-white/45">
        {emailEnabled
          ? "Fields marked * are required. Your details are used only to respond to this enquiry."
          : waAvailable
            ? "Fields marked * are required. Your enquiry will open in WhatsApp, ready to send to our team."
            : "Online enquiries are being set up. Please check back soon."}
      </p>
    </form>
  );
}

function Field({
  f,
  id,
  value,
  error,
  onChange,
  onBlur,
  disabled,
}: {
  f: FieldDef;
  id: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  disabled?: boolean;
}) {
  const common = {
    id,
    name: f.name,
    value,
    disabled,
    onBlur,
    required: f.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-err` : undefined,
    className: "field",
  } as const;

  return (
    <div className={f.wide || f.type === "textarea" ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white/85">
        {f.label}
        {f.required && <span className="ml-0.5 text-gold">*</span>}
      </label>
      {f.type === "select" ? (
        <select {...common} onChange={(e) => onChange(e.target.value)}>
          <option value="" disabled>
            Select…
          </option>
          {f.options!.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : f.type === "textarea" ? (
        <textarea {...common} rows={5} maxLength={f.maxLength} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input
          {...common}
          type={f.type}
          inputMode={f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
          autoComplete={f.autoComplete}
          maxLength={f.maxLength}
          placeholder={f.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-err`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-xs text-[#f8897c]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
