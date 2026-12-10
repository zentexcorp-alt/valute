import Link from "next/link";

export default function Home() {
  return (
    <main>
      <header className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-teal-700 text-white grid place-items-center font-bold">QD</div>
            <span className="text-xl font-bold text-teal-900">QuoteDeposit</span>
            <span className="ml-2 text-xs font-medium text-teal-700 bg-teal-50 px-2 py-1 rounded-full">for HVAC pros</span>
          </div>
          <Link href="/dashboard" className="btn-primary">Open the app</Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-teal-700 font-semibold mb-3">Built for 1–10 person HVAC teams</p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900">
            Turn job notes into a <span className="text-teal-700">signed quote + deposit</span> in 5 minutes.
          </h1>
          <p className="mt-5 text-lg text-gray-600">
            Stop losing jobs to slow quotes. Draft from your notes, send a branded link, get e-signed, and collect a deposit — all in one place.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/dashboard" className="btn-primary text-base px-6 py-3">Start free trial</Link>
            <a href="#how" className="btn-secondary text-base px-6 py-3">See how it works</a>
          </div>
          <p className="mt-4 text-sm text-gray-500">$29/mo solo · $79/mo team · 14-day free trial · no card required</p>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-gray-500">QUOTE #Q-1042</p>
              <p className="font-bold text-lg">AC replacement + thermostat</p>
              <p className="text-sm text-gray-500">Jane Miller · 42 Oak St</p>
            </div>
            <span className="badge bg-green-100 text-green-800">Accepted</span>
          </div>
          <div className="border rounded-lg divide-y text-sm">
            <div className="flex justify-between p-3"><span>AC condenser & cooling system</span><span>$2,400.00</span></div>
            <div className="flex justify-between p-3"><span>Installation labor</span><span>$1,800.00</span></div>
            <div className="flex justify-between p-3"><span>Smart thermostat (supply & install)</span><span>$320.00</span></div>
          </div>
          <div className="mt-4 space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Total</span><span className="font-bold text-lg">$4,904.70</span></div>
            <div className="flex justify-between text-teal-700 font-semibold"><span>Deposit (30%) — PAID</span><span>$1,471.41</span></div>
          </div>
          <div className="mt-4 p-3 bg-green-50 rounded-lg text-sm text-green-800">✓ Signed by Jane Miller · Deposit received</div>
        </div>
      </section>

      <section id="how" className="bg-white border-y">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold text-center mb-10">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              ["1. Draft from notes", "Type what the job needs. AI drafts line items and pricing you can edit."],
              ["2. Send a link", "Your customer gets a branded quote page — no app to install."],
              ["3. Sign & collect deposit", "They e-sign and pay the deposit by card. You get notified instantly."],
            ].map(([t, d]) => (
              <div key={t} className="p-5">
                <h3 className="font-semibold text-lg text-teal-800 mb-2">{t}</h3>
                <p className="text-gray-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-3 gap-6">
        {[
          ["Win jobs faster", "Be the first quote in their inbox. Speed wins."],
          ["No more no-shows", "A deposit locks the job on the calendar."],
          ["Look professional", "Branded quotes with clear pricing build trust."],
        ].map(([t, d]) => (
          <div key={t} className="card p-6">
            <h3 className="font-semibold text-lg mb-2">{t}</h3>
            <p className="text-gray-600 text-sm">{d}</p>
          </div>
        ))}
      </section>

      <footer className="border-t py-8 text-center text-sm text-gray-500">
        © 2026 QuoteDeposit. Built for HVAC contractors.
      </footer>
    </main>
  );
}
