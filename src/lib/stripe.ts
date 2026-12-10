export async function createDepositCheckout(opts: {
  quoteId: string;
  quoteNumber: string;
  amountCents: number;
  customerEmail: string;
  origin: string;
}): Promise<{ url: string; mock: boolean }> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    // Mock: send to local success handler so the flow is testable without Stripe.
    const url = `${opts.origin}/api/quotes/${opts.quoteId}/pay?mock=1&amount=${opts.amountCents}`;
    return { url, mock: true };
  }
  const body = new URLSearchParams();
  body.set("mode", "payment");
  body.set("success_url", `${opts.origin}/q/${opts.quoteId}?paid=1`);
  body.set("cancel_url", `${opts.origin}/q/${opts.quoteId}?canceled=1`);
  body.set("customer_email", opts.customerEmail);
  body.set("line_items[0][price_data][currency]", "usd");
  body.set("line_items[0][price_data][product_data][name]", `Deposit for Quote ${opts.quoteNumber}`);
  body.set("line_items[0][price_data][unit_amount]", String(Math.round(opts.amountCents)));
  body.set("line_items[0][quantity]", "1");
  body.set("metadata[quoteId]", opts.quoteId);
  body.set("metadata[type]", "deposit");

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) throw new Error(`Stripe error: ${res.status} ${await res.text()}`);
  const data = await res.json();
  return { url: data.url, mock: false };
}
