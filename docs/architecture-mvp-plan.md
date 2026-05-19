# SITEQ Architecture and MVP Plan

## 1) Architecture Principles

Architecture must be:

- evidence-first
- workflow-enforcing
- role-aware
- mobile-first
- SaaS multi-tenant ready
- extensible for AI and integrations

## 2) Logical Domain Model

Core domains:

- identity and access
- projects and stages
- evidence and checklists
- snags and quality
- approvals and payments
- notifications and automations
- reporting and analytics
- AI insights and prioritization

## 3) Suggested Service Boundaries (Conceptual)

- `identity-service`
- `project-service`
- `evidence-service`
- `quality-service` (snags + checklists)
- `approval-payment-service`
- `notification-service`
- `reporting-service`
- `ai-ops-service`

These can start as modules in a modular monolith and evolve into separate
services when scale requires.

## 4) Data and Event Strategy

Use a relational core for transactional integrity plus asynchronous domain
events for automation and AI processing.

Critical guarantees:

- stage gate checks are transactional
- payment locks derive from verified stage state
- all approval decisions are immutable-audited

## 5) AI Operations Layer

AI should consume normalized operational signals:

- schedule variance
- evidence completeness
- snag recurrence
- payment blockers
- team throughput
- weather and external risk inputs

Primary AI outputs:

- risk score per project
- financial priority queue
- recommended next actions
- executive summaries

## 6) MVP Scope (Phase 1)

Must-have MVP features:

1. auth + role-based access
2. project creation and assignment
3. stage workflow with gate logic
4. mobile photo evidence upload with metadata
5. checklist completion and approval flow
6. snag creation and lifecycle tracking
7. payment blocker and release readiness status
8. role-based dashboards (owner, office, PM, worker-lite)
9. actionable notifications

## 7) Phase 2 Expansion

- advanced reporting
- AI prioritization engine
- smart global search
- calendar workflows
- deeper team productivity analytics

## 8) Future-Ready Interfaces

Reserve interface points for:

- WhatsApp connectors
- supplier APIs
- invoice OCR pipeline
- drone media ingestion
- client/subcontractor portals

## 9) Quality and Reliability Guardrails

- all critical mutations write audit logs
- idempotent event handling for notifications/automation
- optimistic UI for mobile evidence uploads
- offline-tolerant upload queue for weak connectivity
- strict authorization checks per tenant and role
