# SITEQ Module Specifications

This document defines minimum behavior and responsibilities for each required
module.

## 1) Authentication

Responsibilities:

- secure login/logout
- role-based access control
- tenant/company scoping
- session and device security

Core roles:

- owner
- office
- project_manager
- team_leader
- worker

## 2) Dashboard

Responsibilities:

- role-specific overview
- blockers and priorities at top
- actionable cards, not passive charts

Owner dashboard KPIs:

- revenue/profit trend
- blocked payments
- delayed projects
- repeat snag hotspots
- low-performance teams

## 3) Projects

Each project record must include:

- address
- project type
- assigned team
- progress
- evidence
- stages
- payments
- snags
- materials
- notes
- approvals

## 4) Photo Evidence

Required capabilities:

- fast mobile uploads
- auto-tagging by stage/category
- timestamp capture
- GPS metadata capture
- per-stage evidence completeness tracking

Photos must be queryable by:

- project
- stage
- date
- uploader
- tag/category

## 5) Stage Tracking

Capabilities:

- ordered workflow stages
- stage lock/unlock logic
- gate checks for photos/checklist/approval
- stage history timeline

## 6) Checklists

Capabilities:

- stage-specific templates
- required vs optional checks
- pass/fail and notes
- completion score visibility

## 7) Snagging

Snag fields:

- photo
- description
- assigned person
- deadline
- status
- before/after evidence

Status model:

- New
- Assigned
- In Progress
- Waiting Approval
- Closed

## 8) Approvals

Capabilities:

- role-based approval rules
- fast approve/reject actions
- rejection reasons
- full audit trail

## 9) Payments

Capabilities:

- milestone mapping to stages
- payment readiness checks
- blocker reasons
- release tracking and history

Non-negotiable:

- payment cannot progress without required evidence and approvals

## 10) Reports

Outputs:

- project health summary
- evidence completeness report
- payment readiness report
- snag aging and closure rates
- team productivity snapshots

## 11) Notifications

Capabilities:

- event-driven and role-targeted notifications
- calm, actionable wording
- deep links to blocked item
- deduplication to avoid spam

## 12) Teams

Capabilities:

- crew setup and assignment
- workload view
- skill/certification metadata
- performance trend indicators

## 13) Workers

Capabilities:

- worker profiles
- role and assignment visibility
- task feed optimized for mobile
- evidence contribution history

## 14) Calendar

Capabilities:

- project schedules
- deadline visibility
- snag due dates
- approval windows and reminders

## 15) Cross-Module Contracts

Every module should integrate around common ids:

- `companyId`
- `projectId`
- `stageId`
- `taskId`
- `snagId`
- `paymentId`
- `userId`

All critical events should publish domain events, for example:

- `stage.approval_requested`
- `stage.approved`
- `stage.blocked`
- `payment.blocked`
- `payment.released`
- `snag.overdue`
- `evidence.missing`
