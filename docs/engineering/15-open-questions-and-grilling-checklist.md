# Open Questions and Grilling Checklist

## Highest-Risk Questions

Answer these before writing production code.

### Legal and Custody

- In which jurisdiction does Nemesis launch first?
- Is LPT a debt instrument, revenue-share note, fund unit, security, or utility receipt?
- Who legally owns the physical asset?
- If the cNFT is held by protocol PDA, what legal agreement maps that digital record to the real asset?
- What happens if operator defaults, disappears, or sells the asset?
- Are investors allowed to be retail users, or must they be accredited/qualified?

### Yield and Settlement

- Is yield fixed, variable, or revenue-share?
- Is principal guaranteed, target-return only, or at risk?
- Who absorbs underperformance: operator, investor, insurance, reserve, or protocol?
- How is fiat converted to USDC?
- Who handles FX risk from IDR to USDC?
- What is exact platform fee: 2%, tiered, or pool-specific?

### Asset Verification

- Which asset class launches first?
- What is minimum telemetry proof before pool creation?
- What manual inspection is required?
- Which documents are mandatory for each asset class?
- What asset value method is accepted: invoice price, appraisal, market value, or discounted cashflow?

### Oracle Trust

- Who controls oracle signer?
- Which settlement sizes require multisig approval?
- What evidence is stored for disputes?
- Can operators challenge settlement?
- What is the SLA for telemetry downtime?
- What stops an operator from faking revenue or uptime?

### Tokenomics

- Does `$NEMESIS` launch at product MVP, after first revenue, or after traction?
- Is fee sharing legally allowed?
- Does partner staking create real safety or only token demand?
- What actions can cause partner stake slashing?
- Is buyback and burn automatic, discretionary, or governance-approved?

### Multichain

- Why does Base need to exist in v1?
- Is Base only for `$NEMESIS` liquidity or also investor pool access?
- Which bridge/omnichain standard is acceptable?
- How is global 1B supply audited across Solana and Base?

## Recommended MVP Decisions

Default answers until disproven:

- Launch one country, one asset class, one operator, one funding pool.
- Use USDC for investor deposits and yield.
- Keep `$NEMESIS` out of investor yield at first.
- Use cNFT only for asset registry/digital twin.
- Use LPT only for pool position.
- Use admin-reviewed oracle batches before automating settlement.
- Delay Base until Solana flow proves itself.

## First Asset Class Recommendation

Best candidate for MVP:

- Infra Hub EV if OCPP access is reliable.

Reason:

- OCPP gives cleaner telemetry than fragmented fleet systems.
- kWh and charging sessions map directly to revenue.
- Asset uptime is easier to measure than mobility revenue.

Alternative:

- Mobility EV if there is already a trusted operator with payment and GPS/fleet API access.

Risk:

- Mobility revenue can be messy because driver behavior, maintenance, and cash collection can distort yield.

## Docs Needed Before Code

- Legal structure memo.
- Pool economics memo.
- Asset onboarding checklist per asset class.
- Oracle trust model.
- Admin permission matrix.
- First pool system design.
- First pool API contract.
- First pool data model.
- First pool risk disclosure.

## First Pool Design Prompt

Use this when ready:

```text
Design Nemesis Pool v1 for one operator and one asset class.

Asset class:
Operator:
Country:
Pool target:
Expected revenue:
Settlement period:
Platform fee:
Principal return model:
Telemetry source:
Legal wrapper:
```

