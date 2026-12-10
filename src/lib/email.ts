import { Quote } from "./types";
import { totals, money } from "./calc";

function baseUrl(): string {
  return process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
}

export async function sendQuoteEmail(quote: Quote): Promise<{ sent: boolean; reason?: string }> {
  const to = quote.customer.email;
  const link = `${baseUrl()}/q/${quote.id}`;
  const t = totals(quote.items, quote.taxRatePct, quote.discount, quote.depositPct);
  const subject = `Quote ${quote.number} from ${process.env.COMPANY_NAME_FALLBACK || "your contractor"} - ${money(t.total)}`;
  const html = `<div style="font-family:Arial,sans-serif;line-height:1.5">
    <h2>Quote ${quote.number}: ${quote.jobTitle}</h2>
    <p>Hi ${quote.customer.name || "there"},</p>
    <p>Your quote is ready. Total: <b>${money(t.total)}</b> (deposit ${quote.depositPct}%: <b>${money(t.deposit)}</b>).</p>
    <p><a href="${link}" style="background:#0f766e;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">View quote, sign & pay deposit</a></p>
    <p style="color:#666;font-size:12px">Or open: ${link}</p>
  </div>`;

  const key = process.env.RESEND_API_KEY;
  const from = process.env.FROM_EMAIL;
  if (!key || !from) {
    console.log("[email:mock] to=", to, "subject=", subject, "link=", link);
    return { sent: false, reason: "RESEND_API_KEY/FROM_EMAIL not set; logged to console (mock send)." };
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, html }),
  });
  if (!res.ok) {
    const msg = await res.text();
    console.error("[email:error]", msg);
    return { sent: false, reason: `Email provider error: ${res.status}` };
  }
  return { sent: true };
}
