import Link from "next/link";
import { ArrowLeft, LayoutDashboard, ShieldCheck, WalletCards } from "lucide-react";

const entries = [
  {
    title: "Investor Dashboard",
    text: "Portfolio summary, pool marketplace, claimable yield, reports, and risk disclosures.",
    icon: WalletCards,
  },
  {
    title: "Partner Portal",
    text: "Asset submission, document upload, telemetry setup, and funding application status.",
    icon: LayoutDashboard,
  },
  {
    title: "Admin Console",
    text: "Partner verification, pool creation, settlement review, and treasury controls.",
    icon: ShieldCheck,
  },
];

export default function AppEntryPage() {
  return (
    <main className="min-h-screen bg-[#f7fffb] px-5 py-8 text-[#111827] md:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800">
          <ArrowLeft size={16} /> Back to landing
        </Link>

        <section className="mt-20 max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">Launch App</p>
          <h1 className="mt-5 text-balance text-5xl font-semibold leading-tight md:text-7xl">
            Nemesis app shell comes next.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            This entry point is reserved for the role-based app: investor, partner, and admin.
            The first implementation will use mock data before backend and Solana integration.
          </p>
        </section>

        <section className="mt-12 grid gap-5 md:grid-cols-3">
          {entries.map((entry) => (
            <article key={entry.title} className="rounded-3xl border border-slate-950/5 bg-white p-6 shadow-sm">
              <entry.icon className="text-teal-700" />
              <h2 className="mt-8 text-2xl font-semibold">{entry.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{entry.text}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
