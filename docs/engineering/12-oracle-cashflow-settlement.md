# Oracle and Cashflow Settlement

## Principle

Raw hardware data is high-frequency. Settlement data is low-frequency and verified.

Nemesis should not update on-chain state every time a charger session starts, a bike moves, or a solar inverter reports power.

## Better Flow

### 1. Off-Chain Data Accumulation

Telemetry enters the backend in real time or near real time.

Examples:

- Charger session events.
- kWh meter values.
- Vehicle mileage.
- GPS status.
- Solar generation.
- Battery state.
- Payment processor records.

Storage:

- PostgreSQL for canonical business records.
- Time-series storage if telemetry volume grows.
- Object storage for raw evidence payloads if needed.

### 2. Revenue Reconciliation

Backend reconciles:

- Telemetry.
- Operator reports.
- Payment records.
- Tariffs or PPA rates.
- Maintenance downtime.
- Platform fee.

Output:

- Verified daily or weekly asset revenue summary.
- Pool-level settlement report.

### 3. Oracle Batch Update

Oracle submits one settlement-grade update per asset or pool per period.

Recommended cadence:

- Daily for high-volume assets.
- Weekly for lower-volume or manually reconciled assets.
- Monthly for PPA/invoice-based energy assets.

On-chain actions may include:

- Update dynamic cNFT metadata checkpoint.
- Record asset productivity.
- Move USDC into pool settlement account.
- Deduct platform fee.
- Distribute yield to LPT holders or mark claimable yield.

## Settlement Example

One EV bike:

- Daily revenue: Rp 50,000.
- Platform fee: 2%.
- Protocol fee: Rp 1,000 equivalent.
- Investor/partner settlement basis: Rp 49,000 equivalent.
- Oracle writes one daily checkpoint, not thousands of movement events.

## Treasury Fee Logic

Platform fee should cover:

- Solana transaction fees.
- Oracle operating cost.
- Backend hosting.
- Monitoring and data storage.
- Protocol business revenue.

Default assumption:

- Protocol takes 2% platform fee from productive revenue.

This is an assumption, not final pricing.

## Oracle Trust Model

The oracle is powerful. Treat it like a critical protocol component.

Required controls:

- Multisig authority for oracle signer changes.
- Role-based admin approval for pool settlement.
- Raw evidence retention.
- Reconciliation audit trail.
- Alerting for abnormal asset revenue.
- Delayed settlement window for manual review.
- Slashing or dispute reserve for fraudulent operators.

## Data Quality Checks

Before settlement:

- Asset is active and verified.
- Telemetry source was online during earning period.
- Revenue is within expected range.
- No duplicate session IDs.
- kWh, mileage, or trip values are plausible.
- Payment collection is confirmed.
- Asset is linked to correct pool.
- Operator payout and investor payout rules match pool contract.

## Failure Modes

Missing telemetry:

- Mark asset as stale.
- Hold settlement until manual evidence is approved.

Payment mismatch:

- Record discrepancy.
- Settle only confirmed revenue.

Oracle transaction failure:

- Retry with idempotency key.
- Never double-count a period.

Operator fraud suspected:

- Freeze pool settlement.
- Open admin review.
- Preserve raw evidence.

Bridge failure:

- Halt Base-related `$NEMESIS` movement.
- Keep Solana canonical accounting unchanged.

