# SITEQ

**Evidence-first construction operating system** for EWI & ICF contractors.

> No proof = no payment.

## Overview

SITEQ helps construction companies manage projects with less chaos, faster payments, full evidence, and complete visibility. It is built specifically for external wall insulation (EWI) and insulated concrete formwork (ICF) workflows — not generic project tracking.

## Quick start

```bash
cd siteq
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use **Sign in** or **View demo**, then switch roles from the sidebar to explore Owner, Office, PM, Team Leader, and Worker experiences.

## Core philosophy

- Every stage requires **photos**, **checklist**, and **approval**
- Without approval: next stage locked, **payment blocked**
- AI prioritizes blockers by **financial impact**

## Platform modules

| Module | Status |
|--------|--------|
| Authentication (UI) | Demo login |
| Role-based dashboards | Owner, Office, PM, Team Leader, Worker |
| Projects & 13-stage workflow | EWI/ICF pipeline |
| Photo evidence | Mobile upload with GPS/category |
| Snagging | Full status workflow |
| Payments | Blocked vs ready release |
| AI priority engine | Missing evidence, delays, blockers |
| Teams, Calendar, Reports, Search | Foundation UI |

## Tech stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- Mobile-first PWA manifest

## Design

- Primary: `#0f3f63` (construction blue)
- Layout: title + actions (top), content (middle), AI alerts (right)
- Inspired by Linear, Notion, Monday — built for construction

## Architecture (SaaS-ready)

Types and domain models in `siteq/src/lib/types.ts` support multi-tenant companies, teams, and future features (voice notes, AI inspection, WhatsApp, OCR, client portal).

See [siteq/README.md](siteq/README.md) for development details.
