// Converts the MySQL dump (menu_items.sql) from the eut_restaurant
// database into a Postgres seed file for Supabase, matching the
// existing simple menu_items table (name, category, price, status)
// plus a description column.

import { readFileSync, writeFileSync } from 'node:fs'

const dump = readFileSync('menu_items.sql', 'utf8')

// category_id from the old eut_restaurant DB -> display name.
// Edit these if the real category names differ.
const CATEGORY_MAP = {
  5: 'Unli Rice',
  6: 'Party Packages',
  7: 'Desserts',
  8: 'Cream Milk',
  9: 'Fruit Tea',
  10: 'Milk Tea',
  11: 'Iced Latte',
  12: 'Iced Macchiato',
  13: 'Milk Shakes',
  14: 'Fruit Shakes',
  15: 'Lemonades & Juices',
  16: 'Bilao',
  17: 'Pancit & Pasta',
  18: 'Sandwiches',
  19: 'Giant Burgers',
  20: 'Snacks',
  21: 'Main Dishes',
  22: 'Wings',
  23: 'Fried Hita',
  24: 'Rice Bowls',
  25: 'Silog Combos',
  26: 'Burgers',
  27: 'Silog Meals',
  28: 'Rice Meals',
  29: 'Gourmet Burgers',
  30: 'Sides',
  31: 'Cold Drinks',
  33: 'Rice & Extras',
  34: 'Sodas',
  35: 'Combos',
  36: 'Party Trays',
  37: 'Buffet',
}

// Not real food menu items — service fees and housekeeping rows.
const SKIP_NAMES = new Set([
  'DELIVERY FEE',
  'TAKE OUT FEE',
  'VENUE RESERVED',
])

// (id, category_id, 'name', desc|NULL, price, 'image', featured, is_archived, sort, created, updated)
const rowRe =
  /^\((\d+),\s*(\d+),\s*'((?:[^'\\]|\\.)*)'\s*,\s*(NULL|'(?:[^'\\]|\\.)*')\s*,\s*([\d.]+)\s*,\s*(NULL|'(?:[^'\\]|\\.)*')\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,/gm

function unescapeSql(s) {
  return s
    .replace(/\\'/g, "'")
    .replace(/\\\\/g, '\\')
    .replace(/"/g, '\\"')
    .replace(/\s*\?\?\?\s*/g, ' — ') // corrupted emoji in the old DB
}

const rows = []
let m
while ((m = rowRe.exec(dump)) !== null) {
  const [, id, catId, name, desc, price, , featured, archived] = m
  const category = CATEGORY_MAP[Number(catId)]
  if (!category) {
    console.warn(`  ! No category mapping for id ${id} (cat ${catId}) — skipped`)
    continue
  }
  if (SKIP_NAMES.has(name.trim().toUpperCase())) continue
  if (archived === '1') continue
  rows.push({
    name: unescapeSql(name).trim(),
    category,
    price: Number(price),
    description:
      desc === 'NULL' || desc === "''" ? null : unescapeSql(desc.slice(1, -1)),
    featured: featured === '1',
  })
}

// Sort by category order in the map, then name
const catOrder = Object.values(CATEGORY_MAP)
rows.sort(
  (a, b) =>
    catOrder.indexOf(a.category) - catOrder.indexOf(b.category) ||
    a.name.localeCompare(b.name),
)

const esc = (s) => s.replace(/'/g, "''")
const values = rows
  .map(
    (r) =>
      `  ('${esc(r.name)}', '${esc(r.category)}', ${r.price.toFixed(
        2,
      )}, ${r.description ? `'${esc(r.description)}'` : 'NULL'}, 'Available')`,
  )
  .join(',\n')

const out = `-- ─────────────────────────────────────────────────────────
-- EUT Restaurant menu seed — generated from menu_items.sql
-- by scripts/convert-menu-dump.mjs
-- Run AFTER schema.sql (and after the menu_items table has
-- gained its description column).
-- Replaces the generic placeholder rows.
-- ─────────────────────────────────────────────────────────
delete from menu_items;

insert into menu_items (name, category, price, description, status) values
${values};
`

writeFileSync('supabase/seed_menu_items.sql', out)
console.log(`Wrote ${rows.length} menu items to supabase/seed_menu_items.sql`)
const counts = {}
for (const r of rows) counts[r.category] = (counts[r.category] || 0) + 1
for (const [c, n] of Object.entries(counts)) console.log(`  ${c}: ${n}`)
