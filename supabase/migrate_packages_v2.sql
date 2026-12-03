-- ─────────────────────────────────────────────────────────
-- Migrate packages table to support checklist format
-- QTY | ITEM | CHARGE IF LOST OR DAMAGE
-- ─────────────────────────────────────────────────────────

-- Add checklist column (array of JSON objects)
-- Each item: { qty: string, item: string, charge: string }
alter table packages
  add column if not exists checklist jsonb,
  add column if not exists motif      text,
  add column if not exists notes      text;

-- Clear old data and re-seed with checklist format
delete from packages;

insert into packages (name, description, capacity, venue_type, status, image_url, ideal_for, tier, sort_order, includes, checklist, motif) values
(
  'Intimate Package',
  'Perfect for birthdays, anniversaries, and small family gatherings where every detail matters.',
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
    '1 food server (up to 4 hrs)'
  ],
  '[
    {"qty":"50","item":"Utensil (for Presidential)","charge":"25"},
    {"qty":"50","item":"Plates (for Presidential)","charge":"100"},
    {"qty":"50","item":"Glass (for Presidential)","charge":"200"},
    {"qty":"50","item":"Chairs (Mono Block)","charge":"500"},
    {"qty":"10","item":"Table Napkin","charge":"25"},
    {"qty":"1","item":"Cake Table","charge":"1,500"},
    {"qty":"1","item":"Buffet Table","charge":"2,500"},
    {"qty":"8","item":"Round Table","charge":"2,000"},
    {"qty":"4","item":"Food Warmer","charge":"10"},
    {"qty":"50","item":"Paper Plate Holder","charge":"N/A"},
    {"qty":"50","item":"Paper Plate","charge":"N/A"},
    {"qty":"50","item":"Cup Disposable","charge":"N/A"},
    {"qty":"50","item":"Spoon Disposable","charge":"N/A"},
    {"qty":"50","item":"Fork Disposable","charge":"N/A"},
    {"qty":"1","item":"Water Jag","charge":"2,000"},
    {"qty":"","item":"Venue Set Up","charge":""},
    {"qty":"1","item":"Food Server","charge":""},
    {"qty":"","item":"Sentra Board","charge":""}
  ]'::jsonb,
  NULL
),
(
  'Social Package',
  'Ideal for debuts, reunions, and medium-scale celebrations with family and friends.',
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
    '2 food servers (up to 4 hrs)'
  ],
  '[
    {"qty":"100","item":"Utensil (for Presidential)","charge":"25"},
    {"qty":"100","item":"Plates (for Presidential)","charge":"100"},
    {"qty":"100","item":"Glass (for Presidential)","charge":"200"},
    {"qty":"50","item":"Chairs (Mono Block)","charge":"500"},
    {"qty":"50","item":"Chairs (Tiffany)","charge":"1,000"},
    {"qty":"50","item":"Table Napkin (for Presidential)","charge":"25"},
    {"qty":"1","item":"Center Chair (for Celebrant)","charge":"3,000"},
    {"qty":"1","item":"Cake Table","charge":"1,500"},
    {"qty":"2","item":"Buffet Table","charge":"2,500"},
    {"qty":"15","item":"Round Table","charge":"2,000"},
    {"qty":"4","item":"Presidential Table","charge":"3,000"},
    {"qty":"10","item":"Food Warmer","charge":"10"},
    {"qty":"100","item":"Paper Plate Holder","charge":"N/A"},
    {"qty":"100","item":"Paper Plate","charge":"N/A"},
    {"qty":"100","item":"Cup Disposable","charge":"N/A"},
    {"qty":"100","item":"Spoon Disposable","charge":"N/A"},
    {"qty":"100","item":"Fork Disposable","charge":"N/A"},
    {"qty":"2","item":"Water Jag","charge":"2,000"},
    {"qty":"","item":"Venue Set Up","charge":""},
    {"qty":"2","item":"Food Server","charge":""},
    {"qty":"","item":"Sentra Board (1100 pesos)","charge":""}
  ]'::jsonb,
  NULL
),
(
  'Grand Package',
  'Full-scale catering for weddings, corporate events, and large gatherings. Your biggest day, done right.',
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
    '4 food servers + 1 supervisor (5 hrs)'
  ],
  '[
    {"qty":"100","item":"Utensil (for Presidential)","charge":"25"},
    {"qty":"100","item":"Plates (for Presidential)","charge":"100"},
    {"qty":"100","item":"Glass (for Presidential)","charge":"200"},
    {"qty":"50","item":"Chairs (Mono Block)","charge":"500"},
    {"qty":"50","item":"Chairs (Tiffany)","charge":"1,000"},
    {"qty":"50","item":"Table Napkin (for Presidential)","charge":"25"},
    {"qty":"1","item":"Center Chair (for Groom & Bride)","charge":"3,000"},
    {"qty":"1","item":"Cake Table","charge":"1,500"},
    {"qty":"2","item":"Buffet Table","charge":"2,500"},
    {"qty":"15","item":"Round Table","charge":"2,000"},
    {"qty":"4","item":"Presidential Table","charge":"3,000"},
    {"qty":"10","item":"Food Warmer","charge":"4,500"},
    {"qty":"100","item":"Paper Plate Holder","charge":"10"},
    {"qty":"100","item":"Paper Plate","charge":"N/A"},
    {"qty":"100","item":"Cup Disposable","charge":"N/A"},
    {"qty":"100","item":"Spoon Disposable","charge":"N/A"},
    {"qty":"100","item":"Fork Disposable","charge":"N/A"},
    {"qty":"2","item":"Water Jag","charge":"2,000"},
    {"qty":"1","item":"Tent (20x40) for Reception","charge":"30,000"},
    {"qty":"1","item":"Tent (20x15) for Buffet","charge":"10,000"},
    {"qty":"","item":"Venue Set Up","charge":""},
    {"qty":"","item":"Church Set Up","charge":""},
    {"qty":"5","item":"Food Server","charge":""},
    {"qty":"","item":"Sentra Board (1100 pesos)","charge":""}
  ]'::jsonb,
  'BURGUNDY, GOLD'
),
(
  'Corporate Package',
  'Professional catering for large-scale company events. Seamless service that scales with your ambitions.',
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
    '1 server per 50 guests + supervisor'
  ],
  '[
    {"qty":"","item":"Tables & Chairs (per layout)","charge":""},
    {"qty":"1","item":"VIP / Presidential Table","charge":"3,000"},
    {"qty":"","item":"Multiple Buffet Stations","charge":""},
    {"qty":"","item":"Food Warmer per Station","charge":"4,500"},
    {"qty":"1","item":"Registration Table","charge":""},
    {"qty":"","item":"Paper Plate Holder","charge":"N/A"},
    {"qty":"","item":"Paper Plate","charge":"N/A"},
    {"qty":"","item":"Cup Disposable","charge":"N/A"},
    {"qty":"","item":"Spoon Disposable","charge":"N/A"},
    {"qty":"","item":"Fork Disposable","charge":"N/A"},
    {"qty":"","item":"Water Jag","charge":"2,000"},
    {"qty":"1","item":"Tent (outdoor / overflow)","charge":"10,000"},
    {"qty":"","item":"Venue Set Up","charge":""},
    {"qty":"1","item":"Sentra Board per Station","charge":""},
    {"qty":"1 per 50","item":"Food Server","charge":""},
    {"qty":"1","item":"Buffet Supervisor","charge":""}
  ]'::jsonb,
  NULL
);
