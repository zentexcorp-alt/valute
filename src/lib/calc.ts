import { LineItem } from "./types";

export function lineTotal(item: LineItem): number {
  return Math.max(0, item.qty) * Math.max(0, item.unitPrice);
}

export function subtotal(items: LineItem[]): number {
  return items.reduce((s, it) => s + lineTotal(it), 0);
}

export function totals(items: LineItem[], taxRatePct: number, discount: number, depositPct: number) {
  const sub = subtotal(items);
  const disc = Math.min(Math.max(0, discount), sub);
  const taxable = sub - disc;
  const tax = taxable * (Math.max(0, taxRatePct) / 100);
  const total = taxable + tax;
  const deposit = total * (Math.min(Math.max(0, depositPct), 100) / 100);
  return { sub, disc, tax, total, deposit, balance: total - deposit };
}

export function money(n: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}
