# API Contracts

## Contract Rules

- APIs should describe product concepts, not database tables.
- Every endpoint or action must define auth, validation, idempotency, and error behavior.
- Error responses should be useful to clients without leaking sensitive internals.
- Breaking changes require an ADR or explicit migration note.

## Endpoint Template

### `METHOD /path`

Purpose: `TBD`

Auth: `TBD`

Request:

```json
{
  "field": "TBD"
}
```

Response:

```json
{
  "id": "TBD",
  "status": "TBD"
}
```

Errors:

| Status | Code | Meaning | Client Action |
| --- | --- | --- | --- |
| 400 | `invalid_request` | Request failed validation. | Fix input and retry. |
| 401 | `unauthorized` | User is not authenticated. | Sign in again. |
| 403 | `forbidden` | User lacks permission. | Hide or disable action. |
| 409 | `conflict` | State changed or duplicate action. | Refresh state. |
| 500 | `internal_error` | Unexpected server failure. | Show recoverable error. |

## Versioning

Use stable contracts early. Add versioning only when there is a real external integration or mobile client that cannot update quickly.

## Nemesis Candidate API Surface

These are not final routes. They define product boundaries for the first implementation slice.

### Investor

#### `GET /pools`

Purpose: list open and historical funding pools.

Auth: optional for public browsing, required for personalized eligibility.

Key response fields:

- Pool ID.
- Asset class.
- Operator.
- Funding target.
- Funding progress.
- Expected yield range.
- Risk tier.
- Status.

#### `GET /pools/{pool_id}`

Purpose: show investor-facing pool detail.

Auth: optional or required depending legal/compliance gate.

Key response fields:

- Pool economics.
- Asset batch.
- Revenue model.
- LPT mint.
- Settlement history.
- Risk disclosures.

#### `POST /pools/{pool_id}/deposit`

Purpose: create USDC deposit intent and mint LPT after confirmation.

Auth: investor required.

Important behavior:

- Validate KYC/eligibility if required.
- Validate pool status.
- Validate deposit limits.
- Create idempotent deposit record.
- Confirm on-chain USDC transfer before LPT mint.

#### `POST /pools/{pool_id}/claim`

Purpose: claim available USDC yield.

Auth: LPT holder required.

Important behavior:

- Calculate claimable amount from settlement ledger.
- Prevent double claim.
- Record Solana transaction signature.

### Partner

#### `POST /partners`

Purpose: create partner organization profile.

Auth: partner admin required.

Required data:

- Legal name.
- Jurisdiction.
- Business type.
- Contact.
- Wallet.
- KYB documents.

#### `POST /assets`

Purpose: submit asset for verification.

Auth: verified partner or pending partner.

Required data:

- Asset class.
- Physical identifier.
- Ownership evidence.
- Location or operating zone.
- Telemetry method.
- Revenue model.
- Maintenance plan.

#### `POST /telemetry/integrations/test`

Purpose: test OCPP, vendor API, Modbus, or fleet API connectivity.

Auth: partner admin or admin.

### Admin

#### `POST /admin/assets/{asset_id}/verify`

Purpose: approve asset and permit cNFT creation.

Auth: admin reviewer.

#### `POST /admin/pools`

Purpose: create funding pool from verified asset batch.

Auth: admin operator with review policy.

#### `POST /admin/settlement-batches/{batch_id}/approve`

Purpose: approve oracle-generated settlement batch.

Auth: admin operator or multisig policy depending amount.

### Oracle

#### `POST /oracle/settlement-batches`

Purpose: create settlement batch from reconciled off-chain data.

Auth: oracle service.

#### `POST /oracle/transactions/{tx_id}/confirm`

Purpose: record on-chain transaction signature and finality state.

Auth: oracle service.
