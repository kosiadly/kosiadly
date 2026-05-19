export const PROJECT_STAGES = [
  { name: "SETUP", label: "Setup", order: 0, description: "Project initialization and planning" },
  { name: "SSWP", label: "SSWP", order: 1, description: "Site-Specific Work Plan" },
  { name: "PROTECTION", label: "Protection", order: 2, description: "Surface and area protection" },
  { name: "MATERIALS", label: "Materials", order: 3, description: "Materials delivery and check" },
  { name: "BOARDING", label: "Boarding", order: 4, description: "Insulation board installation" },
  { name: "FIXINGS", label: "Fixings", order: 5, description: "Mechanical fixings installation" },
  { name: "BASECOAT", label: "Basecoat", order: 6, description: "Basecoat and mesh application" },
  { name: "PRIMER", label: "Primer", order: 7, description: "Primer coat application" },
  { name: "FINISH", label: "Finish", order: 8, description: "Final render / finish coat" },
  { name: "SNAGGING", label: "Snagging", order: 9, description: "Defects and remediation" },
  { name: "COMPLETION", label: "Completion", order: 10, description: "Final inspection and sign-off" },
  { name: "PAYMENT_REQUEST", label: "Payment Request", order: 11, description: "Invoice and payment submission" },
  { name: "CLOSED", label: "Closed", order: 12, description: "Project complete and archived" },
] as const;

export const STAGE_CHECKLISTS: Record<string, string[]> = {
  SETUP: [
    "Site survey completed",
    "Project plan created",
    "Risk assessment done",
    "Team assigned",
    "Client briefing completed",
  ],
  SSWP: [
    "SSWP document uploaded",
    "Method statement reviewed",
    "Safety briefing completed",
    "PPE requirements confirmed",
    "Emergency procedures documented",
  ],
  PROTECTION: [
    "Windows protected",
    "Doors protected",
    "Ground protection installed",
    "Scaffolding inspected",
    "Adjacent areas secured",
  ],
  MATERIALS: [
    "Materials ordered",
    "Delivery confirmed",
    "Materials inspected on arrival",
    "Storage arranged properly",
    "Quantities verified against plan",
  ],
  BOARDING: [
    "Substrate prepared",
    "Adhesive applied correctly",
    "Boards aligned and level",
    "Gaps filled and sealed",
    "Board installation photos taken",
  ],
  FIXINGS: [
    "Fixing pattern confirmed",
    "Correct fixings used",
    "Fixings installed to depth",
    "Pull-out test completed",
    "Fixing installation documented",
  ],
  BASECOAT: [
    "Surface cleaned and prepped",
    "Mesh embedded correctly",
    "Basecoat thickness verified",
    "Overlap at joints confirmed",
    "Basecoat curing time recorded",
  ],
  PRIMER: [
    "Basecoat fully cured",
    "Surface dust removed",
    "Primer applied evenly",
    "Coverage confirmed",
    "Drying time recorded",
  ],
  FINISH: [
    "Primer fully cured",
    "Finish coat applied evenly",
    "Colour matches specification",
    "Texture consistent throughout",
    "Final finish photos taken",
  ],
  SNAGGING: [
    "Full inspection completed",
    "All snags documented with photos",
    "Snags assigned to team",
    "Remediation timeline agreed",
    "Re-inspection scheduled",
  ],
  COMPLETION: [
    "All snags resolved",
    "Final walkthrough completed",
    "Client sign-off obtained",
    "Warranty documents prepared",
    "Handover pack compiled",
  ],
  PAYMENT_REQUEST: [
    "All stage approvals obtained",
    "Invoice prepared",
    "Evidence pack compiled",
    "Payment request submitted",
    "Client acknowledged receipt",
  ],
  CLOSED: [
    "Payment received in full",
    "Project archived",
    "Final documentation stored",
  ],
};

export const PHOTO_CATEGORIES = [
  { value: "BEFORE", label: "Before" },
  { value: "MATERIALS", label: "Materials" },
  { value: "BOARDING", label: "Boarding" },
  { value: "FIXINGS", label: "Fixings" },
  { value: "MESH", label: "Mesh" },
  { value: "BASECOAT", label: "Basecoat" },
  { value: "PRIMER", label: "Primer" },
  { value: "FINISH", label: "Finish" },
  { value: "SNAG", label: "Snag" },
  { value: "COMPLETION", label: "Completion" },
  { value: "GENERAL", label: "General" },
] as const;

export const USER_ROLES = [
  { value: "OWNER", label: "Owner", description: "Full access, company overview" },
  { value: "OFFICE", label: "Office Staff", description: "Admin, tracking, approvals" },
  { value: "PROJECT_MANAGER", label: "Project Manager", description: "Quality control, stage approvals" },
  { value: "TEAM_LEADER", label: "Team Leader", description: "Task management, uploads" },
  { value: "WORKER", label: "Worker", description: "Daily tasks, photo uploads" },
] as const;

export const SNAG_STATUSES = [
  { value: "NEW", label: "New" },
  { value: "ASSIGNED", label: "Assigned" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "WAITING_APPROVAL", label: "Waiting Approval" },
  { value: "CLOSED", label: "Closed" },
] as const;
