-- ─────────────────────────────────────────────
-- EUT CaterEase Database Schema
-- Based on the system paper requirements
-- ─────────────────────────────────────────────

-- 1. USERS TABLE (customers + staff + admin)
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text unique not null,
  phone text,
  role text not null default 'customer', -- 'customer' | 'staff' | 'admin'
  created_at timestamptz default now()
);

-- 2. CATERING PACKAGES TABLE
create table if not exists packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  capacity text not null,
  venue_type text not null default 'Both', -- 'Indoor' | 'Outdoor' | 'Both'
  status text not null default 'Available', -- 'Available' | 'Unavailable'
  created_at timestamptz default now()
);

-- 3. MENU ITEMS TABLE
create table if not exists menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price numeric(10, 2) not null,
  status text not null default 'Available', -- 'Available' | 'Unavailable'
  created_at timestamptz default now()
);

-- 4. RESERVATIONS TABLE (core feature from paper)
create table if not exists reservations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text not null,
  event_type text not null,       -- Birthday, Debut, Wedding, Corporate, etc.
  package_id uuid references packages(id) on delete set null,
  package_name text not null,     -- stored for display even if package deleted
  event_date date not null,
  event_time time not null,
  venue_type text not null,       -- 'Indoor' | 'Outdoor'
  guest_count integer not null,
  special_requests text,
  status text not null default 'Pending', -- 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed'
  reviewed_by uuid references users(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. SCHEDULE / CAPACITY TABLE
-- Tracks daily indoor & outdoor counts to enforce limits (4 indoor, 2 outdoor per day)
create table if not exists daily_capacity (
  id uuid primary key default gen_random_uuid(),
  event_date date unique not null,
  indoor_count integer not null default 0,
  outdoor_count integer not null default 0,
  updated_at timestamptz default now()
);

-- ─────────────────────────────────────────────
-- SEED: Default packages
-- ─────────────────────────────────────────────
insert into packages (name, description, capacity, venue_type) values
  ('Intimate Package', 'Perfect for birthdays, anniversaries, and small family gatherings.', 'Up to 50 pax', 'Both'),
  ('Social Package', 'Ideal for debuts, reunions, and medium-scale celebrations.', 'Up to 150 pax', 'Both'),
  ('Grand Package', 'Full-scale catering for weddings, corporate events, and large gatherings.', '150+ pax', 'Both'),
  ('Corporate Package', 'Tailored solutions for company events, meetings, and team celebrations.', 'Custom pax', 'Indoor');

-- ─────────────────────────────────────────────
-- SEED: Default menu items
-- ─────────────────────────────────────────────
insert into menu_items (name, category, price) values
  ('Chicken Adobo', 'Main Course', 350),
  ('Pork Liempo', 'Main Course', 380),
  ('Pancit Bihon', 'Noodles', 280),
  ('Steamed Rice', 'Rice', 50),
  ('Buko Pandan', 'Dessert', 120),
  ('Iced Tea (1L)', 'Drinks', 80),
  ('Lomi', 'Noodles', 300),
  ('Leche Flan', 'Dessert', 150);

-- ─────────────────────────────────────────────
-- FUNCTION: Auto-update daily_capacity when
-- a reservation is confirmed or cancelled
-- ─────────────────────────────────────────────
create or replace function update_daily_capacity()
returns trigger as $$
begin
  -- On INSERT of a Confirmed reservation
  if TG_OP = 'INSERT' and NEW.status = 'Confirmed' then
    insert into daily_capacity (event_date, indoor_count, outdoor_count)
    values (
      NEW.event_date,
      case when NEW.venue_type = 'Indoor' then 1 else 0 end,
      case when NEW.venue_type = 'Outdoor' then 1 else 0 end
    )
    on conflict (event_date) do update set
      indoor_count = daily_capacity.indoor_count + case when NEW.venue_type = 'Indoor' then 1 else 0 end,
      outdoor_count = daily_capacity.outdoor_count + case when NEW.venue_type = 'Outdoor' then 1 else 0 end,
      updated_at = now();
  end if;

  -- On UPDATE: status changed TO Confirmed
  if TG_OP = 'UPDATE' and NEW.status = 'Confirmed' and OLD.status != 'Confirmed' then
    insert into daily_capacity (event_date, indoor_count, outdoor_count)
    values (
      NEW.event_date,
      case when NEW.venue_type = 'Indoor' then 1 else 0 end,
      case when NEW.venue_type = 'Outdoor' then 1 else 0 end
    )
    on conflict (event_date) do update set
      indoor_count = daily_capacity.indoor_count + case when NEW.venue_type = 'Indoor' then 1 else 0 end,
      outdoor_count = daily_capacity.outdoor_count + case when NEW.venue_type = 'Outdoor' then 1 else 0 end,
      updated_at = now();
  end if;

  -- On UPDATE: status changed FROM Confirmed (cancelled/etc)
  if TG_OP = 'UPDATE' and OLD.status = 'Confirmed' and NEW.status != 'Confirmed' then
    update daily_capacity set
      indoor_count = greatest(0, indoor_count - case when OLD.venue_type = 'Indoor' then 1 else 0 end),
      outdoor_count = greatest(0, outdoor_count - case when OLD.venue_type = 'Outdoor' then 1 else 0 end),
      updated_at = now()
    where event_date = OLD.event_date;
  end if;

  return NEW;
end;
$$ language plpgsql;

-- Attach trigger to reservations table
drop trigger if exists trg_update_daily_capacity on reservations;
create trigger trg_update_daily_capacity
after insert or update on reservations
for each row execute function update_daily_capacity();
