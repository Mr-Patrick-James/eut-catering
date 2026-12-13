
<div align="center">

```
███████╗██╗   ██╗████████╗
██╔════╝██║   ██║╚══██╔══╝
█████╗  ██║   ██║   ██║   
██╔══╝  ██║   ██║   ██║   
███████╗╚██████╔╝   ██║   
╚══════╝ ╚═════╝    ╚═╝   
  C A T E R E A S E
```

<img src="https://eut-catering.vercel.app/eut/assets/readme1-image.png" width="49%" /> <img src="https://eut-catering.vercel.app/eut/assets/readme2-image.png" width="49%" />

# ░E░U░T░ ░C░A░T░E░R░E░A░S░E░

**THE ULTIMATE CATERING RESERVATION SYSTEM**

[![Vercel](https://img.shields.io/badge/DEPLOYED-VERCEL-black?style=for-the-badge&logo=vercel&logoColor=white)](https://eut-catering.vercel.app)
[![Next.js](https://img.shields.io/badge/NEXT.JS-15-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![Supabase](https://img.shields.io/badge/SUPABASE-DATABASE-black?style=for-the-badge&logo=supabase&logoColor=3ECF8E)](https://supabase.com)
[![TypeScript](https://img.shields.io/badge/TYPESCRIPT-5-black?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/TAILWIND-4-black?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com)

</div>

---

```
┌─────────────────────────────────────────────────────────┐
│  EAT · UNWIND · TEA                                     │
│  Basa St, Naujan, 5204 Oriental Mindoro, Philippines    │
│  +63 960 606 7079 · eutsnackhouse@gmail.com             │
└─────────────────────────────────────────────────────────┘
```

---

## ▓▓ WHAT IS THIS

**EUT CaterEase** is a full-stack catering reservation system built for **EUT Snack House** — a catering business in Naujan, Oriental Mindoro. Customers can browse packages, pick a date, submit a reservation, and track it. Admins manage everything from a dedicated dashboard.

Installable as a **PWA** — works offline, lives on your home screen.

---

## ▓▓ STACK

```
FRONTEND    →  Next.js 15 (App Router) · React 19 · TypeScript 5
STYLING     →  Tailwind CSS v4 · Framer Motion · Neo-Brutalist Design
BACKEND     →  Supabase (Postgres + Auth + RLS)
EMAIL       →  Nodemailer via SMTP
MAPS        →  Leaflet + React Leaflet
EXPORTS     →  jsPDF · jspdf-autotable · docx
FONTS       →  Montserrat · Cormorant Garamond
PWA         →  next-pwa · Custom Service Worker
DEPLOY      →  Vercel
```

---

## ▓▓ ROUTES

```
/                   →  Landing page (hero, packages, location, franchise)
/menu               →  Catering packages catalog + checklist modal
/franchise          →  Reservation inquiry form (main booking flow)
/tradition          →  Our story
/user/dashboard     →  Customer portal (reservations, booking, menu)
/admin/dashboard    →  Admin panel (role-gated)
/reset-password     →  Password reset
/offline            →  PWA offline fallback
/api/send-email     →  SMTP email endpoint
```

---

## ▓▓ DATABASE SCHEMA

```
users            →  customers · staff · admin
packages         →  catering tiers with checklist, images, base price
menu_items       →  324 items · 32 categories
reservations     →  Pending → Confirmed → Completed / Cancelled
daily_capacity   →  4 indoor · 2 outdoor slots per day (auto-trigger)
blocked_dates    →  admin-defined unavailable dates
```

---

## ▓▓ ADMIN DASHBOARD TABS

```
DASHBOARD      →  KPI cards · package popularity · event breakdown
CALENDAR       →  Visual booking calendar with capacity indicators
RESERVATIONS   →  Kanban order board · status updates · price summary
CLIENTS        →  Customer list
PACKAGES       →  CRUD · base price calculator · checklist editor
MENU & PRICING →  CRUD for 324 menu items
REPORTS        →  PDF / DOCX export
BROADCAST      →  Bulk notifications
SETTINGS       →  Business config · user management
```

---

## ▓▓ DESIGN SYSTEM

```
COLORS
  #D32F2F  →  Red accent
  #FFD54F  →  Yellow
  #000000  →  Black
  #F7F3E9  →  Warm cream background

TYPOGRAPHY
  Montserrat       →  Primary UI font
  Cormorant Garamond →  Display / editorial

PATTERNS
  Heavy black borders · offset box shadows
  Uppercase tracking-widest labels
  Framer Motion transitions
  Neo-brutalist cards with shadow-[Xpx_Xpx_0px_0px_#000]
```

---

## ▓▓ GETTING STARTED

**1. Clone & install**
```bash
git clone https://github.com/Mr-Patrick-James/eut-catering.git
cd eut-catering
npm install
```

**2. Set up environment variables**
```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
SMTP_HOST=your_smtp_host
SMTP_PORT=465
SMTP_USER=your_email
SMTP_PASS=your_password
SMTP_FROM=EUT CaterEase <your_email>
```

**3. Run the database schema**
```bash
# Run in Supabase SQL editor
supabase/schema.sql
supabase/seed_menu_items.sql
```

**4. Start dev server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ▓▓ DEPLOY

```bash
# Already configured for Vercel
npx vercel --prod
```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Mr-Patrick-James/eut-catering)

---

## ▓▓ PROJECT STRUCTURE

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
│   └── supabase.ts           # Client + types
├── public/
│   ├── eut/assets/           # Brand images & SVGs
│   ├── icons/                # PWA icons
│   └── sw.js                 # Service worker
└── supabase/
    ├── schema.sql             # Full DB schema
    └── seed_menu_items.sql    # 324 menu items
```

---

<div align="center">

```
╔══════════════════════════════════════╗
║   BUILT WITH ♥ FOR EUT SNACK HOUSE  ║
║   NAUJAN · ORIENTAL MINDORO · PH    ║
╚══════════════════════════════════════╝
```

**[🌐 LIVE SITE](https://eut-catering.vercel.app)** · **[📋 ADMIN](https://eut-catering.vercel.app/admin/dashboard)** · **[📦 PACKAGES](https://eut-catering.vercel.app/menu)**

</div>
