import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ── Types matching our schema ──────────────────────────────────
export interface PackageChecklistItem {
  qty: string
  item: string
  charge: string
}

export interface Package {
  id: string
  name: string
  description: string
  capacity: string
  venue_type: string
  status: string
  image_url?: string | null
  images?: string[] | null
  ideal_for?: string | null
  tier?: string | null
  sort_order?: number
  includes?: string[] | null
  checklist?: PackageChecklistItem[] | null
  notes?: string | null
  base_price?: number | null
}

export interface MenuItem {
  id: string
  name: string
  category: string
  price: number
  description?: string | null
  status: string
}

export interface Reservation {
  id: string
  user_id?: string
  full_name: string
  email: string
  phone: string
  event_type: string
  package_id?: string
  package_name: string
  event_date: string
  event_time: string
  venue_type: string
  guest_count: number
  special_requests?: string
  event_location?: string | null
  status: string
  created_at: string
  total_price?: number | null
  selected_checklist?: { name: string; qty: string; note: string; price: number }[] | null
}

export interface DailyCapacity {
  event_date: string
  indoor_count: number
  outdoor_count: number
}

export interface BlockedDate {
  id: string
  event_date: string
  reason: string
  created_at: string
}
