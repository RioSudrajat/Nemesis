# Nemesis Protocol Overview

## Protocol Thesis

Nemesis connects global capital to productive EV infrastructure.

The protocol funds real EV assets, tracks their physical productivity, converts collected cashflow into USDC yield, and records settlement-grade state on-chain.

## Core Loop

1. Partner submits asset batch.
2. Admin verifies operator, asset specs, legal structure, and telemetry readiness.
3. Protocol creates asset digital twins as dynamic cNFTs.
4. Admin opens a funding pool.
5. Investors deposit USDC and receive pool LPT.
6. Partner deploys or operates assets.
7. Backend collects telemetry and revenue evidence.
8. Oracle batches verified daily or weekly summaries.
9. Protocol distributes USDC yield after fees.
10. LPT is burned or settled when principal is returned or pool matures.

## Plain Architecture

```text
Physical EV Asset
  -> telemetry standard/API
  -> Nemesis backend
  -> off-chain ledger
  -> oracle batch verification
  -> Solana program
  -> cNFT state update + USDC settlement + pool accounting
```

## What Goes On-Chain

- Asset identity and current verified state checkpoint.
- Funding pool creation and lifecycle.
- LPT minting and burning.
- Investor deposits and withdrawals where applicable.
- USDC settlement events.
- Treasury fee accounting.
- `$NEMESIS` staking, rewards, and governance when launched.

## What Stays Off-Chain

- Per-second or per-minute telemetry.
- Raw OCPP messages.
- Vendor API payloads.
- GPS history unless needed for fraud proof.
- Maintenance logs.
- Fiat invoices and bank reconciliation documents.
- Operator KYB and sensitive legal documents.

## Why cNFTs Are Not Sold to Investors

The cNFT represents the asset digital twin. It is not the investment instrument.

Reasons:

- Physical asset custody and legal ownership are complex.
- Direct NFT ownership can confuse legal claims.
- One asset may belong to a larger financing batch.
- Fractional retail access is easier with fungible pool LPTs.

## Why LPTs Exist

LPTs represent an investor's position in one pool.

Example:

- Pool: `$POOL-ECO-BATCH1`
- Asset batch: 100 EV delivery bikes
- Investor deposit: 100 USDC
- LPT received: proportional claim on that pool's repayment and yield rules.

## Why `$NEMESIS` Exists

`$NEMESIS` is not the main yield payment token.

Primary uses:

- Ecosystem incentives.
- Early adopter rewards.
- Partner staking or pool-priority requirements.
- Governance.
- Future protocol fee sharing if legally allowed.
- Possible burn demand from data access, B2B services, or protocol revenue.

## First Product Slice

Recommended MVP:

- One asset class.
- One operator.
- One funding pool.
- USDC deposits.
- LPT minting.
- Off-chain telemetry and revenue ledger.
- Daily oracle checkpoint.
- Manual admin approval before settlement.

Do not start with multichain, permissionless operators, complex secondary LPT liquidity, or full governance.

