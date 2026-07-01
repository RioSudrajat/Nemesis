# ADR 0001: Asset Token Representation

Status: Proposed

Date: 2026-07-01

## Context

Nemesis needs to represent physical EV infrastructure, investor funding positions, and protocol incentives. A single token type would mix incompatible concepts: legal custody, investor exposure, and ecosystem rewards.

## Decision

Use three separate representations:

- Dynamic cNFT for asset digital twins.
- SPL LPT for specific funding pool positions.
- SPL `$NEMESIS` for protocol rewards, governance, staking, and ecosystem incentives.

Asset cNFTs stay under protocol-controlled custody and are not distributed to investors. Investors receive fungible pool LPTs instead.

## Alternatives Considered

- Sell asset NFTs directly to investors.
- Use only `$NEMESIS` for yield and rewards.
- Keep all asset records off-chain and use no cNFTs.

## Consequences

Positive:

- Clear separation between asset identity, investor position, and protocol token.
- Better fit for fractional funding pools.
- Reduces confusion between digital twin ownership and legal asset ownership.
- Supports future asset metadata updates without moving investor positions.

Negative:

- More system complexity.
- Requires clear legal language for LPT rights.
- Requires oracle and admin controls for cNFT updates.

## Revisit When

- Legal counsel defines the final investor instrument.
- First asset class is selected.
- Marketplace liquidity for LPTs becomes a near-term requirement.

