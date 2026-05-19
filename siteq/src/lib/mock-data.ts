import { PROJECT_STAGES } from "./constants";
import type {
  CalendarEvent,
  Company,
  Notification,
  PaymentMilestone,
  PhotoEvidence,
  Project,
  ProjectStage,
  Snag,
  Team,
  User,
} from "./types";

export const demoCompany: Company = {
  id: "co-1",
  name: "Premier EWI Ltd",
};

export const demoUsers: User[] = [
  {
    id: "u-1",
    name: "James Mitchell",
    email: "james@premierewi.co.uk",
    role: "owner",
    companyId: "co-1",
  },
  {
    id: "u-2",
    name: "Sarah Chen",
    email: "sarah@premierewi.co.uk",
    role: "office",
    companyId: "co-1",
  },
  {
    id: "u-3",
    name: "Mike O'Brien",
    email: "mike@premierewi.co.uk",
    role: "project_manager",
    companyId: "co-1",
  },
  {
    id: "u-4",
    name: "Tom Walsh",
    email: "tom@premierewi.co.uk",
    role: "team_leader",
    companyId: "co-1",
  },
  {
    id: "u-5",
    name: "Dave Murphy",
    email: "dave@premierewi.co.uk",
    role: "worker",
    companyId: "co-1",
  },
];

export const demoTeams: Team[] = [
  {
    id: "team-1",
    name: "Alpha Crew",
    leaderId: "u-4",
    memberIds: ["u-5", "u-5"],
    performanceScore: 92,
  },
  {
    id: "team-2",
    name: "Bravo Crew",
    leaderId: "u-4",
    memberIds: ["u-5"],
    performanceScore: 78,
  },
];

function buildStages(
  currentIndex: number,
  overrides?: Partial<Record<string, Partial<ProjectStage>>>
): ProjectStage[] {
  return PROJECT_STAGES.map((s, i) => {
    const base: ProjectStage = {
      id: s.id,
      approvalStatus:
        i < currentIndex
          ? "approved"
          : i === currentIndex
            ? "pending"
            : "locked",
      requiredPhotos: 4,
      uploadedPhotos: i < currentIndex ? 4 : i === currentIndex ? 2 : 0,
      checklist: [
        { id: `${s.id}-1`, label: "Site safety verified", required: true, completed: i <= currentIndex },
        { id: `${s.id}-2`, label: "Materials on site photographed", required: true, completed: i < currentIndex },
        { id: `${s.id}-3`, label: "Quality checklist signed", required: true, completed: i < currentIndex },
      ],
    };
    return { ...base, ...overrides?.[s.id] };
  });
}

export const demoProjects: Project[] = [
  {
    id: "proj-1",
    companyId: "co-1",
    address: "42 Oakfield Road, Manchester M20 3FB",
    type: "ewi",
    teamId: "team-1",
    currentStageId: "basecoat",
    progressPercent: 58,
    contractValue: 48500,
    paidAmount: 22000,
    stages: buildStages(6, {
      basecoat: {
        approvalStatus: "pending",
        uploadedPhotos: 2,
        rejectionReason: undefined,
      },
    }),
    snagsOpen: 2,
    paymentBlocked: true,
    startedAt: "2026-02-10",
    targetCompletion: "2026-05-15",
  },
  {
    id: "proj-2",
    companyId: "co-1",
    address: "18 Riverside Court, Liverpool L1 8JQ",
    type: "icf",
    teamId: "team-2",
    currentStageId: "boarding",
    progressPercent: 38,
    contractValue: 72000,
    paidAmount: 18000,
    stages: buildStages(4),
    snagsOpen: 0,
    paymentBlocked: false,
    startedAt: "2026-03-01",
    targetCompletion: "2026-07-20",
  },
  {
    id: "proj-3",
    companyId: "co-1",
    address: "7 Meadow Lane, Leeds LS6 2AB",
    type: "ewi",
    teamId: "team-1",
    currentStageId: "finish",
    progressPercent: 82,
    contractValue: 35600,
    paidAmount: 28000,
    stages: buildStages(8, {
      finish: { approvalStatus: "pending", uploadedPhotos: 3 },
    }),
    snagsOpen: 4,
    paymentBlocked: true,
    startedAt: "2026-01-05",
    targetCompletion: "2026-04-30",
  },
];

