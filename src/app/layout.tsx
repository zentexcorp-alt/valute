import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuoteDeposit - HVAC Quotes to Deposits",
  description: "Turn job notes into signed quotes with deposits, fast.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
