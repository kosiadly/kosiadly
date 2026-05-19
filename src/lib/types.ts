import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
      image?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: string;
    id: string;
  }
}

export type ProjectWithRelations = {
  id: string;
  name: string;
  address: string;
  postcode: string | null;
  city: string | null;
  projectType: string;
  status: string;
  priority: string;
  progress: number;
  startDate: string | null;
  targetEndDate: string | null;
  actualEndDate: string | null;
  budget: number | null;
  notes: string | null;
  clientName: string | null;
  clientPhone: string | null;
  clientEmail: string | null;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  managerId: string | null;
  teamId: string | null;
  manager?: { id: string; name: string; email: string } | null;
  team?: { id: string; name: string; color: string } | null;
  stages?: StageWithRelations[];
  _count?: {
    photos: number;
    snags: number;
    payments: number;
  };
};

export type StageWithRelations = {
  id: string;
  projectId: string;
  stageName: string;
  stageOrder: number;
  status: string;
  startedAt: string | null;
  completedAt: string | null;
  notes: string | null;
  checklist?: ChecklistItemType[];
  approval?: ApprovalType | null;
  _count?: {
    photos: number;
  };
};

export type ChecklistItemType = {
  id: string;
  stageId: string;
  label: string;
  isRequired: boolean;
  isCompleted: boolean;
  completedAt: string | null;
  completedById: string | null;
};

export type ApprovalType = {
  id: string;
  stageId: string;
  status: string;
  approverId: string | null;
  approvedAt: string | null;
  rejectedAt: string | null;
  rejectionReason: string | null;
};

export type SnagType = {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  severity: string;
  status: string;
  location: string | null;
  deadline: string | null;
  resolvedAt: string | null;
  createdAt: string;
  reportedBy?: { id: string; name: string } | null;
  assignedTo?: { id: string; name: string } | null;
  photos?: PhotoType[];
  project?: { id: string; name: string; address: string };
};

export type PhotoType = {
  id: string;
  url: string;
  thumbnailUrl: string | null;
  fileName: string;
  category: string;
  caption: string | null;
  latitude: number | null;
  longitude: number | null;
  takenAt: string | null;
  createdAt: string;
  uploadedBy?: { id: string; name: string } | null;
};

export type PaymentType = {
  id: string;
  projectId: string;
  amount: number;
  description: string | null;
  status: string;
  invoiceRef: string | null;
  blockedReason: string | null;
  requestedAt: string;
  approvedAt: string | null;
  paidAt: string | null;
  project?: { id: string; name: string; address: string };
};

export type NotificationType = {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  actionUrl: string | null;
  createdAt: string;
};

export type DashboardStats = {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  totalSnags: number;
  openSnags: number;
  totalPaymentsPending: number;
  totalPaymentsPaid: number;
  blockedPayments: number;
  missingEvidence: number;
  awaitingApproval: number;
};
