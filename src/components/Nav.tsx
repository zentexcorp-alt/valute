import Link from "next/link";

export default function Nav() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-teal-700 text-white grid place-items-center font-bold text-sm">QD</div>
          <span className="font-bold text-teal-900">QuoteDeposit</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/dashboard" className="text-gray-700 hover:text-teal-700">Dashboard</Link>
          <Link href="/dashboard/quotes/new" className="btn-primary">+ New quote</Link>
        </nav>
      </div>
    </header>
  );
}
