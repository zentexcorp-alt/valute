export type LineItem = { id: string; description: string; qty: number; unitPrice: number };
export type QuoteStatus = "draft" | "sent" | "viewed" | "accepted" | "paid";

export type Customer = {
  name: string;
  email: string;
  phone: string;
  address: string;
};

export type Settings = {
  companyName: string;
  companyEmail: string;
  companyPhone: string;
  logoText: string;
  defaultDepositPct: number;
  taxRatePct: number;
  terms: string;
};

export type Quote = {
  id: string;
  number: string;
  status: QuoteStatus;
  createdAt: string;
  updatedAt: string;
  customer: Customer;
  jobTitle: string;
  notes: string;
  items: LineItem[];
  depositPct: number;
  taxRatePct: number;
  discount: number;
  signatureName?: string;
  signedAt?: string;
  depositPaidAt?: string;
  depositAmountCents?: number;
};