export const demoSnags: Snag[] = [
  {
    id: "snag-1",
    projectId: "proj-1",
    title: "Corner bead alignment",
    description: "North-east corner bead needs adjustment before basecoat",
    status: "in_progress",
    assignedTo: "u-5",
    deadline: "2026-05-22",
    createdAt: "2026-05-18",
    location: "Rear elevation",
  },
  {
    id: "snag-2",
    projectId: "proj-1",
    title: "Window reveal gap",
    description: "3mm gap at bedroom window reveal — fill required",
    status: "assigned",
    assignedTo: "u-5",
    deadline: "2026-05-24",
    createdAt: "2026-05-17",
    location: "Front elevation, 1st floor",
  },
  {
    id: "snag-3",
    projectId: "proj-3",
    title: "Render colour mismatch",
    description: "Patch test area does not match approved sample",
    status: "waiting_approval",
    assignedTo: "u-4",
    deadline: "2026-05-20",
    createdAt: "2026-05-15",
    location: "Side elevation",
  },
];

export const demoPayments: PaymentMilestone[] = [
  {
    id: "pay-1",
    projectId: "proj-1",
    stageId: "basecoat",
    label: "Basecoat stage release",
    amount: 8500,
    status: "blocked",
    blockedReason: "Basecoat approval missing — 2 photos required",
  },
  {
    id: "pay-2",
    projectId: "proj-2",
    stageId: "boarding",
    label: "Boarding stage release",
    amount: 12000,
    status: "ready",
  },
  {
    id: "pay-3",
    projectId: "proj-3",
    stageId: "finish",
    label: "Finish stage release",
    amount: 6200,
    status: "blocked",
    blockedReason: "4 open snags must be closed before payment",
  },
];

export const demoPhotos: PhotoEvidence[] = [
  {
    id: "photo-1",
    projectId: "proj-1",
    stageId: "basecoat",
    category: "boarding",
    url: "/api/placeholder/400/300",
    uploadedBy: "u-5",
    uploadedAt: "2026-05-19T09:15:00Z",
    gps: { lat: 53.428, lng: -2.241 },
  },
  {
    id: "photo-2",
    projectId: "proj-1",
    stageId: "basecoat",
    category: "mesh",
    url: "/api/placeholder/400/300",
    uploadedBy: "u-5",
    uploadedAt: "2026-05-19T10:30:00Z",
    gps: { lat: 53.428, lng: -2.241 },
  },
];

export const demoNotifications: Notification[] = [
  {
    id: "n-1",
    title: "Payment blocked",
    body: "Basecoat approval missing — payment cannot be released for Oakfield Road.",
    createdAt: "2026-05-19T08:00:00Z",
    read: false,
    actionHref: "/projects/proj-1",
    type: "payment",
  },
  {
    id: "n-2",
    title: "Snag overdue",
    body: "Render colour mismatch at Meadow Lane — deadline was yesterday.",
    createdAt: "2026-05-19T07:30:00Z",
    read: false,
    actionHref: "/snags",
    type: "snag",
  },
  {
    id: "n-3",
    title: "Approval needed",
    body: "Mike O'Brien requested basecoat approval for 42 Oakfield Road.",
    createdAt: "2026-05-18T16:45:00Z",
    read: true,
    actionHref: "/projects/proj-1",
    type: "approval",
  },
];

export const demoCalendar: CalendarEvent[] = [
  {
    id: "cal-1",
    title: "Basecoat inspection — Oakfield Road",
    projectId: "proj-1",
    date: "2026-05-20",
    type: "inspection",
  },
  {
    id: "cal-2",
    title: "EPS delivery — Riverside Court",
    projectId: "proj-2",
    date: "2026-05-21",
    type: "delivery",
  },
  {
    id: "cal-3",
    title: "Heavy rain forecast — Leeds sites",
    date: "2026-05-22",
    type: "weather",
  },
];
