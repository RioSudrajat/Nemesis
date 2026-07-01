# Recommended Tech Stack

## Recommendation

Use a TypeScript-first monorepo with separate frontend, backend, and Solana program workspaces.

Core idea:

- Frontend ships first.
- Backend replaces mock data second.
- Anchor programs and oracle integration come after pool/legal/accounting boundaries are stable.

## Stack Overview

```mermaid
flowchart TD
  A["Frontend: Next.js"] --> B["Backend: NestJS"]
  B --> C["PostgreSQL"]
  B --> D["Redis"]
  B --> E["Queue Workers"]
  E --> F["Telemetry + Oracle Jobs"]
  F --> G["Solana Programs: Anchor"]
  A --> H["Web3Auth + Wallet Adapter"]
  G --> I["cNFT / LPT / USDC Settlement"]
  B --> J["Indexer / RPC Provider"]
```

## Frontend

Recommended:

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- shadcn/ui.
- Plus Jakarta Sans.
- TanStack Query.
- Web3Auth.
- Solana wallet adapter.
- Zod for client-side schema validation.
- Zustand only for lightweight local UI state when React state becomes messy.

Why:

- Next.js gives strong routing, static landing, and app-shell path.
- shadcn/ui gives accessible components without locking Nemesis into a heavy design system.
- TanStack Query is best for server state: pools, assets, settlement batches, claims.
- Web3Auth helps onboard non-crypto-native investors or partners.
- Wallet adapter is still needed for native Solana wallet flows.

Frontend guidance:

- Use Server Components for static/public content where possible.
- Use TanStack Query for authenticated dashboard and app data.
- Keep wallet transaction flows in client components.
- Do not put business accounting logic in frontend.
- Use mock data first for landing/app shell.

Frontend package recommendations:

| Need | Recommendation |
| --- | --- |
| Framework | `next` |
| UI | `shadcn/ui`, `tailwindcss`, `lucide-react` |
| Server state | `@tanstack/react-query` |
| Auth/wallet onboarding | Web3Auth SDK |
| Solana wallet | `@solana/wallet-adapter-react` |
| Validation | `zod` |
| Forms | `react-hook-form` + `zod` resolver |
| Tables | `@tanstack/react-table` |
| Charts | `recharts` or `visx` later |
| Motion | `motion` only where polish matters |

## Backend

Recommended:

- NestJS.
- TypeScript.
- PostgreSQL.
- Prisma or Drizzle ORM.
- Redis.
- BullMQ for jobs.
- Zod or class-validator for DTO validation.
- OpenAPI/Swagger for API docs.

ORM recommendation:

- Use Prisma if team wants speed, migrations, and common tooling.
- Use Drizzle if team wants lighter SQL-like control and stronger edge/runtime flexibility.
- For Nemesis v1, Prisma is the safer default because backend is NestJS, PostgreSQL, and relational business data is central.

Backend modules:

- `AuthModule`
- `UsersModule`
- `OrganizationsModule`
- `AssetsModule`
- `TelemetryModule`
- `PoolsModule`
- `DepositsModule`
- `LedgerModule`
- `SettlementModule`
- `OracleModule`
- `AdminModule`
- `TreasuryModule`

Backend package recommendations:

| Need | Recommendation |
| --- | --- |
| Framework | `@nestjs/core` |
| ORM | `prisma` + `@prisma/client` |
| Database | PostgreSQL |
| Cache | Redis |
| Queue | BullMQ with Redis |
| API docs | Nest Swagger |
| Validation | class-validator/class-transformer or Zod |
| Config | `@nestjs/config` |
| Logging | Pino |
| Metrics/traces | OpenTelemetry later |
| File storage | S3-compatible storage |

## Database

Recommended:

- PostgreSQL as source of truth.
- Redis for cache, queues, short-lived locks, rate limiting.
- Object storage for documents, raw evidence, and operator files.

PostgreSQL should own:

- Users.
- Organizations.
- Assets.
- Pools.
- Deposits.
- LPT allocation records.
- Revenue records.
- Settlement batches.
- Claims.
- Admin audit logs.

Redis should own:

- Job queues.
- Idempotency locks.
- Rate limits.
- Short-lived wallet/session coordination.
- Cached public pool metrics.

Do not use Redis as accounting source of truth.

## Blockchain

Recommended:

