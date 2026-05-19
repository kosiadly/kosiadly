# SITEQ Application

Next.js application for the SITEQ construction management platform.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint

## Project structure

```
src/
├── app/              # Routes (App Router)
│   ├── (app)/        # Authenticated shell with sidebar + AI panel
│   ├── login/        # Auth UI
│   └── page.tsx      # Marketing landing
├── components/
│   ├── layout/       # AppShell, Sidebar, AlertPanel, PageHeader
│   ├── dashboard/    # Stat cards
│   ├── projects/     # Project cards, stage timeline
│   └── ui/           # Button, Card, Badge, ProgressBar
├── context/          # Role provider (demo)
└── lib/
    ├── types.ts      # Domain models
    ├── constants.ts  # Stages, roles, photo categories
    ├── mock-data.ts  # Demo data
    └── ai-priorities.ts  # AI priority engine
```

## Role routes

| Role | Path |
|------|------|
| Owner | `/owner` |
| Office | `/office` |
| Project Manager | `/pm` |
| Team Leader | `/team-leader` |
| Worker | `/worker` |

## Stage workflow

Setup → SSWP → Protection → Materials → Boarding → Fixings → Basecoat → Primer → Finish → Snagging → Completion → Payment Request → Closed

Each stage tracks required photos, checklist items, and approval status.

## Next steps (backend)

- PostgreSQL + Prisma schema from `types.ts`
- Auth (Clerk/Auth.js) with company tenancy
- S3/Cloudflare R2 for photo storage with GPS metadata
- Real-time notifications
- AI integrations for photo QC and risk prediction
