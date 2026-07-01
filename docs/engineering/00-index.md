# Engineering Docs Index

## Purpose

This folder is the pre-code engineering foundation for Nemesis. Every major implementation decision should either be traceable to these docs or create an update to them.

## Working Order

1. Fill the product brief with the target user, painful problem, wedge, and non-goals.
2. Pick architecture principles before choosing frameworks.
3. Draft one system design for the first product slice.
4. Define API and data contracts for only that slice.
5. Run the quality, security, UX, and debugging checklists before writing code.
6. Record irreversible or expensive decisions as ADRs.

## Nemesis Protocol Docs

- [Product Brief](01-product-brief.md)
- [Architecture Principles](02-architecture-principles.md)
- [Nemesis Protocol Overview](09-nemesis-protocol-overview.md)
- [Asset Classes and Onboarding Standards](10-asset-classes-and-standards.md)
- [Tokenomics and Token System](11-tokenomics.md)
- [Oracle and Cashflow Settlement](12-oracle-cashflow-settlement.md)
- [Roles and Product Surfaces](13-roles-and-product-surfaces.md)
- [Glossary](14-glossary.md)
- [Open Questions and Grilling Checklist](15-open-questions-and-grilling-checklist.md)
- [Brand and Landing UI Foundation](16-brand-and-landing-ui-foundation.md)
- [Deployment and Integration Roadmap](17-deployment-and-integration-roadmap.md)
- [Recommended Tech Stack](18-recommended-tech-stack.md)
- [Launch App Product Plan](19-launch-app-product-plan.md)
- [Investor Dashboard Product Spec](20-investor-dashboard-product-spec.md)
- [Landing Page Implementation Notes](21-landing-page-implementation-notes.md)
- [ADR 0001: Asset Token Representation](adr/0001-asset-token-representation.md)
- [ADR 0002: Oracle Batch Updates](adr/0002-oracle-batch-updates.md)

## Definition of Ready for Code

A feature is ready for implementation when:

- The user problem and success metric are clear.
- Inputs, outputs, failure modes, and ownership are written down.
- Data lifecycle and privacy expectations are understood.
- The interface behavior is specified for loading, empty, error, and success states.
- The review checklist has no unresolved critical questions.

## Nemesis-Specific Definition of Ready

Before implementation starts, each first-slice feature must answer:

- Which asset class does it serve: Infra Hub EV, Energy EV, or Mobility EV?
- Which role uses it: yield seeker, asset partner/operator, admin, or protocol oracle?
- Which token is touched: cNFT, pool LPT, `$NEMESIS`, USDC, or none?
- Which off-chain data becomes on-chain state?
- Who is legally responsible for asset custody, revenue collection, and investor repayment?
- Which external standard/API is required for asset telemetry?

## Diagram Rule

For every protocol flow, deployment flow, user journey, oracle path, funding path, or settlement path, create a Mermaid diagram in the relevant engineering doc. Text-only flow descriptions are allowed only as support, not as the primary representation.

## Documentation Rules

- Prefer boring clarity over impressive vocabulary.
- Mark assumptions explicitly.
- Keep decisions close to the feature they affect.
- Update docs when reality disproves the plan.
- Delete stale docs instead of preserving misleading history.
