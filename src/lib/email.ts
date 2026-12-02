import "server-only";

/**
 * Email delivery via Resend (https://resend.com).
 * Required environment variables (server-side only):
 *   RESEND_API_KEY      – API key from the Resend dashboard
 *   ENQUIRY_TO_EMAIL    – inbox that receives enquiries (comma-separate for several)
 *   ENQUIRY_FROM_EMAIL  – verified sender, e.g. "3Star Cables Website <website@yourdomain.com>"
 */
export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL && process.env.ENQUIRY_FROM_EMAIL);
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendEnquiryEmail(opts: { subject: string; title: string; fields: Record<string, string>; replyTo?: string }) {
  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY);

  const rows = Object.entries(opts.fields)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;border-bottom:1px solid #eee;color:#666;font:13px Arial;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:10px 14px;border-bottom:1px solid #eee;color:#111;font:14px Arial;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");

  const html = `<div style="max-width:620px;margin:0 auto;border:1px solid #eee;border-radius:10px;overflow:hidden">
  <div style="background:#080A0E;padding:20px 24px"><span style="color:#F5B51B;font:bold 12px Arial;letter-spacing:3px">★★★ 3STAR CABLES</span>
  <div style="color:#fff;font:bold 20px Arial;margin-top:6px">${esc(opts.title)}</div></div>
  <table style="width:100%;border-collapse:collapse">${rows}</table>
  <div style="padding:14px 24px;color:#999;font:12px Arial">Sent from the 3Star Cables website.</div></div>`;

  const text = [opts.title, "", ...Object.entries(opts.fields).map(([k, v]) => `${k}: ${v}`)].join("\n");

  const { data, error } = await resend.emails.send({
    from: process.env.ENQUIRY_FROM_EMAIL!,
    to: process.env.ENQUIRY_TO_EMAIL!.split(",").map((s) => s.trim()),
    subject: opts.subject,
    html,
    text,
    ...(opts.replyTo ? { replyTo: opts.replyTo } : {}),
  });

  if (error || !data?.id) {
    throw new Error(error?.message ?? "Email provider did not confirm delivery");
  }
  return data.id;
}
