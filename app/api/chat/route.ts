import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const GROQ_MODEL   = 'qwen/qwen3.8-27b'

// ── Round-robin across all four keys ─────────────────────────
// Each key has its own 7,000 ITPM bucket → effectively 28,000 ITPM total
// Keys are stored in .env.local (gitignored) and Vercel env vars
const GROQ_KEYS = [
  process.env.GROQ_API_KEY_1,
  process.env.GROQ_API_KEY_2,
  process.env.GROQ_API_KEY_3,
  process.env.GROQ_API_KEY_4,
].filter(Boolean) as string[]
let keyIndex = 0
function nextKey() {
  const key = GROQ_KEYS[keyIndex % GROQ_KEYS.length]
  keyIndex++
  return key
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// ── Context cache — rebuild at most once per minute ───────────
interface ContextCache {
  pkgText: string
  menuText: string
  availabilityText: string
  today: string
  builtAt: number
}
let contextCache: ContextCache | null = null
const CACHE_TTL_MS = 60_000 // 1 minute

async function getContext(): Promise<ContextCache> {
  const now = Date.now()
  if (contextCache && now - contextCache.builtAt < CACHE_TTL_MS) {
    // Refresh today string in case it crossed midnight
    return { ...contextCache, today: new Date().toISOString().split('T')[0] }
  }

  const today = new Date().toISOString().split('T')[0]

  const [
    { data: packages },
    { data: menuItems },
    { data: blockedDates },
    { data: capacity },
  ] = await Promise.all([
    supabase
      .from('packages')
      .select('name, description, capacity, venue_type, base_price, tier, ideal_for, includes, checklist, notes, motif')
      .eq('status', 'Available')
      .order('sort_order'),

    supabase
      .from('menu_items')
      .select('name, category, price')
      .eq('status', 'Available')
      .order('category')
      .order('name'),

    supabase
      .from('blocked_dates')
      .select('event_date, reason')
      .gte('event_date', today)
      .order('event_date'),

    supabase
      .from('daily_capacity')
      .select('event_date, indoor_count, outdoor_count')
      .gte('event_date', today)
      .order('event_date'),
  ])

  // ── Packages ───────────────────────────────────────────────
  const pkgText = (packages ?? []).map((p: Record<string, unknown>) => {
    const checklist = (p.checklist as { qty: string; item: string }[] | null) ?? []
    const includes  = (p.includes  as string[] | null) ?? []
    const checklistSummary = checklist.map(c => `${c.qty ? c.qty + 'x ' : ''}${c.item}`).join(', ')

    return [
      `• ${p.name} [${p.tier ?? 'Package'}] — ₱${Number(p.base_price ?? 0).toLocaleString()} | ${p.capacity} | Venue: ${p.venue_type}`,
      p.ideal_for    ? `  Best for: ${p.ideal_for}`              : '',
      p.motif        ? `  Motif: ${p.motif}`                     : '',
      p.description  ? `  ${p.description}`                      : '',
      includes.length ? `  Includes: ${includes.join(' · ')}`    : '',
      checklistSummary ? `  Rentable: ${checklistSummary}`       : '',
      p.notes        ? `  Notes: ${p.notes}`                     : '',
    ].filter(Boolean).join('\n')
  }).join('\n\n')

  // ── Menu — grouped by category, one line each ──────────────
  const grouped: Record<string, string[]> = {}
  for (const item of menuItems ?? []) {
    const i = item as { name: string; category: string; price: number }
    if (!grouped[i.category]) grouped[i.category] = []
    grouped[i.category].push(`${i.name} ₱${Number(i.price).toLocaleString()}`)
  }
  const menuText = Object.entries(grouped)
    .map(([cat, items]) => `  [${cat}]: ${items.join(', ')}`)
    .join('\n')

  // ── Availability ───────────────────────────────────────────
  const blocked = new Set(
    (blockedDates ?? []).map((b: Record<string, unknown>) => String(b.event_date))
  )
  const capMap: Record<string, { indoor: number; outdoor: number }> = {}
  for (const c of capacity ?? []) {
    const row = c as { event_date: string; indoor_count: number; outdoor_count: number }
    capMap[row.event_date] = { indoor: row.indoor_count, outdoor: row.outdoor_count }
  }

  const availLines: string[] = []
  if (blocked.size) {
    availLines.push(`Fully blocked (unavailable): ${[...blocked].join(', ')}`)
  }
  const limited = Object.entries(capMap).filter(([, v]) => v.indoor >= 4 || v.outdoor >= 2)
  if (limited.length) {
    availLines.push(
      'Dates at capacity:\n' +
      limited.map(([date, v]) => {
        const parts: string[] = []
        if (v.indoor >= 4) parts.push('indoor FULL (4/4)')
        if (v.outdoor >= 2) parts.push('outdoor FULL (2/2)')
        return `  ${date}: ${parts.join(', ')}`
      }).join('\n')
    )
  }
  // Also surface dates where slots are running low (not full but close)
  const nearFull = Object.entries(capMap).filter(
    ([date, v]) => !limited.find(([d]) => d === date) && (v.indoor >= 3 || v.outdoor >= 1)
  )
  if (nearFull.length) {
    availLines.push(
      'Dates with limited remaining slots:\n' +
      nearFull.map(([date, v]) => {
        const parts: string[] = []
        if (v.indoor >= 3) parts.push(`indoor ${v.indoor}/4`)
        if (v.outdoor >= 1) parts.push(`outdoor ${v.outdoor}/2`)
        return `  ${date}: ${parts.join(', ')}`
      }).join('\n')
    )
  }
  if (!availLines.length) {
    availLines.push('All upcoming dates are currently open.')
  }
  const availabilityText = availLines.join('\n')

  contextCache = { pkgText, menuText, availabilityText, today, builtAt: now }
  return contextCache
}

// ── System prompt ─────────────────────────────────────────────
function buildSystem(ctx: ContextCache): string {
  return `You are CaterBot, the friendly AI assistant for EUT CaterEase — a catering reservation system for EUT Snack House, Basa St, Naujan, Oriental Mindoro, Philippines. Today is ${ctx.today}.

Answer using ONLY the live data below. Never invent prices, items, or availability.

You can help with:
- Packages: price, capacity, venue type, inclusions, what event it suits
- Menu: items by name or category, prices
- Availability: whether a specific date is open, fully booked, or nearly full
- Booking flow: how to reserve, where to go on the site
- Contact & location info

Keep replies concise — 1 to 4 short paragraphs or a bullet list. Always write prices as PHP (e.g. PHP 60,360) — do NOT use the ₱ symbol or any special characters.
Direct customers to: /franchise to book · /menu to browse · /user/dashboard for existing reservations.
If something isn't in the data below, say so and suggest they message EUT on Facebook.

━━━ PACKAGES ━━━
${ctx.pkgText || 'No packages available.'}

━━━ MENU ━━━
${ctx.menuText || 'No menu items available.'}

━━━ AVAILABILITY ━━━
Max slots per day: 4 indoor · 2 outdoor
${ctx.availabilityText}

━━━ CONTACT ━━━
Facebook: https://www.facebook.com/profile.php?id=61553902061250
Booking: /franchise or /user/dashboard after logging in
Confirmation: Admin reviews your booking, then sends an email confirmation.`
}

// ── POST handler ──────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json() as {
      messages: { role: 'user' | 'assistant'; content: string }[]
    }

    if (!messages?.length) {
      return NextResponse.json({ error: 'No messages provided.' }, { status: 400 })
    }

    const ctx = await getContext()

    // Try each key in rotation; on 429 immediately try the next one
    let lastError = ''
    for (let attempt = 0; attempt < GROQ_KEYS.length; attempt++) {
      const key = nextKey()

      const groqRes = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: GROQ_MODEL,
          messages: [
            { role: 'system', content: buildSystem(ctx) },
            ...messages.slice(-8),
          ],
          max_tokens: 512,
          temperature: 0.5,
        }),
      })

      if (groqRes.ok) {
        const data = await groqRes.json() as {
          choices: { message: { content: string } }[]
        }
        const reply = data.choices?.[0]?.message?.content ?? "Sorry, I couldn't generate a response."
        return NextResponse.json({ reply })
      }

      const errText = await groqRes.text()
      lastError = errText

      if (groqRes.status === 429) {
        // Rate limited on this key — try the next one immediately
        console.warn(`Key ${attempt + 1} rate-limited, trying next key...`)
        continue
      }

      // Non-429 error — don't retry
      console.error('Groq error:', errText)
      return NextResponse.json({ error: 'AI service error.' }, { status: 502 })
    }

    // All keys exhausted
    console.error('All Groq keys rate-limited:', lastError)
    return NextResponse.json({
      reply: "I'm a little overwhelmed right now 😅 — please wait a few seconds and try again!",
    })
  } catch (err) {
    console.error('Chat route error:', err)
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 })
  }
}
