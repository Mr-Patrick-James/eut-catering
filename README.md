<div align="center">

<img src="https://eut-catering.vercel.app/eut/assets/readme1-image.png" width="49%" />&nbsp;<img src="https://eut-catering.vercel.app/eut/assets/readme2-image.png" width="49%" />

<br />
<br />

<img src="https://eut-catering.vercel.app/icons/icon-192x192.png" width="80" height="80" />

# EUT CATEREASE

**THE ULTIMATE CATERING RESERVATION SYSTEM**

*Eat · Unwind · Tea — Basa St, Naujan, Oriental Mindoro, PH*

<br />

[![Vercel](https://img.shields.io/badge/LIVE-eut--catering.vercel.app-black?style=for-the-badge&logo=vercel&logoColor=white)](https://eut-catering.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![Supabase](https://img.shields.io/badge/Supabase-Database-black?style=for-the-badge&logo=supabase&logoColor=3ECF8E)](https://supabase.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-black?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-black?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com)
[![PWA](https://img.shields.io/badge/PWA-Ready-black?style=for-the-badge&logo=googlechrome&logoColor=white)](https://eut-catering.vercel.app)

</div>

---

## 🍽️ What is this

**EUT CaterEase** is a full-stack catering reservation system built for **EUT Snack House**. Customers browse packages, pick a date on a live capacity calendar, and submit a reservation. Admins manage everything — reservations, packages, menu, pricing, reports — from a dedicated dashboard.

Installable as a **PWA** — works offline, lives on your home screen.

---

## ⚡ Stack

| Layer | Tech |
|---|---|
| 🖥️ Framework | Next.js 15 (App Router) · React 19 · TypeScript 5 |
| 🎨 Styling | Tailwind CSS v4 · Framer Motion · Neo-Brutalist Design |
| 🗄️ Backend | Supabase (Postgres + Auth + RLS) |
| 📧 Email | Nodemailer via SMTP |
| 🗺️ Maps | Leaflet + React Leaflet |
| 📄 Exports | jsPDF · jspdf-autotable · docx |
| 📱 PWA | next-pwa · Custom Service Worker |
| 🚀 Deploy | Vercel |

---

## 🗺️ Routes

| Route | Description |
|---|---|
| `/` | Landing page — hero, packages, location, franchise |
| `/menu` | Catering packages catalog + checklist modal |
| `/franchise` | Reservation inquiry form (main booking flow) |
| `/tradition` | Our story |
| `/user/dashboard` | Customer portal — reservations, booking, menu |
| `/admin/dashboard` | Admin panel (role-gated) |
| `/reset-password` | Password reset |
| `/offline` | PWA offline fallback |
| `/api/send-email` | SMTP email endpoint |

---

## 🗃️ Database Schema

| Table | Purpose |
|---|---|
| `users` | Customers · staff · admin |
| `packages` | Catering tiers with checklist, images, base price |
| `menu_items` | 324 items across 32 categories |
| `reservations` | Pending → Confirmed → Completed / Cancelled |
| `daily_capacity` | 4 indoor · 2 outdoor slots per day (auto-trigger) |
| `blocked_dates` | Admin-defined unavailable dates |

---

## 🖥️ Admin Dashboard

| Tab | Features |
|---|---|
| 📊 Dashboard | KPI cards · package popularity · event breakdown |
| 📅 Calendar | Visual booking calendar with capacity indicators |
| 📋 Reservations | Kanban order board · status updates · price summary |
| 👥 Clients | Customer list |
| 📦 Packages | CRUD · base price calculator · checklist editor |
| 🍴 Menu & Pricing | CRUD for 324 menu items |
| 📈 Reports | PDF / DOCX export |
| 📢 Broadcast | Bulk notifications |
| ⚙️ Settings | Business config · user management |

---

## 🎨 Design System

| Token | Value |
|---|---|
| 🔴 Red accent | `#D32F2F` |
| 🟡 Yellow | `#FFD54F` |
| ⚫ Black | `#000000` |
| 🟤 Cream bg | `#F7F3E9` |
| 🔤 Primary font | Montserrat |
| 🔤 Display font | Cormorant Garamond |

Heavy black borders · offset box shadows · uppercase labels · Framer Motion transitions

---

## 🚀 Getting Started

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
# Paste into Supabase SQL editor
supabase/schema.sql
supabase/seed_menu_items.sql
```

**4. Start dev server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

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

## 🌐 Deploy

```bash
npx vercel --prod
```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Mr-Patrick-James/eut-catering)

---

<div align="center">

**[🌐 Live Site](https://eut-catering.vercel.app)** &nbsp;·&nbsp; **[📋 Admin](https://eut-catering.vercel.app/admin/dashboard)** &nbsp;·&nbsp; **[📦 Packages](https://eut-catering.vercel.app/menu)**

<br />

Built with ❤️ for **EUT Snack House** · Naujan, Oriental Mindoro, Philippines

</div>
