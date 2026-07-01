# ADR 0002: Oracle Batch Updates

Status: Proposed

Date: 2026-07-01

## Context

EV assets can produce frequent telemetry: charger sessions, meter values, GPS, mileage, battery data, and solar output. Writing every event on-chain would add unnecessary cost, noise, and operational complexity.

## Decision

Nemesis will store raw telemetry off-chain and only write verified batch summaries on-chain.

Default cadence:

- Daily for high-volume mobility or charging assets.
- Weekly for lower-volume assets.
- Monthly for invoice-based energy assets where appropriate.

## Alternatives Considered

- Update cNFT metadata on every telemetry event.
- Store all telemetry on-chain.
- Keep all settlement off-chain and never update cNFT state.

## Consequences

Positive:

- Lower transaction cost.
- Cleaner on-chain history.
- Easier reconciliation and fraud review.
- Better fit for real-world invoices and payment settlement.

Negative:

- More trust placed in backend oracle.
- Requires evidence retention.
- Requires admin review and anomaly detection.

## Revisit When

- Hardware providers can cryptographically sign telemetry.
- Settlement volume requires more automation.
- Protocol moves from admin-reviewed settlement to permissionless operator settlement.

