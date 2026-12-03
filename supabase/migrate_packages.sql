-- ─────────────────────────────────────────────────────────
-- Migrate packages table + seed real EUT packages
-- Run in Supabase SQL editor
-- ─────────────────────────────────────────────────────────

-- 1. Add new columns
alter table packages
  add column if not exists image_url   text,
  add column if not exists ideal_for   text,
  add column if not exists includes    text[],  -- array of strings
  add column if not exists tier        text,
  add column if not exists sort_order  integer not null default 0;

-- 2. Clear old placeholder rows
delete from packages;

-- 3. Seed real packages
insert into packages (name, description, capacity, venue_type, status, image_url, ideal_for, tier, sort_order, includes) values
(
  'Intimate Package',
  'Big flavor for life''s little celebrations. Perfect for small, meaningful gatherings where every detail matters.',
  'Up to 50 pax',
  'Both',
  'Available',
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
  'Birthdays · Anniversaries · Christenings',
  'STARTER TIER',
  1,
  ARRAY[
    '50 monobloc chairs with cover & sash',
    'Round tables with floor-length cloth',
    'Buffet table with food warmers',
    'Cake table with cloth & skirt',
    'Disposable utensils & table napkins',
    'Water jag with service',
    '1 food server (up to 4 hrs)',
    'Venue set-up & clean-up'
  ]
),
(
  'Social Package',
  'Where milestones meet memorable feasts. Ideal for mid-scale celebrations with family and friends.',
  'Up to 150 pax',
  'Both',
  'Available',
  'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80',
  'Debuts · Reunions · Small Weddings · Graduations',
  'MID TIER',
  2,
  ARRAY[
    '150 Tiffany chairs with cushions',
    'Round tables with centerpieces',
    'Presidential table with premium styling',
    'Full buffet set-up with sentra board',
    'Food warmers & chafing dishes',
    'Disposable utensils & table napkins',
    '2 food servers (up to 4 hrs)',
    'Full venue set-up & clean-up'
  ]
),
(
  'Grand Package',
  'Your once-in-a-lifetime feast, done right. Full-scale catering for your biggest and most important day.',
  '150 – 300 pax',
  'Both',
  'Available',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
  'Weddings · Corporate Galas · Grand Debuts · Anniversaries',
  'PREMIUM TIER',
  3,
  ARRAY[
    'Up to 300 Tiffany chairs with covers',
    'Round tables with floral centerpieces',
    'Presidential table — premium styling',
    'Multiple buffet stations with warmers',
    'Tent & marquee set-up (outdoor venues)',
    'Full venue draping & styling',
    '4 food servers + 1 supervisor (5 hrs)',
    'On-the-day coordination & clean-up'
  ]
),
(
  'Corporate Package',
  'Seamless service that scales with your ambitions. Professional catering for large-scale company events.',
  '300+ pax',
  'Indoor',
  'Available',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80',
  'Company Events · Conventions · Product Launches · Seminars',
  'ENTERPRISE TIER',
  4,
  ARRAY[
    'Tables & chairs per venue layout',
    'VIP / presidential table for executives',
    'Multiple high-volume buffet stations',
    'Registration table with cloth & signage',
    '1 server per 50 guests + supervisor',
    'Tent for outdoor / overflow areas',
    'On-the-day event coordination',
    'Full venue set-up, break-down & clean-up'
  ]
);

-- 4. Enable RLS + allow public read
alter table packages enable row level security;

create policy "Public can read packages"
  on packages for select
  to anon
  using (true);
