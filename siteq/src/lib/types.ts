export type UserRole =
  | "owner"
  | "office"
  | "project_manager"
  | "team_leader"
  | "worker";

export type ProjectStageId =
  | "setup"
  | "sswp"
  | "protection"
  | "materials"
  | "boarding"
  | "fixings"
  | "basecoat"
  | "primer"
  | "finish"
  | "snagging"
  | "completion"
  | "payment_request"
  | "closed";

export type StageApprovalStatus = "pending" | "approved" | "rejected" | "locked";

export type PhotoCategory =
  | "before"
  | "materials"
  | "boarding"
  | "fixings"
  | "mesh"
  | "finish"
  | "snags"
  | "completion";

export type SnagStatus =
  | "new"
  | "assigned"
  | "in_progress"
  | "waiting_approval"
  | "closed";

export type ProjectType = "ewi" | "icf" | "mixed";

export type PaymentStatus = "blocked" | "ready" | "requested" | "paid";

export interface Company {
  id: string;
  name: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyId: string;
  avatarUrl?: string;
}

export interface Team {
  id: string;
  name: string;
  leaderId: string;
  memberIds: string[];
  performanceScore: number;
}

export interface ChecklistItem {
  id: string;
  label: string;
  required: boolean;
  completed: boolean;
}

export interface PhotoEvidence {
  id: string;
  projectId: string;
  stageId: ProjectStageId;
  category: PhotoCategory;
  url: string;
  caption?: string;
  uploadedBy: string;
  uploadedAt: string;
  gps?: { lat: number; lng: number };
}

export interface ProjectStage {
  id: ProjectStageId;
  approvalStatus: StageApprovalStatus;
  requiredPhotos: number;
  uploadedPhotos: number;
  checklist: ChecklistItem[];
  approvedBy?: string;
  approvedAt?: string;
  rejectionReason?: string;
  startedAt?: string;
  completedAt?: string;
}

export interface Snag {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: SnagStatus;
  assignedTo?: string;
  deadline?: string;
  createdAt: string;
  beforePhotoId?: string;
  afterPhotoId?: string;
  location?: string;
}

export interface PaymentMilestone {
  id: string;
  projectId: string;
  stageId: ProjectStageId;
  label: string;
  amount: number;
  status: PaymentStatus;
  blockedReason?: string;
}

export interface Project {
  id: string;
  companyId: string;
  address: string;
  type: ProjectType;
  teamId: string;
  currentStageId: ProjectStageId;
  progressPercent: number;
  contractValue: number;
  paidAmount: number;
  stages: ProjectStage[];
  snagsOpen: number;
  paymentBlocked: boolean;
  startedAt: string;
  targetCompletion?: string;
  notes?: string;
}

export interface AIPriority {
  id: string;
  severity: "critical" | "high" | "medium" | "low";
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  financialImpact?: number;
  projectId?: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  actionHref?: string;
  type: "blocker" | "approval" | "snag" | "payment" | "reminder";
}

export interface CalendarEvent {
  id: string;
  title: string;
  projectId?: string;
  date: string;
  type: "inspection" | "delivery" | "deadline" | "weather";
}
