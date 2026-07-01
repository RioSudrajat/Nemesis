# Launch App Product Plan

## Purpose

`Launch App` is the entry point from the landing page into the actual Nemesis product.

Landing explains the protocol. Launch App lets users act.

## App Roles

The app supports three main user roles first:

- Investor: explores pools, deposits USDC, tracks LPT positions, claims yield.
- Partner/operator: submits assets, connects telemetry, applies for funding.
- Admin: verifies partners/assets, creates pools, approves settlement batches.

Oracle is a system role, not a normal user. Its work appears in admin views.

## Launch App Entry Flow

```mermaid
flowchart TD
  A["Landing Navbar: Launch App"] --> B["App Entry"]
  B --> C{"Wallet/Auth State"}
  C -->|Not connected| D["Connect Wallet / Web3Auth"]
  C -->|Connected| E{"Known Role?"}
  D --> F["Choose Intent"]
  F --> F1["Invest"]
  F --> F2["Onboard Assets"]
  F --> F3["Admin Login"]
  E -->|Investor| G["Investor Dashboard"]
  E -->|Partner| H["Partner Portal"]
  E -->|Admin| I["Admin Console"]
  F1 --> G
  F2 --> H
  F3 --> I
```

## App Shell

Global layout:

- Left sidebar or top app nav.
- Wallet/auth status.
- Role switcher only for accounts with multiple roles.
- Notifications.
- Network indicator: Devnet/Testnet/Mainnet later.

Primary app routes:

```text
/app
/app/pools
/app/pools/[poolId]
/app/portfolio
/app/claims
/app/partner
/app/partner/assets
/app/partner/assets/new
/app/partner/telemetry
/app/admin
/app/admin/verification
/app/admin/pools
/app/admin/settlements
/app/admin/treasury
```

## Investor Surface

### Investor Dashboard

Shows:

- Total deposited USDC.
- Active LPT positions.
- Claimable USDC yield.
- Pool performance.
- Recent settlement events.
- Risk notices.

### Pool Marketplace

Shows all investable pools.

Pool card fields:

- Pool name.
- Asset class.
- Operator.
- Funding target.
- Funding progress.
- Expected yield range.
- Risk tier.
- Maturity.
- Status.

### Pool Detail

Shows:

- Asset batch summary.
- Operator profile.
- Revenue model.
- Telemetry/proof source.
- Pool terms.
- LPT mint details.
- Settlement history.
- Risk disclosures.
- Deposit action.

### Deposit Flow

```mermaid
sequenceDiagram
  participant User as Investor
  participant App as Launch App
  participant Auth as Wallet/Web3Auth
  participant API as Backend API
  participant Chain as Solana

  User->>App: Click Deposit
  App->>API: Request deposit intent
  API-->>App: Deposit terms and idempotency key
  App->>Auth: Request wallet signature/transaction
  Auth->>Chain: Send USDC deposit transaction
  Chain-->>API: Indexed deposit event
  API->>Chain: Mint or confirm LPT allocation
  API-->>App: Deposit confirmed
  App-->>User: Show LPT position
```

MVP:

- Mock deposit flow first.
- Real wallet transaction later.
- Never fake confirmed yield in production UI.

## Partner Surface

### Partner Dashboard

Shows:

- Submitted assets.
- Verification status.
- Telemetry connection health.
- Funding applications.
- Active pool performance.
- Required admin actions.

### Asset Submission Flow

```mermaid
flowchart TD
  A["Partner Opens Asset Submission"] --> B["Choose Asset Class"]
  B --> C["Enter Physical Asset Details"]
  C --> D["Upload Ownership / Operator Documents"]
  D --> E["Configure Telemetry Source"]
  E --> F["Run Connectivity Test"]
  F --> G{"Telemetry OK?"}
  G -->|No| H["Fix Integration"]
  G -->|Yes| I["Submit for Admin Review"]
  I --> J["Admin Verification Queue"]
```

Asset classes:

- Infra Hub EV.
- Energy EV.
- Mobility EV.

### Telemetry Setup

Per asset class:

- Infra Hub EV: OCPP endpoint and charger identity.
- Energy EV: vendor API, webhook, or Modbus gateway details.
- Mobility EV: fleet API, GPS/telematics, or operator report integration.

MVP:

- Partner can submit telemetry configuration.
- Admin can mark integration as tested.
- Real automated ingestion can come later.