- Anchor for Solana programs.
- SPL Token for LPT and `$NEMESIS`.
- USDC on Solana for deposits and settlement.
- Metaplex compressed NFTs for dynamic asset twins.
- Squads or equivalent multisig for admin/treasury authority.
- Helius, Triton, QuickNode, or similar RPC/indexing provider.

Program boundaries:

- Asset registry program.
- Pool/LPT program.
- Settlement/treasury program.
- `$NEMESIS` staking/governance later.

Do not launch all programs at once.

Blockchain package recommendations:

| Need | Recommendation |
| --- | --- |
| Program framework | Anchor |
| Token standard | SPL Token / Token-2022 only if feature need is proven |
| NFT standard | Metaplex cNFT |
| Client | Anchor TypeScript client |
| Wallet | Solana wallet adapter + Web3Auth |
| RPC/indexing | Helius or equivalent provider |
| Multisig | Squads |
| Testing | Anchor tests + LiteSVM or local validator |

## Smart Contract Build Order

```mermaid
flowchart LR
  A["Program 1: Asset Registry"] --> B["Program 2: Pool + LPT"]
  B --> C["Program 3: USDC Settlement"]
  C --> D["Program 4: Treasury Fee Accounting"]
  D --> E["Program 5: NEMESIS Token Utility"]
```

First on-chain MVP:

- Register asset digital twin reference.
- Create pool.
- Accept USDC deposit.
- Mint LPT.
- Record settlement batch.
- Make USDC claimable.

Delay:

- `$NEMESIS` staking.
- Buyback/burn.
- Base bridge.
- Governance.
- Permissionless partner onboarding.

## Oracle and Indexing

Recommended:

- Backend owns oracle worker.
- Oracle worker creates settlement batch from PostgreSQL ledger.
- Admin approves batch.
- Worker submits transaction to Solana.
- Indexer watches tx confirmation and updates backend records.

```mermaid
sequenceDiagram
  participant Telemetry
  participant Backend
  participant Ledger
  participant Admin
  participant Oracle
  participant Solana
  participant Indexer

  Telemetry->>Backend: Raw asset events
  Backend->>Ledger: Normalize and reconcile
  Ledger->>Oracle: Generate settlement batch
  Admin->>Oracle: Approve batch
  Oracle->>Solana: Submit settlement tx
  Solana-->>Indexer: Confirmed event
  Indexer->>Backend: Update settlement status
```

## Infrastructure and Deployment

Recommended:

- Vercel for frontend.
- Render/Fly.io/Railway for early NestJS backend, or AWS/GCP when ops maturity grows.
- Managed PostgreSQL.
- Managed Redis.
- S3-compatible object storage.
- Sentry for errors.
- OpenTelemetry later when services grow.
- GitHub Actions for CI.

Deployment order:

1. Frontend landing on Vercel.
2. Frontend app shell with mock data.
3. Backend staging API.
4. PostgreSQL schema and seed data.
5. Frontend connected to backend.
6. Redis/BullMQ workers.
7. Solana devnet programs.
8. Oracle worker and indexer.
9. End-to-end devnet flow.
10. Mainnet readiness review.

## Monorepo Shape

Recommended:

```text
apps/
  web/
  api/
  worker/
programs/
  nemesis_asset_registry/
  nemesis_pool/
packages/
  config/
  types/
  schemas/
  ui/
  solana-client/
docs/
  engineering/
```

Tooling:

- pnpm workspaces.
- Turborepo if monorepo tasks become slow.
- ESLint + Prettier.
- TypeScript project references later if needed.

## What To Do Next

Do this order:

1. Lock product MVP: first asset class and first user flow.
2. Create frontend project with Next.js, Tailwind, shadcn/ui, Plus Jakarta Sans.
3. Build landing page with static data and brand rules.
4. Build app shell with mock pools and mock admin/partner views.
5. Define API contract from the mock data.
6. Scaffold NestJS API and PostgreSQL schema.
7. Add Redis/BullMQ only when worker jobs start.
8. Prototype Anchor programs on devnet after pool flow is stable.

## Wise Defaults

- Keep frontend beautiful and shippable early.
- Keep backend boring and auditable.
- Keep blockchain minimal until legal and cashflow model are clearer.
- Pay yield in USDC, not `$NEMESIS`.
- Treat oracle and ledger as financial infrastructure.
- Avoid Base/multichain until Solana product loop works.

