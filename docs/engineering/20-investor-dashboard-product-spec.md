# Investor Dashboard Product Spec

## Benchmark Summary

References inspected:

- DeCharge landing and earn app: `https://decharge.network/`, `https://app.decharge.network/dashboard/earn`
- ReFi Hub landing and app: `https://www.refihub.io/`, `https://app.refihub.io/energy-assets`
- Ondo app: `https://app.ondo.finance/`

## What Good Apps Do

### DeCharge Pattern

Useful ideas:

- `Store`, `Network`, `Liquidity`, and `Get Started` as clear product paths.
- Public protocol stats: charging stations, energy dispensed, charge sessions.
- Earn app uses login by email or wallet.
- Featured pool cards show:
  - asset count
  - yield range
  - points/rewards
  - supplied amount
  - target amount
  - funding progress
  - term
  - managed status
  - waitlist/fulfilled state
- Product asset cards explain chargers with power, compatibility, deployment, and revenue readiness.

What Nemesis should borrow:

- Featured pools.
- Infrastructure metrics.
- Funding progress.
- Asset count and asset type.
- Yield range plus reward/points if used.
- Status clarity: waitlist, funding, fulfilled, active, settling.

### ReFi Hub Pattern

Useful ideas:

- App has `Energy Assets`, `Portfolio`, `How it Works`, `Log In`, `Sign Up`.
- Asset listing table includes:
  - asset/project
  - status
  - average yield
  - years
  - capacity
  - company
- Landing explains where returns come from.
- Strong trust stack:
  - PPA
  - revenue share distribution contract
  - energy production and billing records
  - audited smart contracts
  - legal protections
  - due diligence framework
  - risk disclosures
  - investor reports
- Investor reports and operating/distribution updates are visible resources.

What Nemesis should borrow:

- Trust-first asset detail.
- Due diligence documents.
- Operating reports.
- Distribution reports.
- Risk disclosures.
- Clear table columns for asset class, yield, term, capacity, operator, and status.

### Ondo Pattern

Useful ideas:

- Connect Wallet.
- Sign Up / Log In.
- Portfolio CTA.
- Market-style asset exploration.
- Top Gainers, Trending, 24/7 Available.
- Category filters.
- Asset cards show symbol/name, price, and 24H change.

What Nemesis should borrow:

- Clean portfolio-first CTA.
- Marketplace filters.
- Trending or featured opportunities.
- Asset detail cards with simple metrics.
- Watchlist-like browsing later.

Do not copy:

- 24H price-trading emphasis as primary model. Nemesis is yield/cashflow infrastructure, not a trading terminal.

## Nemesis Investor App Information Architecture

```mermaid
flowchart TD
  A["Investor App"] --> B["Dashboard"]
  A --> C["Pools"]
  A --> D["Pool Detail"]
  A --> E["Portfolio"]
  A --> F["Claims"]
  A --> G["Reports"]
  A --> H["Learn / How It Works"]
  A --> I["Account / KYC"]

  B --> B1["Portfolio Summary"]
  B --> B2["Claimable Yield"]
  B --> B3["Featured Pools"]
  B --> B4["Asset Network Metrics"]
  B --> B5["Recent Settlements"]

  C --> C1["Filters"]
  C --> C2["Pool Cards"]
  C --> C3["Asset Table"]

  D --> D1["Terms"]
  D --> D2["Assets"]
  D --> D3["Proof"]
  D --> D4["Documents"]
  D --> D5["Risks"]
  D --> D6["Deposit"]
```

## Recommended Top-Level Tabs

### 1. Dashboard

Purpose:

- Give investor one clear overview after entering Launch App.

Cards:

- Total supplied USDC.
- Current LPT value.
- Claimable USDC yield.
- Realized yield.
- Active pool count.
- Weighted average yield.
- Next expected distribution.

Sections:

- Portfolio snapshot.
- Claimable yield.
- Featured pools.
- Recent settlement activity.
- Protocol proof metrics.
- Risk/action alerts.

### 2. Pools

Purpose:

- Browse funding opportunities.

Views:

- Card grid for retail.
- Table view for serious comparison.

Filters:

- Asset class: Infra Hub EV, Energy EV, Mobility EV.
- Status: Waitlist, Funding, Filled, Active, Matured.
- Yield range.
- Term.
- Risk tier.
- Operator.
- Country/region.
- Telemetry proof type.

Pool card fields:

- Pool name.
- Operator.
- Asset class.
- Asset count or capacity.
- Funding target.
- Funded progress.
- Expected yield range.
- Term/maturity.
- Risk tier.
- Status.
- Proof source: OCPP, vendor API, fleet API, invoice/PPA.

### 3. Portfolio

Purpose:

- Show investor positions.

Fields:

- Pool.
- LPT amount.
- Supplied USDC.
- Principal returned.
- Yield claimed.
- Claimable yield.
- Current status.
- Next distribution date.
- Pool health.

Actions:

- View pool.
- Claim.
- Export CSV.
- Download statement.

### 4. Claims

Purpose:

- Separate money movement from general browsing.

Shows:

- Claimable USDC.
- Pending claims.
- Claimed history.
- Failed claim retry.
- Transaction signatures.

MVP:

- Mock claimable values until backend/chain exists.
- Make all mock status clearly labeled in dev/staging.

### 5. Reports

Purpose:

- Build trust like ReFi Hub.

Reports:

- Monthly operating report.
- Distribution report.
- Asset health report.
- Revenue evidence summary.
- Maintenance/downtime report.
- Risk update.

