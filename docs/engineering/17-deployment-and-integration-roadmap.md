# Deployment and Integration Roadmap

## Deployment Principle

Build and deploy in layers:

1. Frontend first.
2. Backend second.
3. Smart contract and oracle integration third.

This keeps the product visible early while the protocol, legal, and on-chain systems mature.

## High-Level Roadmap

```mermaid
flowchart LR
  A["Phase 0: Docs and Brand Foundation"] --> B["Phase 1: Frontend Landing"]
  B --> C["Phase 2: Frontend App Shell"]
  C --> D["Phase 3: Backend API"]
  D --> E["Phase 4: Off-Chain Ledger and Oracle Worker"]
  E --> F["Phase 5: Solana Programs"]
  F --> G["Phase 6: End-to-End Testnet Integration"]
  G --> H["Phase 7: Mainnet Launch Readiness"]
```

## Phase 0: Docs and Brand Foundation

Status:

- In progress.

Outputs:

- Engineering docs.
- Brand palette.
- Logo asset.
- Landing nav/footer rules.
- Product architecture.
- Deployment flow.

Exit criteria:

- MVP asset class chosen.
- First operator assumptions documented.
- Legal/custody open questions visible.

## Phase 1: Frontend Landing

Goal:

- Rebuild public landing page using current Nemesis positioning and inherited prototype visual language.

Scope:

- Navbar preserved from prototype.
- Footer preserved from prototype.
- Navbar content should not be copied blindly from prototype; preserve style and use `Launch App` as the primary CTA.
- New hero copy for DePIN productive EV infrastructure.
- Interactive modular stack section for the Nemesis protocol architecture.
- Web3 infrastructure component sections inspired by technical protocol references.
- Product surfaces: Investors, Partners, Admin/Oracle.
- Asset class section.
- Token system explainer.
- Docs links.

Deploy target:

- Vercel.

No backend requirement:

- All data static.
- Forms can route to waitlist placeholder or disabled states.

## Phase 2: Frontend App Shell

Goal:

- Build navigable app structure before backend exists.

Surfaces:

- Investor dashboard.
- Pool marketplace.
- Pool detail.
- Partner onboarding.
- Asset submission.
- Admin verification dashboard.
- Oracle settlement review mock.

Data:

- Mock JSON fixtures.
- No real wallet write transactions.
- Wallet connect can be designed but not required for first shell.

## Phase 3: Backend API

Goal:

- Replace mock data with real API.

Core modules:

- Auth and wallets.
- Organizations and roles.
- Asset registry.
- Partner onboarding.
- Pool registry.
- Deposit intent records.
- Admin review queues.

Deploy target:

- Separate backend service.
- Start with simple monolith.

Database:

- PostgreSQL recommended.

## Phase 4: Off-Chain Ledger and Oracle Worker

Goal:

- Track productive asset evidence and convert it into settlement-grade records.

Modules:

- Telemetry ingestion.
- Revenue reconciliation.
- Settlement batch creation.
- Admin approval.
- Oracle transaction queue.

First integrations:

- OCPP for Infra Hub EV assets, or trusted fleet API for Mobility EV assets.

## Phase 5: Solana Programs

Goal:

- Implement on-chain primitives after product and backend boundaries are clear.

Programs or modules:

- Asset registry.
- Pool/LPT minting rules.
- USDC deposit and settlement.
- Treasury fee accounting.
- cNFT update authority flow.

Token standards:

- cNFT for asset digital twin.
- SPL LPT for pool positions.
- SPL `$NEMESIS` later, not required for first yield MVP.

## Phase 6: End-to-End Testnet Integration

Goal:

- Connect frontend, backend, oracle, and Solana testnet/devnet.

Required test flow:

```mermaid
sequenceDiagram
  participant Investor
  participant Frontend
  participant Backend
  participant Solana
  participant Oracle
  participant Admin

  Investor->>Frontend: Open pool detail
  Frontend->>Backend: Fetch pool and asset data
  Backend-->>Frontend: Pool status and deposit terms
  Investor->>Frontend: Deposit USDC
  Frontend->>Solana: Submit USDC deposit transaction
  Solana-->>Backend: Indexed deposit event
  Backend->>Solana: Mint or confirm LPT allocation
  Oracle->>Backend: Create settlement batch
  Admin->>Backend: Approve settlement batch
  Backend->>Solana: Submit settlement transaction
  Investor->>Frontend: Claim USDC yield
```

## Phase 7: Mainnet Launch Readiness

