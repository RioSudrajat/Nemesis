# Brand and Landing UI Foundation

Source prototype inspected:

- `https://nemesis-protocol.vercel.app/`

Logo stored locally:

- `assets/brand/nemesis-protocol-logo.png`

## Direction

The rebuilt Nemesis landing page should keep the existing prototype's strongest brand signals without copying the prototype content one-for-one:

- Mint/teal EV-tech palette.
- Soft white and mint surfaces.
- Dark navy primary CTA.
- Fixed pill-shaped navbar.
- Large, calm, infrastructure-focused hero.
- Big footer with structured link groups and oversized `NEMESIS` wordmark.

The copy and product architecture will change to match the newer DePIN/RWA/funding-pool protocol docs, but the visual language should stay recognizable.

## Palette

Observed colors from prototype:

| Token | Color | Usage |
| --- | --- | --- |
| `nemesis-navy` | `#111827` | Primary text, dark CTA background |
| `nemesis-ink` | `#07140f` | Dark text on mint buttons |
| `nemesis-teal` | `#14b8a6` | Strong teal CTA/accent |
| `nemesis-mint` | `#b9f8d7` | Mint CTA, logo glow, soft highlight |
| `nemesis-aqua` | `#2dd4bf` | High-energy accent button |
| `nemesis-white` | `#ffffff` | Main surface |
| `nemesis-zinc` | `#f4f4f5` | Light border and soft text on dark areas |
| `nemesis-gray` | `#6b7280` | Secondary text |
| `nemesis-slate` | `#374151` | Nav link text |
| `nemesis-footer-teal` | `#3faaa0` approximate | Footer gradient base |

## Typography

Primary font:

- `Plus Jakarta Sans`

Usage:

- Use for all landing, app, dashboard, and documentation UI text.
- Use large, calm headings with generous line height for landing sections.
- Use tabular numbers for protocol metrics, yield, kWh, uptime, pool progress, and settlement values.

Implementation notes:

- In Next.js, use `next/font/google` with `Plus_Jakarta_Sans`.
- Apply the font at root layout level.
- Keep letter spacing at `0`; do not use negative tracking.
- Use font weight contrast instead of excessive size jumps.

## Navbar Style To Preserve

Preserve the visual style, not the exact links:

- Fixed top navbar.
- Full-width horizontal pill container.
- Left brand area with logo mark and `NEMESIS×`.
- Center nav area can exist, but links should be withheld until real routes are decided.
- Right CTA should be `Launch App`.
- The prototype links `News`, `Docs`, and `Community` are references for spacing and rhythm only, not required final content.

Recommended rebuilt structure:

```text
[ logo + NEMESIS× ]        [ reserved nav links ]        [ Launch App ]
```

Implementation notes:

- Keep sticky/fixed top behavior.
- Keep pill surface with light translucent background.
- Keep dark navy CTA with white text.
- Keep 40px or larger hit area.
- On mobile, collapse center links into menu, but keep logo and primary CTA visible if space allows.
- Do not invent final navbar links during the rebuild. Use placeholders, hide the center group, or point to in-page anchors only when those sections actually exist.

## Landing Footer To Preserve

Observed footer groups:

- Protocol
  - Marketplace
  - Nodes & Data
  - Yield Tracking
  - Governance
- Portals
  - Driver Login
  - DePIN Network
  - FI Pools
  - RWA / Operators
- Resources
  - Whitepaper
  - Documentation
  - GitHub
  - Contracts
- Company
  - About Us
  - Careers
  - Contact
  - Press Kit

Observed footer CTA:

- Body copy: `Introducing NEMESIS Protocol, the universal financial layer for Indonesia's EV infrastructure ecosystem.`
- Button: `Launch App`
- Oversized `NEMESIS` wordmark at the bottom.

Recommended changes for rebuilt product:

- Keep footer structure.
- Update footer copy only if protocol positioning changes.
- Replace placeholder `#` links when real routes exist.
- Keep the giant bottom wordmark.
- Preserve mint-to-teal footer gradient.

## Landing Information Architecture

