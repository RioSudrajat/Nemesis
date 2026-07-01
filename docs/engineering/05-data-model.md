# Data Model

## Modeling Rules

- Name entities in product language.
- Write lifecycle rules before migrations.
- Store audit fields for important business records.
- Decide retention before storing sensitive data.
- Prefer constraints in the database for invariants that must never break.

## Entity Template

### Entity: `TBD`

Purpose: `TBD`

Fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `id` | UUID | Yes | Primary identifier. |
| `created_at` | Timestamp | Yes | Creation time. |
| `updated_at` | Timestamp | Yes | Last update time. |

Lifecycle:

- Created when: `TBD`
- Updated when: `TBD`
- Archived or deleted when: `TBD`

Permissions:

- Read: `TBD`
- Create: `TBD`
- Update: `TBD`
- Delete: `TBD`

Retention:

- Keep for: `TBD`
- Delete or anonymize when: `TBD`

## Data Questions Before Code

- What is the canonical source of truth?
- Can this record be recreated if lost?
- Is this personally identifiable, sensitive, or regulated?
- What happens if two users update it at the same time?
- What must be queryable on day one?

## Nemesis Core Entities

### Organization

Represents partner/operator, admin company, or institutional participant.

Fields:

- `id`
- `name`
- `type`: `partner`, `protocol_admin`, `institution`
- `jurisdiction`
- `kyb_status`
- `primary_wallet`
- `created_at`
- `updated_at`

### User

Represents human account.

Fields:

- `id`
- `organization_id`
- `role`
- `email`
- `wallet`
- `kyc_status`
- `created_at`
- `updated_at`

### Asset

Represents physical asset before or after cNFT minting.

Fields:

- `id`
- `asset_class`: `infra_hub_ev`, `energy_ev`, `mobility_ev`
- `operator_org_id`
- `physical_identifier`
- `status`
- `location`
- `telemetry_integration_id`
- `cnft_asset_id`
- `pool_id`
- `created_at`
- `updated_at`

### Asset Telemetry Event

Represents raw or normalized off-chain telemetry.

Fields:

- `id`
- `asset_id`
- `source`
- `event_type`
- `event_time`
- `payload_hash`
- `normalized_payload`
- `received_at`

Retention:

- Keep normalized records for product and audit.
- Store raw payloads only as needed for dispute, fraud, and compliance.

### Funding Pool

Represents an investment/funding batch.

Fields:

- `id`
- `name`
- `asset_class`
- `operator_org_id`
- `status`
- `funding_target_usdc`
- `funded_amount_usdc`
- `lpt_mint`
- `expected_yield_min`
- `expected_yield_max`
- `maturity_date`
- `risk_tier`
- `created_at`
- `updated_at`

### Pool Deposit

Represents investor USDC deposit and LPT minting.

Fields:

- `id`
- `pool_id`
- `user_id`
- `amount_usdc`
- `lpt_amount`
- `status`
- `deposit_tx_signature`
- `lpt_mint_tx_signature`
- `created_at`

### Revenue Record

Represents verified productive revenue for asset or pool.

Fields:

- `id`
- `asset_id`
- `pool_id`
- `period_start`
- `period_end`
- `gross_revenue_fiat`
- `gross_revenue_usdc`
- `platform_fee_usdc`
- `net_settlement_usdc`
- `evidence_status`
- `created_at`

### Settlement Batch

Represents oracle-approved batch update.

Fields:

- `id`
- `pool_id`
- `period_start`
- `period_end`
- `status`
- `total_gross_usdc`
- `total_fee_usdc`
- `total_claimable_usdc`
- `oracle_signer`
- `approval_user_id`
- `tx_signature`
- `created_at`
- `approved_at`

### Claim

Represents investor yield claim.

Fields:

- `id`
- `pool_id`
- `user_id`
- `settlement_batch_id`
- `amount_usdc`
- `status`
- `tx_signature`
- `created_at`

### Protocol Token Account

Represents `$NEMESIS` staking, lock, or reward records.

Fields:

- `id`
- `user_id`
- `wallet`
- `stake_amount`
- `lock_until`
- `reward_debt`
- `created_at`
- `updated_at`
