import type { PhotoCategory, ProjectStageId, UserRole } from "./types";

export const BRAND = {
  primary: "#0f3f63",
  primaryLight: "#1a5a8a",
  primaryDark: "#0a2d47",
} as const;

export const PROJECT_STAGES: {
  id: ProjectStageId;
  label: string;
  shortLabel: string;
  order: number;
}[] = [
  { id: "setup", label: "Setup", shortLabel: "Setup", order: 1 },
  { id: "sswp", label: "SSWP", shortLabel: "SSWP", order: 2 },
  { id: "protection", label: "Protection", shortLabel: "Protect", order: 3 },
  { id: "materials", label: "Materials", shortLabel: "Materials", order: 4 },
  { id: "boarding", label: "Boarding", shortLabel: "Board", order: 5 },
  { id: "fixings", label: "Fixings", shortLabel: "Fixings", order: 6 },
  { id: "basecoat", label: "Basecoat", shortLabel: "Base", order: 7 },
  { id: "primer", label: "Primer", shortLabel: "Primer", order: 8 },
  { id: "finish", label: "Finish", shortLabel: "Finish", order: 9 },
  { id: "snagging", label: "Snagging", shortLabel: "Snag", order: 10 },
  { id: "completion", label: "Completion", shortLabel: "Complete", order: 11 },
  { id: "payment_request", label: "Payment Request", shortLabel: "Pay", order: 12 },
  { id: "closed", label: "Closed", shortLabel: "Closed", order: 13 },
];

export const PHOTO_CATEGORIES: { id: PhotoCategory; label: string }[] = [
  { id: "before", label: "Before" },
  { id: "materials", label: "Materials" },
  { id: "boarding", label: "Boarding" },
  { id: "fixings", label: "Fixings" },
  { id: "mesh", label: "Mesh" },
  { id: "finish", label: "Finish" },
  { id: "snags", label: "Snags" },
  { id: "completion", label: "Completion" },
];

export const SNAG_STATUSES = [
  "new",
  "assigned",
  "in_progress",
  "waiting_approval",
  "closed",
] as const;

export const ROLES: { id: UserRole; label: string; dashboardPath: string }[] = [
  { id: "owner", label: "Owner", dashboardPath: "/owner" },
  { id: "office", label: "Office", dashboardPath: "/office" },
  { id: "project_manager", label: "Project Manager", dashboardPath: "/pm" },
  { id: "team_leader", label: "Team Leader", dashboardPath: "/team-leader" },
  { id: "worker", label: "Worker", dashboardPath: "/worker" },
];

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/projects", label: "Projects", icon: "FolderKanban" },
  { href: "/snags", label: "Snags", icon: "AlertTriangle" },
  { href: "/payments", label: "Payments", icon: "CreditCard" },
  { href: "/teams", label: "Teams", icon: "Users" },
  { href: "/calendar", label: "Calendar", icon: "Calendar" },
  { href: "/reports", label: "Reports", icon: "BarChart3" },
] as const;
