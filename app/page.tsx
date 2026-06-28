import { UploadCloud, ShieldAlert, BadgeCheck, Scale, ArrowRight, FileText, MessageSquareQuote } from "lucide-react";
import ContractsWidget from "@/components/ContractsWidget";

const riskItems = [
  {
    title: "Late delivery penalty",
    severity: "High",
    detail: "Penalty kicks in after a 2-day delay and is charged per quintal, which can compound fast."
  },
  {
    title: "Quality rejection clause",
    severity: "Medium",
    detail: "Buyer can reject produce using vague grading language without an independent check."
  },
  {
    title: "Unilateral price revision",
    severity: "High",
    detail: "The buyer can change price terms if market conditions shift, but the farmer cannot."
  }
];

const suggestions = [
  "Ask for a clear grace period before any penalty applies.",
  "Request a neutral inspection step for quality disputes.",
  "Lock in a minimum floor price tied to the mandi benchmark.",
  "Limit cancellation rights so both sides carry equal risk."
];

const marketData = [
  { crop: "Wheat", contract: "2,180", mandi: "2,320", fair: "2,260" },
  { crop: "Tomato", contract: "1,260", mandi: "1,410", fair: "1,365" },
  { crop: "Chilli", contract: "8,900", mandi: "9,420", fair: "9,150" }
];

export default function Page() {
  return (
    <main className="min-h-screen text-slate-900">
      <section className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
        <header className="glass rounded-3xl border border-slate-200/70 px-5 py-4 shadow-soft">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sahmati-700">Sahmati</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight lg:text-4xl">Harvest Contract Risk Intelligence</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Upload a crop purchase agreement, understand hidden risks in plain language, compare the price
                against market rates, and see the exact clauses to negotiate before signing.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="inline-flex items-center gap-2 rounded-2xl bg-sahmati-700 px-4 py-3 text-sm font-medium text-white shadow-soft">
                <UploadCloud size={18} />
                Upload contract
              </button>
              <button className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700">
                <MessageSquareQuote size={18} />
                Ask for review
              </button>
            </div>
          </div>
        </header>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.95fr]">
          <section className="glass rounded-3xl border border-slate-200/70 p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Contract analysis workspace</h2>
                <p className="mt-1 text-sm text-slate-600">PDF upload, extracted terms, and AI explanation stream.</p>
              </div>
              <span className="rounded-full bg-sahmati-100 px-3 py-1 text-xs font-semibold text-sahmati-800">
                OpenAI GPT powered
              </span>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-5">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-sahmati-100 text-sahmati-800">
                    <FileText size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Drop contract PDF here</p>
                    <p className="text-xs text-slate-500">Supports buyer agreements, exporter terms, and cooperative contracts.</p>
                  </div>
                </div>
                <div className="mt-5 rounded-2xl bg-slate-950 px-4 py-4 text-sm text-slate-100">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Example summary</p>
                  <p className="mt-2 leading-6">
                    The buyer can delay payment for 21 days, deduct transport losses, and lower the final price if
                    produce grading is disputed.
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                {riskItems.map((item) => (
                  <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        item.severity === "High"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-amber-100 text-amber-700"
                      }`}>{item.severity}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <aside className="grid gap-6">
            <section className="glass rounded-3xl border border-slate-200/70 p-5 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-100 text-emerald-800">
                  <Scale size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Price fairness</h2>
                  <p className="text-sm text-slate-600">Contract vs mandi vs fair reference.</p>
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Crop</th>
                      <th className="px-4 py-3 font-medium">Contract</th>
                      <th className="px-4 py-3 font-medium">Mandi</th>
                      <th className="px-4 py-3 font-medium">Fair</th>
                    </tr>
                  </thead>
                  <tbody>
                    {marketData.map((row) => (
                      <tr key={row.crop} className="border-t border-slate-100">
                        <td className="px-4 py-3 font-medium">{row.crop}</td>
                        <td className="px-4 py-3 text-rose-600">{row.contract}</td>
                        <td className="px-4 py-3">{row.mandi}</td>
                        <td className="px-4 py-3 text-emerald-700">{row.fair}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="glass rounded-3xl border border-slate-200/70 p-5 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-100 text-amber-700">
                  <ShieldAlert size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Negotiation suggestions</h2>
                  <p className="text-sm text-slate-600">Clear changes to ask for before signing.</p>
                </div>
              </div>

              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                {suggestions.map((item) => (
                  <li key={item} className="flex gap-3 rounded-2xl bg-white/80 p-3">
                    <BadgeCheck className="mt-0.5 shrink-0 text-emerald-600" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sahmati-800">
                View clause guidance
                <ArrowRight size={16} />
              </button>
            </section>
          </aside>
        </div>

        <section className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="glass rounded-3xl border border-slate-200/70 p-5 shadow-soft">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">AI explanation</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              The contract language says the buyer may deduct “reasonable losses” during transport. That phrase is too
              broad. Farmers should ask for a fixed percentage cap or a shared inspection process.
            </p>
          </div>
          <div className="glass rounded-3xl border border-slate-200/70 p-5 shadow-soft">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Risk score</p>
            <div className="mt-3 flex items-end gap-3">
              <span className="text-5xl font-semibold text-rose-600">72</span>
              <span className="pb-1 text-sm text-slate-500">Medium-high contract risk</span>
            </div>
          </div>
          <div className="glass rounded-3xl border border-slate-200/70 p-5 shadow-soft">
            <ContractsWidget />
          </div>
        </section>
      </section>
    </main>
  );
}

