import { NextResponse } from "next/server";
import { emailConfigured, sendEnquiryEmail } from "@/lib/email";
import { formSchemas, toLabelled, validate, type FormKind } from "@/lib/forms";

export const runtime = "nodejs";

// Light in-memory throttle (per server instance) to deter abuse.
const hits = new Map<string, number[]>();
function throttled(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

export async function POST(req: Request) {
  let body: { kind?: string; data?: Record<string, unknown>; website?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request", message: "Invalid request." }, { status: 400 });
  }

  const kind = body.kind as FormKind;
  if (!kind || !(kind in formSchemas)) {
    return NextResponse.json({ ok: false, code: "bad_request", message: "Unknown form." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "website" field. Reject without sending.
  if (body.website) {
    return NextResponse.json({ ok: false, code: "rejected", message: "Submission rejected." }, { status: 400 });
  }

  const data: Record<string, string> = {};
  for (const f of formSchemas[kind].fields) {
    const v = body.data?.[f.name];
    data[f.name] = typeof v === "string" ? v.slice(0, 4000) : "";
  }

  const errors = validate(kind, data);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, code: "invalid", errors, message: "Please correct the highlighted fields." }, { status: 422 });
  }

  if (!emailConfigured()) {
    return NextResponse.json(
      { ok: false, code: "not_configured", message: "Online form delivery is not set up yet." },
      { status: 503 },
    );
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) {
    return NextResponse.json({ ok: false, code: "rate_limited", message: "Too many submissions. Please try again later." }, { status: 429 });
  }

  const title = formSchemas[kind].title;
  const who = data.fullName || data.customerName || data.businessName || "Website visitor";
  try {
    const id = await sendEnquiryEmail({
      subject: `${title} — ${who}`,
      title,
      fields: toLabelled(kind, data),
      replyTo: data.email || undefined,
    });
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("[enquiry] email delivery failed:", err);
    return NextResponse.json(
      { ok: false, code: "delivery_failed", message: "We couldn't send your enquiry right now." },
      { status: 502 },
    );
  }
}
