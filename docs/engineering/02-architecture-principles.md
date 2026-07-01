# Architecture Principles

## Default Posture

Build the smallest coherent system that can test the first product wedge without trapping the project in throwaway chaos.

## Principles

1. Product boundaries before framework choices.
2. Explicit contracts between UI, API, data, background jobs, and external services.
3. One source of truth for business concepts.
4. Observability is part of the feature, not a later cleanup.
5. Prefer simple deploy and rollback paths early.
6. Security and privacy decisions must be documented before sensitive data exists.
7. Avoid premature multi-service architecture unless the boundary is already painful.

## First Architecture Decision

Default recommendation until proven otherwise:

- Monorepo for early velocity.
- Modular application structure inside one deployable backend.
- One primary relational database.
- Background jobs only when user-facing latency or reliability requires them.
- Strict interface contracts so modules can split later if needed.

## Nemesis Architecture Bias

Nemesis should be off-chain first for raw telemetry and on-chain only for settlement-grade state.

- Real-time asset telemetry belongs in a normal database.
- On-chain state should record verified summaries, pool accounting, cNFT state checkpoints, and settlement events.
- Oracle writes should be batched daily or weekly unless a pool rule requires faster updates.
- USDC yield distribution should be auditable from raw telemetry to invoice to settlement.
- Asset cNFTs should represent verified digital twins, not become the investor instrument.
- Investor exposure should happen through pool LPTs, not direct asset NFTs.

## Recommended High-Level Components

- Web app: investor, partner, and admin surfaces.
- Backend API: auth, partner onboarding, pool lifecycle, reporting.
- Telemetry ingestion: OCPP, vendor APIs, Modbus TCP, fleet APIs.
- Off-chain ledger: revenue, fees, investor balances, pool accounting.
- Oracle worker: batch validation and Solana transaction submission.
- Solana programs: asset registry, pool/LPT logic, settlement, treasury accounting.
- Indexer: reads on-chain state back into product database.
- Compliance and ops tools: KYC/KYB, asset verification, manual review, dispute handling.

## Non-Goals for Early Stage

- Microservices for organizational reasons that do not exist yet.
- Event-driven architecture without a clear recovery and replay story.
- Multiple databases before access patterns are known.
- Complex design systems before core workflows are proven.