Documents:

- PPA or revenue agreement.
- Operator agreement.
- Insurance.
- Equipment invoice or appraisal.
- Due diligence memo.
- Risk disclosure.

### 6. Learn / How It Works

Purpose:

- Explain returns, risks, and settlement without sending investor back to landing.

Pages:

- Where yield comes from.
- What LPT means.
- Why cNFT is not investor-owned.
- How oracle settlement works.
- Risks and defaults.
- KYC and eligibility.

### 7. Account

Purpose:

- Investor identity, wallet, compliance, preferences.

Sections:

- Wallets.
- Web3Auth identity.
- KYC status.
- Notifications.
- Tax/export later.

## Investor Dashboard Layout

```mermaid
flowchart TD
  A["Investor Dashboard"] --> B["Header"]
  B --> B1["Wallet / Auth"]
  B --> B2["Network"]
  B --> B3["Claim CTA"]

  A --> C["Summary Metrics Row"]
  C --> C1["Total Supplied"]
  C --> C2["Claimable Yield"]
  C --> C3["Realized Yield"]
  C --> C4["Active Pools"]

  A --> D["Portfolio Performance"]
  D --> D1["Yield Over Time"]
  D --> D2["Distribution Timeline"]

  A --> E["Featured Pools"]
  E --> E1["Pool Cards"]

  A --> F["Proof Metrics"]
  F --> F1["kWh Verified"]
  F --> F2["Sessions / Trips"]
  F --> F3["Uptime"]

  A --> G["Recent Activity"]
  G --> G1["Deposits"]
  G --> G2["Settlement Batches"]
  G --> G3["Claims"]
```

## Pool Detail Page

Recommended tabs:

- Overview
- Terms
- Assets
- Proof
- Reports
- Risks
- Activity

### Overview

Show:

- Pool purpose.
- Operator.
- Asset class.
- Funding target/progress.
- Expected yield range.
- Term.
- Status.
- Primary action: Deposit or Join Waitlist.

### Terms

Show:

- Minimum deposit.
- Accepted token: USDC.
- LPT mint.
- Principal return model.
- Yield distribution cadence.
- Platform fee.
- Early exit policy if any.

### Assets

Show:

- Asset count.
- Location/region.
- Capacity: kW, kWh, vehicles, chargers.
- Asset health.
- Deployment status.
- cNFT/digital twin reference.

### Proof

Show:

- Telemetry source.
- Last verified update.
- Revenue evidence.
- Oracle batch status.
- Uptime.
- kWh/km/trips depending asset class.

### Reports

Show:

- Operating reports.
- Distribution reports.
- Maintenance reports.
- Due diligence docs.
- Legal/risk docs.

### Risks

Show:

- Operator risk.
- Asset downtime risk.
- Revenue variability.
- Smart contract risk.
- Oracle risk.
- Liquidity risk.
- Jurisdiction/legal risk.

### Activity

Show:

- Deposits.
- LPT mint events.
- Settlement batches.
- Claims.
- Pool status changes.

## Pool Marketplace Table

Columns:

| Column | Meaning |
| --- | --- |
| Pool | Name and operator |
| Asset Class | Infra Hub EV, Energy EV, Mobility EV |
| Status | Waitlist, Funding, Filled, Active, Matured |
| Target | USDC target |
| Funded | Progress percent |
| Yield | Expected annualized range |
| Term | Years/months |
| Capacity | kW, kWh, vehicles, chargers |
| Proof | OCPP, API, PPA, fleet data |
| Risk | Tier |
| Action | View, Deposit, Waitlist |

## Status Model

Use clear status badges:

- `Waitlist`
- `Funding`
- `Filled`
- `Deploying`
- `Active`
- `Settling`
- `Claimable`
- `Matured`
- `Paused`
- `Default Review`

## Data Requirements

Investor dashboard needs these API aggregates:

- User portfolio summary.
- User LPT positions.
- Claimable yield.
- Pool list.
- Pool detail.
- Settlement history.
- Asset proof metrics.
- Report/document list.
- Activity feed.

## MVP Scope

Build first:

- Dashboard with mock portfolio.
- Pools grid.
- Pools table.
- Pool detail with tabs.
- Claimable yield card.
- Reports placeholder.
- Risk disclosure section.
- Wallet/Web3Auth entry state.

Delay:

- Real deposits.
- Real LPT balances.
- Real claims.
- Secondary market.
- Watchlist.
- Tax exports.
- Advanced charts.

## Wise Nemesis Positioning

Nemesis should feel like:

- ReFi Hub trust layer.
- DeCharge productive infrastructure narrative.
- Ondo portfolio and asset browsing clarity.

Nemesis should not feel like:

- A memecoin staking dashboard.
- A high-frequency trading app.
- A vague DePIN points farm.

## First Investor Flow

```mermaid
sequenceDiagram
  participant User as Investor
  participant App as Nemesis App
  participant Pool as Pool Detail
  participant Auth as Wallet/Web3Auth
  participant API as Backend
  participant Chain as Solana

  User->>App: Open Launch App
  App-->>User: Show dashboard and pools
  User->>Pool: Open pool detail
  Pool-->>User: Show terms, proof, reports, risks
  User->>Auth: Connect wallet/login
  User->>Pool: Deposit USDC
  Pool->>API: Create deposit intent
  API-->>Pool: Return deposit terms
  Pool->>Chain: Submit USDC transaction
  Chain-->>API: Deposit confirmed
  API-->>App: LPT position created
  App-->>User: Show position in portfolio
```

