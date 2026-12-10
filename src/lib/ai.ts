import { LineItem } from "./types";

function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

const KEYWORDS: { re: RegExp; desc: string; price: number }[] = [
  { re: /install|replacement|new unit/i, desc: "HVAC unit installation / replacement labor", price: 2800 },
  { re: /furnace/i, desc: "Furnace unit & materials", price: 2200 },
  { re: /ac|air condition|condenser/i, desc: "AC condenser / cooling system", price: 2400 },
  { re: /duct/i, desc: "Ductwork modification / sealing", price: 650 },
  { re: /thermostat/i, desc: "Smart thermostat (supply & install)", price: 320 },
  { re: /refrigerant|freon|recharge/i, desc: "Refrigerant recharge & leak check", price: 380 },
  { re: /tune.?up|maintenance|service/i, desc: "Seasonal tune-up & inspection", price: 149 },
  { re: /coil|clean/i, desc: "Coil cleaning & drain line service", price: 225 },
  { re: /filter/i, desc: "Filter replacement", price: 65 },
  { re: /repair|fix|diagnos/i, desc: "Diagnostic & repair labor", price: 180 },
  { re: /electrical|wiring/i, desc: "Electrical / wiring work", price: 240 },
  { re: /permit/i, desc: "Permit & disposal fees", price: 150 },
];

function fallbackDraft(notes: string): LineItem[] {
  const items: LineItem[] = [];
  for (const k of KEYWORDS) {
    if (k.re.test(notes)) items.push({ id: uid(), description: k.desc, qty: 1, unitPrice: k.price });
  }
  if (items.length === 0) {
    items.push({ id: uid(), description: "Labor", qty: 1, unitPrice: 150 });
    items.push({ id: uid(), description: "Materials & parts", qty: 1, unitPrice: 250 });
  }
  return items.slice(0, 8);
}

export async function draftFromNotes(notes: string): Promise<{ items: LineItem[]; source: "ai" | "template" }> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return { items: fallbackDraft(notes), source: "template" };
  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You create contractor quote line items from job notes. Return JSON: {\"items\":[{\"description\":string,\"qty\":number,\"unitPrice\":number}]}. Use realistic USD prices. 3-8 items. No extra keys.",
          },
          { role: "user", content: notes },
        ],
      }),
    });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    const content = data.choices?.[0]?.message?.content || "{}";
    const parsed = JSON.parse(content);
    const items: LineItem[] = (parsed.items || []).map((it: any) => ({
      id: uid(),
      description: String(it.description || "Line item").slice(0, 120),
      qty: Math.max(1, Number(it.qty) || 1),
      unitPrice: Math.max(0, Number(it.unitPrice) || 0),
    }));
    return { items: items.length ? items : fallbackDraft(notes), source: "ai" };
  } catch (e) {
    console.error("[ai:fallback]", e);
    return { items: fallbackDraft(notes), source: "template" };
  }
}
