# SITEQ — Construction Management Platform

Evidence-first construction operating system for EWI & ICF contractors.

## Overview

SITEQ helps construction companies manage projects with less chaos, faster payments, full evidence, better quality control, and complete visibility. The core philosophy: **NO PROOF = NO PAYMENT**.

## Features

- **Role-based access** — Owner, Office, Project Manager, Team Leader, Worker views
- **Project management** — Full lifecycle tracking across 13 construction stages
- **Photo evidence system** — Upload, auto-categorize, GPS/timestamp metadata
- **Stage-gated workflow** — Checklists and approvals required before progression
- **Snagging system** — Track defects with severity, assignment, and before/after evidence
- **Payment tracking** — Evidence-linked payment release with approval gates
- **AI insights** — Smart alerts for missing evidence, blocked payments, and risks
- **Team management** — Organize workers into teams with role-based permissions
- **Notifications** — Actionable, contextual alerts

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** SQLite via Prisma ORM 7
- **Auth:** NextAuth.js
- **UI:** Radix UI primitives, Lucide icons

## Getting Started

```bash
# Install dependencies
npm install

# Push database schema
npx prisma db push

# Start development server
npm run dev

# Seed demo data (visit in browser or curl)
curl http://localhost:3000/api/seed
```

## Demo Accounts

After seeding, use these credentials (password: `demo123`):

| Role | Email |
|------|-------|
| Owner | owner@siteq.co.uk |
| Office | office@siteq.co.uk |
| Project Manager | pm@siteq.co.uk |
| Team Leader | leader@siteq.co.uk |
| Worker | worker@siteq.co.uk |

## Project Structure

```
src/
├── app/
│   ├── (auth)/login/          # Login page
│   ├── (dashboard)/           # Main app pages
│   │   ├── projects/          # Projects list & detail
│   │   ├── photos/            # Photo gallery
│   │   ├── snags/             # Snag tracking
│   │   ├── teams/             # Team management
│   │   ├── payments/          # Payment tracking
│   │   └── notifications/     # Notification center
│   └── api/                   # API routes
├── components/
│   ├── layout/                # App shell, sidebar, topbar
│   └── ui/                    # Reusable UI components
├── lib/                       # Utilities, constants, auth config
└── generated/prisma/          # Generated Prisma client
```

## Construction Workflow Stages

1. Setup → 2. SSWP → 3. Protection → 4. Materials → 5. Boarding → 6. Fixings → 7. Basecoat → 8. Primer → 9. Finish → 10. Snagging → 11. Completion → 12. Payment Request → 13. Closed

Each stage requires: evidence photos, completed checklists, and manager approval before the next stage unlocks.