Before mainnet:

- Legal review complete.
- Custody structure defined.
- Admin multisig configured.
- Oracle signer policy defined.
- Treasury policy defined.
- Pool risk disclosures approved.
- Incident response runbook ready.
- Monitoring and alerting live.
- Smart contract audit plan complete.

## Deployment Flow

```mermaid
flowchart TD
  A["Local Development"] --> B["Preview Deploy"]
  B --> C["Design QA"]
  C --> D["Frontend Production Deploy"]
  D --> E["Backend Staging Deploy"]
  E --> F["Backend Production Deploy"]
  F --> G["Solana Devnet Integration"]
  G --> H["Solana Mainnet Readiness Review"]
  H --> I["Mainnet Program Deploy"]
  I --> J["Oracle Enablement"]
  J --> K["First Pool Launch"]
```

## Runtime Architecture Target

```mermaid
flowchart TD
  subgraph FE["Frontend"]
    A["Landing"]
    B["Investor App"]
    C["Partner Portal"]
    D["Admin Console"]
  end

  subgraph BE["Backend"]
    E["API"]
    F["PostgreSQL"]
    G["Off-Chain Ledger"]
    H["Telemetry Ingestion"]
    I["Oracle Worker"]
  end

  subgraph CHAIN["Solana"]
    J["Asset Registry Program"]
    K["Pool/LPT Program"]
    L["USDC Settlement"]
    M["cNFT Metadata Updates"]
  end

  subgraph EXT["External Systems"]
    N["OCPP Chargers"]
    O["Solar/Fleet APIs"]
    P["Payment/Bank Reconciliation"]
  end

  A --> E
  B --> E
  C --> E
  D --> E
  E --> F
  E --> G
  H --> G
  N --> H
  O --> H
  P --> G
  G --> I
  I --> J
  I --> K
  I --> L
  I --> M
```

## Frontend-First Build Order

```mermaid
flowchart LR
  A["Landing Page"] --> B["App Shell"]
  B --> C["Mock Pool Marketplace"]
  C --> D["Mock Pool Detail"]
  D --> E["Mock Partner Onboarding"]
  E --> F["Mock Admin Review"]
  F --> G["Replace Mock Data With API"]
```

## Landing Component Build Order

```mermaid
flowchart TD
  A["Brand Tokens and Logo"] --> B["Navbar Style"]
  B --> C["Hero Section"]
  C --> D["Interactive Modular Stack"]
  D --> E["Protocol Command Center"]
  E --> F["Asset Network Map"]
  F --> G["Funding Pool Preview"]
  G --> H["Oracle Payload Preview"]
  H --> I["Asset Class Section"]
  I --> J["Funding Flow Section"]
  J --> K["Token System Section"]
  K --> L["Footer Style"]
  L --> M["Responsive QA"]
  M --> N["Vercel Preview Deploy"]
```

## Interactive Stack Implementation Plan

Build the component as static frontend first.

Inputs:

- Local `StackModule[]` data.
- No backend dependency.
- No wallet dependency.

States:

- `selectedModuleId`
- hover focus state
- mobile accordion open state

Required UX:

- Active layer has teal/mint highlight.
- Details update without page navigation.
- Keyboard users can tab through modules.
- Reduced-motion users still get clear active state without animation.

Future backend integration:

- Replace static numbers with live protocol metrics.
- Show active asset counts by layer.
- Show latest settlement batch status.
- Show pool TVL and claimable USDC after backend exists.

## Frontend Design System Requirement

Font:

- Use `Plus Jakarta Sans` as the primary typeface.

Early components to build:

- Navbar with `Launch App` CTA.
- Footer with preserved structure.
- Protocol Command Center.
- Interactive Modular Stack.
- Asset Network Map.
- Funding Pool Card.
- Pool Lifecycle Timeline.
- Oracle Payload Preview.
- Status Pill.
- Metric Card.

```mermaid
flowchart TD
  A["Design Tokens"] --> B["Typography: Plus Jakarta Sans"]
  A --> C["Color Palette: Mint / Teal / Navy"]
  A --> D["Logo Asset"]
  B --> E["Reusable Components"]
  C --> E
  D --> E
  E --> F["Landing Page"]
  E --> G["App Shell"]
```

## Notes

- Every major flow added later should include a Mermaid diagram.
- Frontend should not wait for Solana programs.
- Backend should not wait for `$NEMESIS` token launch.
- Smart contracts should wait until pool economics and legal structure are clearer.
