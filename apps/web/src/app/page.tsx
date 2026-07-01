import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  BatteryCharging,
  Blocks,
  ChartNoAxesCombined,
  CheckCircle2,
  CircleDollarSign,
  Cpu,
  DatabaseZap,
  Factory,
  FileCheck2,
  Gauge,
  Landmark,
  Leaf,
  LockKeyhole,
  Network,
  PlugZap,
  Radar,
  Route,
  ShieldCheck,
  WalletCards,
  Zap,
} from "lucide-react";

const navItems = [
  { label: "Stack", href: "#stack" },
  { label: "Pools", href: "#pools" },
  { label: "Proof", href: "#proof" },
  { label: "Roadmap", href: "#roadmap" },
];

const stackModules = [
  {
    label: "EV Asset Layer",
    description: "Chargers, solar, storage, and mobility fleets producing measurable revenue.",
    icon: PlugZap,
  },
  {
    label: "Proof Telemetry",
    description: "OCPP, vendor APIs, fleet logs, meters, GPS, and operating evidence.",
    icon: Radar,
  },
  {
    label: "Dynamic Asset Twins",
    description: "Compressed NFT records track verified state without becoming investor ownership.",
    icon: Blocks,
  },
  {
    label: "Funding Pools",
    description: "USDC capital forms pool positions represented by fungible SPL LPTs.",
    icon: WalletCards,
  },
  {
    label: "Revenue Oracle",
    description: "Off-chain cashflow becomes reviewed settlement batches before moving on-chain.",
    icon: DatabaseZap,
  },
  {
    label: "USDC Settlement",
    description: "Yield, platform fees, and claims are accounted with transparent settlement events.",
    icon: CircleDollarSign,
  },
];

const poolCards = [
  {
    name: "Jakarta Depot Chargers I",
    type: "Infra Hub EV",
    status: "Funding soon",
    target: "$250,000",
    yield: "14-22%",
    term: "36 months",
    proof: "OCPP 1.6J",
    progress: "68%",
    icon: BatteryCharging,
  },
  {
    name: "Solar for EV Depot Alpha",
    type: "Energy EV",
    status: "Verification",
    target: "$180,000",
    yield: "12-18%",
    term: "48 months",
    proof: "PPA + meter API",
    progress: "34%",
    icon: Leaf,
  },
  {
    name: "Mobility Fleet Batch One",
    type: "Mobility EV",
    status: "Waitlist",
    target: "$120,000",
    yield: "16-26%",
    term: "30 months",
    proof: "Fleet API",
    progress: "21%",
    icon: Route,
  },
];

const proofSteps = [
  "Asset submitted by operator",
  "Documents and telemetry verified",
  "Pool opens for USDC funding",
  "Revenue reconciled off-chain",
  "Oracle batch approved",
  "USDC yield becomes claimable",
];

const roadmap = [
  {
    phase: "01",
    title: "Frontend Landing",
    text: "Public protocol story, modular stack, pool previews, and Launch App entry.",
  },
  {
    phase: "02",
    title: "App Shell",
    text: "Investor dashboard, pool marketplace, partner onboarding, and admin review with mock data.",
  },
  {
    phase: "03",
    title: "Backend API",
    text: "NestJS, PostgreSQL, Redis jobs, off-chain ledger, reports, and role-based access.",
  },
  {
    phase: "04",
    title: "Anchor Integration",
    text: "Asset registry, LPT minting, USDC settlement, oracle batches, and devnet proofs.",
  },
];

const footerGroups = [
  {
    title: "Protocol",
    links: ["Marketplace", "Asset Network", "Yield Tracking", "Governance"],
  },
  {
    title: "Portals",
    links: ["Investor App", "Partner Onboarding", "Admin Console", "Oracle Review"],
  },
  {
    title: "Resources",
    links: ["Whitepaper", "Documentation", "GitHub", "Contracts"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Contact", "Press Kit"],
  },
];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-teal-900/10 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal-800 shadow-sm shadow-teal-900/5">
      <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fffb] text-[#111827]">
      <Navbar />
      <Hero />
      <ProtocolCommandCenter />
      <ModularStack />
      <PoolsPreview />
      <ProofFlow />
      <TokenSystem />
      <DeploymentRoadmap />
      <LandingFooter />
    </main>
  );
}