```mermaid
flowchart TD
  A["Landing Page"] --> B["Navbar"]
  A --> C["Hero: Productive EV Infrastructure"]
  A --> K["Modular Stack for Productive EV Infrastructure"]
  A --> D["Protocol Surfaces"]
  A --> E["Asset Classes"]
  A --> F["How Funding Works"]
  A --> G["Oracle and Proof Layer"]
  A --> H["Token System"]
  A --> I["Roadmap / Docs / Community"]
  A --> J["Footer"]

  B --> B1["Brand: Logo + NEMESISx"]
  B --> B2["Reserved Link Slot"]
  B --> B3["Reserved Link Slot"]
  B --> B4["Reserved Link Slot"]
  B --> B5["Launch App CTA"]

  J --> J1["Protocol Links"]
  J --> J2["Portal Links"]
  J --> J3["Resources"]
  J --> J4["Company"]
  J --> J5["Launch App CTA"]
```

## Modular Stack Section

Reference pattern:

- 0G uses a large section that explains a modular technical stack through a headline, short thesis, visual stack diagram, and individual module descriptions.
- Epoch Protocol / Web3 infrastructure references suggest a darker, more technical component language: dense panels, protocol metrics, network diagrams, API previews, and infrastructure cards.

Nemesis adaptation:

Headline:

> Nemesis Modular Stack for Productive EV Infrastructure

Subheadline:

> Nemesis combines specialized, interconnected rails for real-world EV assets, verified telemetry, funding pools, and USDC settlement at scale.

This should not feel like a generic feature grid. It should feel like a protocol architecture section.

## Modular Stack Components

Recommended modules:

| Module | Landing Label | Purpose |
| --- | --- | --- |
| Physical Asset Layer | `EV Asset Layer` | Chargers, solar, storage, and mobility fleets producing real cashflow |
| Telemetry Layer | `Proof Telemetry` | OCPP, vendor APIs, fleet APIs, GPS, meters, and maintenance records |
| Asset Registry | `Dynamic Asset Twins` | Dynamic cNFT records that track verified asset state |
| Funding Layer | `Funding Pools` | USDC pools and SPL LPT positions for investors |
| Oracle Layer | `Revenue Oracle` | Converts off-chain productivity and cashflow into settlement-grade batches |
| Settlement Layer | `USDC Settlement` | Distributes yield, records fees, and handles claims |
| Treasury Layer | `Protocol Treasury` | Platform fees, gas cost, reserves, buyback/burn policy later |
| App Layer | `Investor and Operator Apps` | Landing, pool marketplace, partner portal, admin console |

## Modular Stack Diagram

```mermaid
flowchart TB
  A["Investor and Operator Apps"] --> B["Funding Pools"]
  B --> C["USDC Settlement"]
  C --> D["Revenue Oracle"]
  D --> E["Proof Telemetry"]
  E --> F["EV Asset Layer"]

  F --> F1["Infra Hub EV"]
  F --> F2["Energy EV"]
  F --> F3["Mobility EV"]

  E --> E1["OCPP"]
  E --> E2["Vendor APIs"]
  E --> E3["Fleet APIs"]

  D --> G["Dynamic Asset Twins"]
  C --> H["Protocol Treasury"]
  B --> I["SPL LPT"]
  G --> J["Dynamic cNFT"]
```

## Interactive Stack Component

The landing page should include an interactive stack component inspired by the 0G modular-stack pattern.

Preferred interaction:

- A central layered/isometric stack visual.
- Labels around the stack.
- Hover or click a module to highlight the layer.
- Right or bottom detail panel updates with:
  - module name
  - one-sentence purpose
  - input
  - output
  - related token or system

Default selected module:

- `Revenue Oracle`, because it explains the core trust bridge between real-world cashflow and on-chain yield.

Module detail example:

```text
Revenue Oracle
Input: OCPP sessions, fleet revenue, solar kWh, payment confirmations
Output: verified settlement batch
On-chain action: update cNFT checkpoint and distribute USDC yield
```

Desktop behavior:

- Stack visual on one side.
- Detail panel on the other.
- Module labels clickable.
- Active module uses mint/teal glow.

Mobile behavior:

- Stack visual becomes compact.
- Modules become horizontal chips or accordion rows.
- Detail panel appears below the selected module.

Do not use purple 0G styling. Keep Nemesis mint/teal/navy palette.

## Web3 Infrastructure Component Patterns

Reference:

- `https://dribbble.com/shots/27511694-Epoch-Protocol-Web3-Infrastructure-Platform`

Note:

- Dribbble may require human verification, so treat this as a direction reference, not a source to clone exactly.

Patterns to adapt for Nemesis:

