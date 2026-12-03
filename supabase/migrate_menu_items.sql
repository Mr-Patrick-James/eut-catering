-- Migration for an EXISTING Supabase project whose menu_items
-- table was created from the original schema.sql (no description
-- column, 8 generic seed rows).
-- Run this in the Supabase SQL editor, then run seed_menu_items.sql.

alter table menu_items
  add column if not exists description text;

-- The seed file replaces the generic placeholder rows
-- (it starts with: delete from menu_items;)
