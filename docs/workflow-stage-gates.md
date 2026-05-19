# SITEQ Workflow and Stage Gates

## Stage Sequence

All projects progress through this ordered lifecycle:

1. Setup
2. SSWP
3. Protection
4. Materials
5. Boarding
6. Fixings
7. Basecoat
8. Primer
9. Finish
10. Snagging
11. Completion
12. Payment Request
13. Closed

## Stage Gate Rule

Each stage has a mandatory gate with three requirements:

1. required photos uploaded
2. required checklist complete
3. approver sign-off

If any requirement fails:

- stage status becomes `blocked`
- next stage cannot start
- linked payment milestone remains locked

## Recommended Stage Status Model

- `not_started`
- `in_progress`
- `awaiting_approval`
- `approved`
- `rejected`
- `blocked`

## Payment Locking Logic

Payment release can only occur when:

- relevant stage(s) are approved
- no blocking snags remain open against payment-critical scopes
- required evidence pack is complete

If evidence or approval is missing, payment status remains:

- `blocked_missing_evidence` or
- `blocked_pending_approval`

## Evidence Rules

Each stage should define:

- minimum required photo count
- required photo categories
- mandatory checklist items
- required approver role

Example categories:

- before
- materials
- boarding
- fixings
- mesh
- finish
- snags
- completion

## Required Audit Trail

For every stage decision, persist:

- actor (user id and role)
- timestamp
- decision (approve/reject/request changes)
- reason/comment
- evidence snapshot reference

This supports accountability, dispute resolution, and payment protection.

## Suggested Data Shape (Reference)

```json
{
  "projectStage": {
    "projectId": "proj_123",
    "stage": "basecoat",
    "status": "awaiting_approval",
    "requiredPhotos": 8,
    "uploadedPhotos": 8,
    "checklistComplete": true,
    "approval": {
      "requiredRole": "project_manager",
      "approvedBy": null,
      "approvedAt": null
    },
    "paymentLock": {
      "isLocked": true,
      "reason": "pending_approval"
    }
  }
}
```
