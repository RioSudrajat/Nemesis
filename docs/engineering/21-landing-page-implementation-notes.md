# Landing Page Implementation Notes

## Current Implementation

Frontend app:

- `apps/web`

Landing page:

- `apps/web/src/app/page.tsx`

Launch App placeholder:

- `apps/web/src/app/app/page.tsx`

Brand logo:

- `assets/brand/nemesis-protocol-logo.png`
- `apps/web/public/brand/nemesis-protocol-logo.png`

## Implemented Stack

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- Plus Jakarta Sans.
- `lucide-react` icons.

## Navbar Decision

The navbar keeps the prototype's visual style:

- Fixed top position.
- White translucent pill.
- Left logo + `NEMESIS×`.
- Center links.
- Dark navy `Launch App` CTA.

Recommended nav links implemented:

| Link | Target | Reason |
| --- | --- | --- |
| `Stack` | `#stack` | Explains technical architecture early. |
| `Pools` | `#pools` | Shows investor-facing product surface. |
| `Proof` | `#proof` | Explains oracle and telemetry trust flow. |
| `Roadmap` | `#roadmap` | Communicates frontend -> backend -> smart contract sequence. |

Why not `News`, `Docs`, `Community` yet:

- Those links existed in the old prototype but do not represent final product structure.
- They can be added later when real pages exist.
- The landing page should drive users toward protocol understanding and `Launch App`.

## Landing Sections

```mermaid
flowchart TD
  A["Navbar"] --> B["Hero"]
  B --> C["Protocol Command Center"]
  C --> D["Modular Stack"]
  D --> E["Funding Pools Preview"]
  E --> F["Proof Flow"]
  F --> G["Token System"]
  G --> H["Deployment Roadmap"]
  H --> I["Footer"]
```

## Color Rules

Implemented palette:

- Navy: `#111827`
- Ink: `#07140f`
- Teal: `#14b8a6`
- Mint: `#b9f8d7`
- Aqua: `#2dd4bf`
- Off-white: `#f7fffb`
- Zinc: `#f4f4f5`
- Gray: `#6b7280`
- Slate: `#374151`

Avoid:

- Purple/blue Web3 gradients.
- One-note saturated crypto palettes.
- Overly colorful AI/SaaS visual noise.

## Launch App Placeholder

The `/app` route exists so the landing CTA does not dead-end.

Current placeholder surfaces:

- Investor Dashboard.
- Partner Portal.
- Admin Console.

Next frontend milestone:

- Replace placeholder with the mock investor dashboard defined in `20-investor-dashboard-product-spec.md`.