function Navbar() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 px-4 py-4 md:px-8">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border border-white/80 bg-white/82 px-4 shadow-[0_22px_70px_rgba(7,20,15,0.10)] backdrop-blur-xl md:px-5">
        <a href="#" className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-900/10 bg-white shadow-inner">
            <Image
              src="/brand/nemesis-protocol-logo.png"
              alt="Nemesis Protocol logo"
              width={28}
              height={28}
              priority
            />
          </span>
          <span className="truncate text-lg font-black uppercase tracking-tight text-[#07140f] md:text-2xl">
            Nemesis<span className="text-teal-500">×</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-semibold text-slate-700 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-teal-700">
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="/app"
          className="inline-flex h-11 items-center justify-center rounded-full bg-[#111827] px-5 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(17,24,39,0.18)] transition-transform active:scale-[0.96] md:h-12 md:px-7"
        >
          Launch App
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-screen px-5 pt-32 md:px-8 md:pt-40">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_15%,rgba(185,248,215,0.62),transparent_34%),linear-gradient(120deg,#f8fffb_0%,#effcf8_45%,#d9f5ef_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-[0.33] [background-image:linear-gradient(rgba(7,20,15,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(7,20,15,0.05)_1px,transparent_1px)] [background-size:34px_34px]" />
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="max-w-4xl">
          <p className="mb-10 max-w-md text-lg leading-8 text-slate-700">
            Turns productive EV infrastructure into verified pools of real-world cashflow.
          </p>
          <h1 className="max-w-5xl text-balance break-words text-5xl font-semibold leading-[0.98] tracking-normal text-[#07140f] sm:text-6xl md:text-8xl lg:text-[8.5rem]">
            Tokenized EV Infrastructure
          </h1>
          <p className="mt-10 max-w-2xl text-xl leading-9 text-slate-700">
            Fund charging hubs, energy assets, and mobility fleets through USDC pools,
            verified telemetry, dynamic asset twins, and oracle-reviewed settlement.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="/app"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-[#111827] px-7 font-semibold text-white shadow-[0_18px_40px_rgba(17,24,39,0.18)] transition-transform active:scale-[0.96]"
            >
              Launch App <ArrowRight size={18} />
            </a>
            <a
              href="#pools"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-teal-900/10 bg-[#b9f8d7] px-7 font-semibold text-[#07140f] transition-transform active:scale-[0.96]"
            >
              Preview Pools
            </a>
          </div>
        </div>

        <div className="relative min-h-[520px]">
          <div className="absolute inset-x-0 top-4 rounded-[2rem] border border-white/80 bg-white/50 p-3 shadow-[0_40px_100px_rgba(7,20,15,0.14)] backdrop-blur-xl">
            <div className="rounded-[1.5rem] bg-[#07140f] p-5 text-white">
              <div className="mb-16 flex items-center justify-between">
                <span className="text-sm font-semibold text-teal-100">Protocol Command</span>
                <span className="rounded-full bg-teal-300 px-3 py-1 text-xs font-bold text-[#07140f]">
                  Devnet design
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Verified assets", "128"],
                  ["Energy tracked", "19,649 kWh"],
                  ["Target pools", "$550K"],
                  ["Uptime proof", "97.4%"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
                    <div className="text-sm text-teal-100/80">{label}</div>
                    <div className="mt-3 font-mono text-2xl font-semibold tabular-nums">{value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-teal-300/12 p-4 ring-1 ring-teal-200/20">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-teal-100">
                  <Gauge size={16} /> Oracle batch preview
                </div>
                <pre className="overflow-hidden text-xs leading-6 text-teal-50/85">
{`{
  "assetClass": "infra_hub_ev",
  "proof": "ocpp_meter_values",
  "grossRevenueUsdc": 126.36,
  "settlement": "ready"
}`}
                </pre>
              </div>
            </div>
          </div>
          <div className="absolute bottom-8 left-5 right-8 rounded-3xl border border-teal-900/10 bg-white/78 p-5 shadow-[0_24px_80px_rgba(7,20,15,0.12)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
                  next distribution
                </p>
                <p className="mt-2 text-3xl font-semibold tabular-nums">$12,840</p>
              </div>
              <div className="rounded-full bg-teal-100 p-4 text-teal-700">
                <CircleDollarSign />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProtocolCommandCenter() {
  const stats = [
    { label: "Asset classes", value: "03", icon: Network },
    { label: "Pool surfaces", value: "USDC", icon: Landmark },
    { label: "Asset twin", value: "cNFT", icon: BadgeCheck },
    { label: "Settlement", value: "LPT", icon: WalletCards },
  ];

  return (
    <section className="bg-white px-5 py-24 md:px-8" id="command">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <SectionEyebrow>Protocol command center</SectionEyebrow>
            <h2 className="mt-6 max-w-xl text-balance text-5xl font-semibold leading-tight md:text-6xl">
              Built like financial infrastructure, not a points farm.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-slate-600 lg:justify-self-end">
            Nemesis surfaces pool economics, proof source, asset health, and settlement state
            before users ever deposit. The first build uses static data, then connects to the
            backend ledger and oracle.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-3xl border border-slate-950/5 bg-[#f7fffb] p-6 shadow-sm">
              <stat.icon className="text-teal-600" />
              <div className="mt-8 font-mono text-4xl font-semibold tabular-nums">{stat.value}</div>
              <div className="mt-2 text-sm font-medium text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ModularStack() {
  return (
    <section className="relative bg-[#f7fffb] px-5 py-24 md:px-8" id="stack">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl text-center">
          <SectionEyebrow>Technology</SectionEyebrow>
          <h2 className="mt-6 text-balance text-5xl font-semibold leading-tight md:text-7xl">
            Nemesis modular stack for productive EV infrastructure.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Specialized rails connect real-world assets, telemetry, pool accounting, and USDC
            settlement into one verifiable investment surface.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div className="relative min-h-[560px]">
            <div className="absolute left-1/2 top-4 h-80 w-80 -translate-x-1/2 rotate-45 rounded-[3rem] border border-teal-900/10 bg-white shadow-[0_36px_90px_rgba(7,20,15,0.12)]" />
            <div className="absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rotate-45 rounded-[3rem] border border-teal-900/10 bg-[#b9f8d7]/60 shadow-[0_36px_90px_rgba(20,184,166,0.14)]" />
            <div className="absolute left-1/2 top-44 h-80 w-80 -translate-x-1/2 rotate-45 rounded-[3rem] border border-teal-900/10 bg-white shadow-[0_36px_90px_rgba(7,20,15,0.10)]" />
            <div className="absolute left-1/2 top-[13.5rem] flex h-28 w-28 -translate-x-1/2 items-center justify-center rounded-3xl bg-[#111827] text-teal-200 shadow-[0_24px_60px_rgba(17,24,39,0.24)]">
              <Cpu size={42} />
            </div>
            {["Assets", "Telemetry", "Oracle", "Pools", "USDC", "Apps"].map((label, index) => (
              <span
                key={label}
                className="absolute rounded-full border border-teal-900/10 bg-white/78 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-600 shadow-sm backdrop-blur"
                style={{
                  left: `${index % 2 === 0 ? 4 : 68}%`,
                  top: `${12 + index * 12}%`,
                }}
              >
                {label}
              </span>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stackModules.map((module) => (
              <div
                key={module.label}
                className="group rounded-3xl border border-slate-950/5 bg-white p-6 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-[0_22px_70px_rgba(7,20,15,0.10)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 group-hover:bg-[#b9f8d7]">
                  <module.icon />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{module.label}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{module.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PoolsPreview() {
  return (
    <section className="bg-white px-5 py-24 md:px-8" id="pools">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionEyebrow>Funding pools</SectionEyebrow>
            <h2 className="mt-6 max-w-3xl text-balance text-5xl font-semibold leading-tight md:text-6xl">
              Browse pools like assets, review proof like infrastructure.
            </h2>
          </div>
          <a href="/app" className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#111827] px-6 font-semibold text-white">
            Launch App <ArrowRight size={18} />
          </a>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {poolCards.map((pool) => (
            <article key={pool.name} className="rounded-3xl border border-slate-950/5 bg-[#f7fffb] p-6 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-sm">
                  <pool.icon />
                </div>
                <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800">
                  {pool.status}
                </span>
              </div>
              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{pool.type}</p>
              <h3 className="mt-3 text-2xl font-semibold">{pool.name}</h3>
              <div className="mt-7 grid grid-cols-2 gap-4 text-sm">
                <Metric label="Target" value={pool.target} />
                <Metric label="Yield" value={pool.yield} />
                <Metric label="Term" value={pool.term} />
                <Metric label="Proof" value={pool.proof} />
              </div>
              <div className="mt-7">
                <div className="mb-2 flex justify-between text-sm font-semibold">
                  <span>Funding signal</span>
                  <span>{pool.progress}</span>
                </div>
                <div className="h-2 rounded-full bg-teal-100">
                  <div className="h-2 rounded-full bg-teal-500" style={{ width: pool.progress }} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-slate-500">{label}</div>
      <div className="mt-1 font-semibold text-[#07140f]">{value}</div>
    </div>
  );
}

function ProofFlow() {
  return (
    <section className="bg-[#07140f] px-5 py-24 text-white md:px-8" id="proof">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="inline-flex rounded-full border border-teal-200/20 bg-white/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal-100">
              Proof flow
            </div>
            <h2 className="mt-6 text-balance text-5xl font-semibold leading-tight md:text-6xl">
              Every pool needs a story the ledger can verify.
            </h2>
            <p className="mt-6 text-lg leading-8 text-teal-50/72">
              Raw asset data stays off-chain. Reviewed revenue batches become on-chain settlement
              events, cNFT checkpoints, and claimable USDC.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/7 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.24)]">
            <div className="grid gap-3">
              {proofSteps.map((step, index) => (
                <div key={step} className="flex items-center gap-4 rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#b9f8d7] font-mono text-sm font-bold text-[#07140f]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium text-teal-50">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TokenSystem() {
  const tokens = [
    {
      title: "Dynamic cNFT",
      text: "Asset digital twins for physical infrastructure state. Held by protocol custody, not sold as investor ownership.",
      icon: FileCheck2,
    },
    {
      title: "Pool LPT",
      text: "Fungible SPL position for each funding pool. Minted from USDC deposits and burned on maturity or redemption.",
      icon: ChartNoAxesCombined,
    },
    {
      title: "$NEMESIS",
      text: "Protocol reward and governance layer. Delayed until real pool and settlement loops are proven.",
      icon: Zap,
    },
  ];

  return (
    <section className="bg-white px-5 py-24 md:px-8" id="tokens">
      <div className="mx-auto max-w-7xl">
        <SectionEyebrow>Token system</SectionEyebrow>
        <h2 className="mt-6 max-w-4xl text-balance text-5xl font-semibold leading-tight md:text-6xl">
          Separate asset identity, pool exposure, and protocol rewards.
        </h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {tokens.map((token) => (
            <div key={token.title} className="rounded-3xl border border-slate-950/5 bg-[#f7fffb] p-7">
              <token.icon className="text-teal-700" />
              <h3 className="mt-8 text-2xl font-semibold">{token.title}</h3>
              <p className="mt-4 leading-8 text-slate-600">{token.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DeploymentRoadmap() {
  return (
    <section className="bg-[#f7fffb] px-5 py-24 md:px-8" id="roadmap">
      <div className="mx-auto max-w-7xl">
        <SectionEyebrow>Deployment roadmap</SectionEyebrow>
        <h2 className="mt-6 max-w-4xl text-balance text-5xl font-semibold leading-tight md:text-6xl">
          Frontend first. Backend second. Smart contract integration after the flows are stable.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {roadmap.map((item) => (
            <div key={item.phase} className="rounded-3xl border border-slate-950/5 bg-white p-6 shadow-sm">
              <div className="font-mono text-5xl font-semibold text-teal-200">{item.phase}</div>
              <h3 className="mt-10 text-xl font-semibold">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LandingFooter() {
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#f7fffb_0%,#9be6d8_52%,#2f9c92_100%)] px-5 pt-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_1.55fr]">
        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="font-semibold text-[#07140f]">{group.title}</h3>
            <div className="mt-5 grid gap-4">
              {group.links.map((link) => (
                <a key={link} href="#" className="text-slate-700 transition-colors hover:text-[#07140f]">
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
        <div>
          <p className="max-w-md text-xl font-medium leading-8 text-[#07140f]">
            Introducing NEMESIS Protocol, the financial layer for productive EV
            infrastructure and verified real-world yield.
          </p>
          <a
            href="/app"
            className="mt-7 inline-flex h-14 items-center justify-center rounded-2xl bg-[#111827] px-8 font-semibold text-white shadow-[0_18px_40px_rgba(17,24,39,0.22)]"
          >
            Launch App
          </a>
        </div>
      </div>
      <div className="mx-auto mt-24 max-w-7xl">
        <div className="select-none whitespace-nowrap text-[23vw] font-black uppercase leading-[0.78] tracking-normal text-white/90">
          Nemesis
        </div>
      </div>
    </footer>
  );
}