| Pattern | Nemesis Use |
| --- | --- |
| Dark infrastructure panel | Explain protocol rails, oracle, and settlement in a serious technical surface |
| Metric cards | Show funded assets, kWh verified, pool TVL, uptime, settlement volume |
| Network topology card | Show assets -> telemetry -> oracle -> settlement -> investor |
| Code/API preview panel | Show sample OCPP event, settlement batch, or oracle payload |
| Layered module cards | Present EV Asset Layer, Proof Telemetry, Revenue Oracle, Funding Pools |
| Status pills | Mark `Verified`, `Funding`, `Active`, `Settling`, `Claimable` |
| Data table preview | Show pool rows, yield, risk tier, maturity, LPT supply |
| Timeline rail | Show deployment roadmap or pool lifecycle |

Recommended landing sections that can use these components:

- Protocol Stack
- Verified Asset Network
- Funding Pool Preview
- Oracle Proof Flow
- Settlement Dashboard Preview
- Deployment Roadmap

## Component Concepts for Landing

### 1. Protocol Command Center

A dark technical panel showing live-style protocol stats.

Metrics:

- Verified EV assets.
- kWh or km verified.
- Pool TVL.
- USDC settled.
- Average uptime.

Purpose:

- Make Nemesis feel like infrastructure, not just a marketing page.

### 2. Asset Network Map

Interactive topology card.

Nodes:

- Chargers.
- Solar and storage.
- Mobility fleets.
- Operator.
- Telemetry gateway.
- Revenue oracle.
- Investor pools.

Interaction:

- Hover a node to show what data it emits and which protocol module consumes it.

### 3. Oracle Payload Preview

Code-style panel with readable JSON.

Example:

```json
{
  "assetId": "infra-hub-001",
  "period": "2026-07-01",
  "kwh": 842.4,
  "grossRevenueUsdc": 126.36,
  "platformFeeUsdc": 2.52,
  "settlementStatus": "ready"
}
```

Purpose:

- Explain trust bridge between physical infrastructure and on-chain settlement.

### 4. Pool Card System

Cards representing funding opportunities.

Fields:

- Asset class.
- Operator.
- Target raise.
- Funded percent.
- Expected yield range.
- Risk tier.
- Maturity.
- Status.

Interaction:

- Hover highlights associated asset type and proof source.
- Click opens pool detail later.

### 5. Pool Lifecycle Timeline

Horizontal or vertical timeline.

Steps:

1. Asset submitted.
2. Admin verified.
3. Pool opened.
4. USDC funded.
5. Asset productive.
6. Oracle batch approved.
7. Yield claimable.

Use this to make the protocol flow concrete.

```mermaid
flowchart LR
  A["Asset Submitted"] --> B["Admin Verified"]
  B --> C["Pool Opened"]
  C --> D["USDC Funded"]
  D --> E["Asset Productive"]
  E --> F["Oracle Batch Approved"]
  F --> G["Yield Claimable"]
```

## Interactive Stack Data Model

```ts
type StackModule = {
  id: string;
  label: string;
  title: string;
  purpose: string;
  input: string;
  output: string;
  system: "off-chain" | "on-chain" | "hybrid";
  related: string[];
};
```

Initial module list:

- `ev-asset-layer`
- `proof-telemetry`
- `dynamic-asset-twins`
- `funding-pools`
- `revenue-oracle`
- `usdc-settlement`
- `protocol-treasury`
- `investor-operator-apps`

## Landing CTA Model

Primary actions:

- Investor: `Explore Pools` or `Start Investing`.
- Partner/operator: `Onboard Infrastructure`.
- Reader/community: `Read Docs`.
- Global navbar CTA: `Launch App`.

Do not make all CTAs equal. The landing page should push toward the first product surface:

1. Explore product/pools.
2. Onboard infrastructure.
3. Read docs.

## Visual Rules for Rebuild

- Use real EV infrastructure imagery or high-quality generated imagery relevant to charging hubs, depots, fleets, or solar+battery assets.
- Avoid generic crypto visuals.
- Avoid purple/blue Web3 gradients.
- Keep teal/mint as accent, not entire page.
- Use dark navy for serious finance/protocol actions.
- Use card radius at 8px or less for repeated product cards, unless preserving the prototype's larger soft cards in landing-only contexts.
- Use tabular numbers for yield, TVL, pool progress, kWh, uptime, and utilization.
