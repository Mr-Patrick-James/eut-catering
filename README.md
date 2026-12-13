<div align="center">

<img src="https://eut-catering.vercel.app/eut/assets/readme1-image.png" width="49%" />&nbsp;<img src="https://eut-catering.vercel.app/eut/assets/readme2-image.png" width="49%" />

<br /><br />

<img src="https://eut-catering.vercel.app/icons/icon-192x192.png" width="72" height="72" />

<br /><br />

# EUT CaterEase

**The Ultimate Catering Reservation System**

Eat · Unwind · Tea &nbsp;—&nbsp; Basa St, Naujan, Oriental Mindoro, Philippines

<br />

[![Live](https://img.shields.io/badge/Live-eut--catering.vercel.app-000000?style=flat-square&logo=vercel&logoColor=white)](https://eut-catering.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-000000?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-000000?style=flat-square&logo=typescript&logoColor=3178C6)](https://typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-000000?style=flat-square&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-000000?style=flat-square&logo=supabase&logoColor=3ECF8E)](https://supabase.com)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com)
[![PWA](https://img.shields.io/badge/PWA-Ready-000000?style=flat-square&logo=googlechrome&logoColor=white)](https://eut-catering.vercel.app)

</div>

---

## Overview

**EUT CaterEase** is a full-stack catering reservation system for EUT Snack House. Customers browse packages, pick a date on a live capacity calendar, and submit a reservation. Admins manage reservations, packages, menu, pricing, and reports from a dedicated dashboard.

Installable as a PWA — works offline, pinnable to your home screen.

---

## Stack

| | Technology |
|---|---|
| ![Next.js](https://img.shields.io/badge/-Next.js%2015-000?style=flat-square&logo=next.js) | App Router · React 19 · TypeScript 5 |
| ![Tailwind](https://img.shields.io/badge/-Tailwind%20CSS%20v4-000?style=flat-square&logo=tailwindcss&logoColor=38BDF8) | Utility-first styling · Neo-brutalist design system |
| ![Framer](https://img.shields.io/badge/-Framer%20Motion-000?style=flat-square&logo=framer&logoColor=white) | Page transitions · animated components |
| ![Supabase](https://img.shields.io/badge/-Supabase-000?style=flat-square&logo=supabase&logoColor=3ECF8E) | Postgres · Auth · RLS · real-time queries |
| ![Nodemailer](https://img.shields.io/badge/-Nodemailer-000?style=flat-square&logo=gmail&logoColor=white) | SMTP transactional email |
| ![Leaflet](https://img.shields.io/badge/-Leaflet-000?style=flat-square&logo=leaflet&logoColor=white) | Interactive map |
| ![jsPDF](https://img.shields.io/badge/-jsPDF-000?style=flat-square&logo=adobeacrobatreader&logoColor=white) | PDF / DOCX report exports |
| ![Vercel](https://img.shields.io/badge/-Vercel-000?style=flat-square&logo=vercel&logoColor=white) | Hosting · CI/CD |

---

## Routes

| Route | Description |
|---|---|
| `/` | Landing page — hero, packages, location, franchise |
| `/menu` | Catering packages catalog with checklist modal |
| `/franchise` | Reservation inquiry & booking form |
| `/tradition` | Our story |
| `/user/dashboard` | Customer portal — reservations, booking, menu |
| `/admin/dashboard` | Admin panel (role-gated) |
| `/reset-password` | Password reset handler |
| `/offline` | PWA offline fallback |
| `/api/send-email` | Server-side SMTP endpoint |

---

## Database

| Table | Purpose |
|---|---|
| `users` | Customers, staff, admins |
| `packages` | Catering tiers — checklist, images, base price |
| `menu_items` | 324 items across 32 categories |
| `reservations` | Pending → Confirmed → Completed / Cancelled |
| `daily_capacity` | 4 indoor · 2 outdoor slots per day (Postgres trigger) |
| `blocked_dates` | Admin-defined unavailable dates |

---

## Admin Dashboard

| Tab | Description |
|---|---|
| Dashboard | KPI cards · package popularity · event type breakdown |
| Calendar | Booking calendar with live capacity indicators |
| Reservations | Order board · status management · price summary |
| Clients | Customer list |
| Packages | CRUD · base price calculator · checklist editor |
| Menu & Pricing | CRUD for all 324 menu items |
| Reports | PDF / DOCX export |
| Broadcast | Bulk client notifications |
| Settings | Business config · staff & admin management |

---

## Getting Started

**1. Clone & install**
```bash
git clone https://github.com/Mr-Patrick-James/eut-catering.git
cd eut-catering
npm install
```

**2. Environment variables**
```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
SMTP_HOST=
SMTP_PORT=465
SMTP_USER=
SMTP_PASS=
SMTP_FROM=EUT CaterEase <your_email>
```

**3. Database setup**

Paste into the Supabase SQL editor:
```
supabase/schema.sql
supabase/seed_menu_items.sql
```

**4. Run**
```bash
npm run dev
```

---

## Deploy

```bash
npx vercel --prod
```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Mr-Patrick-James/eut-catering)

---

## Project Structure

```
eut-catering/
├── app/
│   ├── page.tsx              # Landing page
│   ├── admin/dashboard/      # Admin panel
│   ├── user/dashboard/       # Customer portal
│   ├── franchise/            # Booking form
│   ├── menu/                 # Packages catalog
│   └── api/send-email/       # SMTP route
├── components/
│   ├── admin/                # 24 admin components
│   ├── eut/sections/         # 10 landing page sections
│   └── user/                 # Customer components
├── lib/
│   └── supabase.ts           # Supabase client + TypeScript types
├── public/
│   ├── eut/assets/           # Brand images & SVGs
│   ├── icons/                # PWA icons
│   └── sw.js                 # Service worker
└── supabase/
    ├── schema.sql
    └── seed_menu_items.sql
```

---

<div align="center">

[![Live Site](https://img.shields.io/badge/Live%20Site-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://eut-catering.vercel.app)
[![Admin](https://img.shields.io/badge/Admin%20Panel-D32F2F?style=for-the-badge&logo=shield&logoColor=white)](https://eut-catering.vercel.app/admin/dashboard)
[![Packages](https://img.shields.io/badge/View%20Packages-FFD54F?style=for-the-badge&logo=buffer&logoColor=black)](https://eut-catering.vercel.app/menu)

<br />

Built for **EUT Snack House** · Naujan, Oriental Mindoro, Philippines

</div>
