# Tokenomics and Token System

## Token Representations

Nemesis uses three separate token categories.

### A. Asset Digital Twin

Standard:

- Metaplex compressed NFT, dynamic cNFT.

Purpose:

- Represents one physical asset or one defined asset unit.
- Example: one EV bike, one charger, one battery unit, or one verified system component.

Behavior:

- Metadata changes over time based on oracle-approved state.
- Updates may include mileage, health, utilization, status, and revenue checkpoint.

Custody:

- Held by protocol PDA or controlled custody account.
- Not distributed to investors.

Reason:

- Avoids confusing digital twin ownership with legal investor ownership.

### B. Funding Pool Token

Standard:

- SPL Token, fungible.

Purpose:

- Represents investor position in a specific funding pool.
- Example: `$POOL-ECO-BATCH1`.

Minting:

- Minted when investors deposit USDC into an open pool.

Burning:

- Burned when principal is returned, pool matures, or position is redeemed under pool rules.

Important:

- LPT economics must be reviewed legally before public offering.

### C. Protocol Reward Token

Symbol:

- `$NEMESIS`

Standard:

- SPL Token on Solana.
- Future Base representation through a bridge or omnichain model if approved.

Supply:

- 1,000,000,000 total tokens.

Purpose:

- Ecosystem rewards.
- Early adopter airdrops.
- Partner staking.
- Future governance.
- Potential platform fee sharing if legally allowed.
- Buyback, burn, or data-access utility if protocol revenue supports it.

## Proposed Allocation

| Category | Percent | Tokens | Purpose |
| --- | ---: | ---: | --- |
| Ecosystem and DePIN rewards | 45% | 450,000,000 | Asset uptime, productivity, early participation, staking incentives |
| Core team and advisors | 20% | 200,000,000 | Long-term builder alignment |
| Investors and sales | 15% | 150,000,000 | Seed, private, and public sale allocation |
| Treasury, liquidity, and marketing | 20% | 200,000,000 | DEX/CEX liquidity, airdrops, operations, strategic reserves |

## Vesting Recommendations

Core team and advisors:

- 1 year cliff.
- 3 years linear vesting after cliff.

Investors:

- Lock and vesting required.
- Exact terms depend round, valuation, and launch timing.

Ecosystem rewards:

- Emitted slowly over 10-20 years.
- Must be tied to useful behavior, not empty activity.

Treasury:

- Multisig controlled.
- Spending categories and limits should be public before TGE.

## Value Accrual Ideas

### Real Yield Staking

Platform fees are collected from real asset revenue.

Possible future flow:

1. Asset produces fiat revenue.
2. Protocol takes platform fee.
3. A portion converts to USDC.
4. Eligible `$NEMESIS` stakers receive fee share.

Legal note:

- Fee-sharing can create securities risk. Must be reviewed before launch.

### Partner Staking

Partners may need to stake or lock `$NEMESIS` to:

- Open larger funding pools.
- Improve pool visibility.
- Signal long-term operator commitment.
- Cover slashing or dispute reserves.

### Buyback and Burn

Protocol may allocate part of revenue to buy back and burn `$NEMESIS`.

This should happen only after:

- Treasury policy is written.
- Legal review is complete.
- Accounting and disclosure process exists.

### Data Access Burn

Future B2B buyers of charging, mobility, or energy data may pay in `$NEMESIS` or trigger a burn mechanism.

This is optional and should not be core MVP dependency.

## Multichain Strategy

Initial recommendation:

- Launch canonical supply on Solana.
- Delay Base until product-market and legal assumptions are clearer.

Future option:

- Use an omnichain token model or audited bridge design.
- Global supply must remain capped at 1,000,000,000.
- Mint/burn or lock/mint accounting must be publicly auditable.

## Anti-Patterns

- Paying investor yield in `$NEMESIS` instead of USDC from real cashflow.
- Updating tokenomics before business model is proven.
- Emitting rewards for vanity activity.
- Letting team or investors unlock too early.
- Making cNFTs investor-owned before legal structure is solved.
- Launching multichain before supply accounting and bridge risk are mature.