## Admin Surface

### Admin Dashboard

Shows:

- Pending partner reviews.
- Pending asset reviews.
- Pool creation queue.
- Settlement batches awaiting approval.
- Oracle health.
- Treasury summary.

### Verification Flow

```mermaid
flowchart TD
  A["Partner Submission"] --> B["Admin Reviews Organization"]
  B --> C{"KYB / Docs OK?"}
  C -->|No| D["Request Changes"]
  C -->|Yes| E["Review Asset Evidence"]
  E --> F{"Telemetry Test OK?"}
  F -->|No| G["Hold Asset"]
  F -->|Yes| H["Approve Asset"]
  H --> I["Create Dynamic cNFT Reference"]
  I --> J["Eligible for Pool Creation"]
```

### Pool Creation Flow

```mermaid
flowchart TD
  A["Verified Asset Batch"] --> B["Define Pool Terms"]
  B --> C["Set Funding Target"]
  C --> D["Set Yield Model"]
  D --> E["Attach Risk Disclosure"]
  E --> F["Review Legal/Custody Notes"]
  F --> G["Create LPT Mint Plan"]
  G --> H["Open Pool"]
```

Admin-only controls:

- Pause pool.
- Close pool.
- Approve settlement.
- Mark asset maintenance/fault/offline.
- Trigger manual review.

High-risk actions should require multisig or two-person review later.

## Oracle and Settlement Surface

Oracle runs in backend workers. Admin sees review screens.

### Settlement Flow

```mermaid
sequenceDiagram
  participant Asset as Physical Asset
  participant API as Backend
  participant Ledger as Off-Chain Ledger
  participant Oracle as Oracle Worker
  participant Admin as Admin
  participant Chain as Solana
  participant Investor as Investor

  Asset->>API: Telemetry and revenue evidence
  API->>Ledger: Normalize and reconcile
  Ledger->>Oracle: Generate settlement batch
  Oracle->>Admin: Batch ready for review
  Admin->>Oracle: Approve batch
  Oracle->>Chain: Submit settlement transaction
  Chain-->>API: Confirm settlement event
  Investor->>Chain: Claim USDC yield
```

Settlement review should show:

- Period.
- Assets included.
- Gross revenue.
- Platform fee.
- Net settlement.
- Evidence completeness.
- Anomaly flags.
- Expected claimable USDC.
- Transaction status.

## MVP App Scope

Build first with mock data:

- App entry.
- Role chooser.
- Investor dashboard.
- Pool marketplace.
- Pool detail.
- Partner asset submission.
- Admin verification queue.
- Admin settlement review.

Delay:

- Real USDC deposit.
- Real LPT mint.
- Real cNFT update.
- Live telemetry ingestion.
- `$NEMESIS` staking/governance.
- Base network support.

## App Navigation

```mermaid
flowchart TD
  A["/app"] --> B["Role-Aware Home"]
  B --> C["Investor"]
  B --> D["Partner"]
  B --> E["Admin"]

  C --> C1["Pools"]
  C --> C2["Pool Detail"]
  C --> C3["Portfolio"]
  C --> C4["Claims"]

  D --> D1["Partner Dashboard"]
  D --> D2["Assets"]
  D --> D3["Submit Asset"]
  D --> D4["Telemetry"]

  E --> E1["Verification"]
  E --> E2["Pools Admin"]
  E --> E3["Settlements"]
  E --> E4["Treasury"]
```

## What Users Should Feel

Investor:

- "I understand where yield comes from."
- "I can see risk before depositing."
- "I can track real-world performance."

Partner:

- "I know what evidence Nemesis needs."
- "I can see why an asset is blocked."
- "I can move toward funding."

Admin:

- "I can verify without digging through chaos."
- "I can stop bad settlement before money moves."
- "I can audit every decision."

## Open Product Decisions

- Does Launch App require wallet immediately, or allow public browsing first?
- Does investor onboarding require KYC before viewing pools or only before deposit?
- Should partner onboarding be invite-only for v1?
- Should admin live in same app route or separate admin subdomain?
- Which role is default after Web3Auth login if user is new?

Recommended v1 answers:

- Allow public browsing of pools.
- Require wallet/auth before deposit or partner submission.
- Make partner onboarding invite-only at first.
- Keep admin in same app but protected by role.
- New users default to investor intent unless they choose partner onboarding.

