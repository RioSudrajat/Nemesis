# Roles and Product Surfaces

## Role 1: Investor / Yield Seeker

Goal:

- Find real-yield EV infrastructure opportunities.
- Deposit USDC.
- Receive LPT.
- Track yield, risk, and settlement.

Core screens:

- Pool marketplace.
- Pool detail.
- Deposit flow.
- Portfolio.
- Claim yield.
- Transaction history.
- Risk disclosures.

Must see:

- Asset class.
- Operator.
- Pool size.
- Expected yield range.
- Maturity or repayment model.
- Revenue source.
- Fees.
- Risks.
- Current funding progress.
- Settlement history.

## Role 2: Partner / Asset Operator

Goal:

- Submit assets for verification.
- Raise funding.
- Connect telemetry.
- Report operations.
- Receive payouts.

Core screens:

- Partner onboarding.
- Organization/KYB profile.
- Asset submission.
- Telemetry integration status.
- Pool application.
- Revenue and settlement dashboard.
- Maintenance and incident reporting.

Must provide:

- Legal entity details.
- Asset ownership documents.
- Telemetry access.
- Revenue model.
- Bank/payment collection proof.
- Maintenance plan.
- Insurance if applicable.

## Role 3: Admin / Protocol Operator

Goal:

- Verify operators and assets.
- Create and manage pools.
- Monitor telemetry.
- Approve oracle settlements.
- Handle disputes and risk.

Core screens:

- Verification queue.
- Asset registry.
- Pool creation.
- Pool risk review.
- Oracle settlement review.
- Treasury dashboard.
- Dispute management.
- System health.

Admin powers:

- Approve or reject partners.
- Approve or reject assets.
- Mint/assign asset cNFTs.
- Open funding pools.
- Pause funding or settlement.
- Approve settlement batches.
- Manage oracle signer and treasury policies through multisig process.

## Role 4: Protocol Oracle

Goal:

- Convert verified off-chain data into on-chain checkpoints and settlement.

This is not a normal user interface at first. It is a backend worker plus admin review surface.

Responsibilities:

- Aggregate telemetry.
- Reconcile revenue.
- Generate settlement batches.
- Submit Solana transactions.
- Record tx signatures.
- Retry safely.
- Alert on anomalies.

## Permission Model

Minimum roles:

- `investor`
- `partner_member`
- `partner_admin`
- `admin_reviewer`
- `admin_operator`
- `treasury_signer`
- `oracle_service`

High-risk actions require multisig or two-person review:

- Change oracle authority.
- Create or modify treasury destination.
- Open public pool.
- Approve large settlement.
- Pause protocol contracts.
- Upgrade Solana program.

## MVP Role Scope

Build first:

- Investor pool detail and deposit.
- Partner asset submission.
- Admin verification and pool creation.
- Oracle settlement review.

Delay:

- Full governance.
- Public partner self-serve launch.
- Secondary LPT trading.
- Complex portfolio analytics.

