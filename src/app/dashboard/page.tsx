import Link from "next/link";
import Nav from "@/components/Nav";
import StatusBadge from "@/components/StatusBadge";
import { listQuotes } from "@/lib/store";
import { totals, money } from "@/lib/calc";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const quotes = await listQuotes();
  const revenue = quotes.filter(q => q.status === "paid").reduce((s, q) => s + totals(q.items, q.taxRatePct, q.discount, q.depositPct).total, 0);
  const deposits = quotes.filter(q => q.status === "paid").reduce((s, q) => s + totals(q.items, q.taxRatePct, q.discount, q.depositPct).deposit, 0);
  const open = quotes.filter(q => ["sent", "viewed"].includes(q.status)).length;

  return (
    <main>
      <Nav />
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-gray-500 text-sm">Track your quotes and deposits.</p>
          </div>
          <Link href="/dashboard/quotes/new" className="btn-primary">+ New quote</Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            ["Total quotes", String(quotes.length)],
            ["Open (sent/viewed)", String(open)],
            ["Deposits collected", money(deposits)],
            ["Booked revenue", money(revenue)],
          ].map(([l, v]) => (
            <div key={l} className="card p-4">
              <p className="text-xs text-gray-500 uppercase tracking-wide">{l}</p>
              <p className="text-2xl font-bold mt-1">{v}</p>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <h2 className="font-semibold">Recent quotes</h2>
          </div>
          {quotes.length === 0 ? (
            <div className="p-10 text-center text-gray-500">
              <p className="mb-3">No quotes yet.</p>
              <Link href="/dashboard/quotes/new" className="btn-primary">Create your first quote</Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="text-left px-5 py-3 font-medium">Quote</th>
                    <th className="text-left px-5 py-3 font-medium">Customer</th>
                    <th className="text-left px-5 py-3 font-medium">Status</th>
                    <th className="text-right px-5 py-3 font-medium">Total</th>
                    <th className="text-right px-5 py-3 font-medium">Deposit</th>
                    <th className="text-right px-5 py-3 font-medium">Created</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {quotes.map((q) => {
                    const t = totals(q.items, q.taxRatePct, q.discount, q.depositPct);
                    return (
                      <tr key={q.id} className="hover:bg-gray-50">
                        <td className="px-5 py-3">
                          <Link href={`/dashboard/quotes/${q.id}`} className="text-teal-700 font-medium hover:underline">
                            {q.number}
                          </Link>
                          <div className="text-xs text-gray-500">{q.jobTitle}</div>
                        </td>
                        <td className="px-5 py-3">
                          <div>{q.customer.name || "—"}</div>
                          <div className="text-xs text-gray-500">{q.customer.address}</div>
                        </td>
                        <td className="px-5 py-3"><StatusBadge status={q.status} /></td>
                        <td className="px-5 py-3 text-right font-medium">{money(t.total)}</td>
                        <td className="px-5 py-3 text-right text-gray-600">{money(t.deposit)}</td>
                        <td className="px-5 py-3 text-right text-gray-500">{new Date(q.createdAt).toLocaleDateString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
