"use client"

export const dynamic = 'force-dynamic'

import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, CalendarCheck, ClipboardList,
  Package, UtensilsCrossed, LogOut, User,
  CheckCircle, XCircle, AlertCircle, ArrowRight,
  Send, X, Clock, ChevronRight, ChevronLeft, Settings
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import type { Package as PkgType, MenuItem, Reservation } from '@/lib/supabase'
import ProfileSettings from '@/components/user/ProfileSettings'

interface AuthUser { username: string; role: string; name: string }

const statusConfig: Record<string, { color: string; icon: React.ReactNode; bg: string }> = {
  Confirmed: { color: 'text-green-700', bg: 'bg-green-100', icon: <CheckCircle size={13} /> },
  Pending:   { color: 'text-black',     bg: 'bg-[#FFD54F]', icon: <Clock size={13} /> },
  Cancelled: { color: 'text-white',     bg: 'bg-[#D32F2F]', icon: <XCircle size={13} /> },
  Completed: { color: 'text-white',     bg: 'bg-black',     icon: <CheckCircle size={13} /> },
}

const navItems = [
  { name: 'Dashboard',       icon: LayoutDashboard },
  { name: 'My Reservations', icon: ClipboardList },
  { name: 'Book Now',        icon: CalendarCheck },
  { name: 'Packages',        icon: Package },
  { name: 'Menu',            icon: UtensilsCrossed },
  { name: 'Profile',         icon: Settings },
]

// ── Image Carousel ────────────────────────────────────────────
function ImageCarousel({ images, name, tier, onClose }: {
  images: string[]; name: string; tier?: string | null; onClose: () => void
}) {
  const [current, setCurrent] = useState(0)

  if (images.length === 0) return (
    <div className="p-6 border-b-2 border-black flex justify-between items-start shrink-0">
      <div>
        {tier && <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mb-1">{tier}</p>}
        <h3 className="text-2xl font-[1000] uppercase tracking-tighter">{name}</h3>
      </div>
      <button onClick={onClose} className="w-9 h-9 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all">
        <X size={14} />
      </button>
    </div>
  )

  return (
    <div className="shrink-0 w-full" style={{ height: '220px', position: 'relative', overflow: 'hidden' }}>
      {/* Image */}
      <img
        src={images[current]}
        alt={name}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {/* Dark gradient at bottom */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.05) 60%, transparent 100%)', pointerEvents: 'none' }} />

      {/* Close button — top right */}
      <button
        onClick={onClose}
        style={{ position: 'absolute', top: 12, right: 12, zIndex: 20 }}
        className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all">
        <X size={14} />
      </button>

      {/* Counter — top left */}
      {images.length > 1 && (
        <span style={{ position: 'absolute', top: 12, left: 12, zIndex: 20 }}
          className="px-2 py-1 bg-black/60 text-white text-[9px] font-black">
          {current + 1} / {images.length}
        </span>
      )}

      {/* Prev arrow */}
      {images.length > 1 && (
        <button
          onClick={() => setCurrent(c => (c - 1 + images.length) % images.length)}
          style={{ position: 'absolute', top: '50%', left: 12, transform: 'translateY(-50%)', zIndex: 20 }}
          className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all font-black text-xl">
          ‹
        </button>
      )}

      {/* Next arrow */}
      {images.length > 1 && (
        <button
          onClick={() => setCurrent(c => (c + 1) % images.length)}
          style={{ position: 'absolute', top: '50%', right: 12, transform: 'translateY(-50%)', zIndex: 20 }}
          className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all font-black text-xl">
          ›
        </button>
      )}

      {/* Tier + name — bottom left */}
      <div style={{ position: 'absolute', bottom: 14, left: 20, right: 20, pointerEvents: 'none', zIndex: 10 }}>
        {tier && <p className="text-white text-[10px] font-black uppercase tracking-widest opacity-70 mb-0.5">{tier}</p>}
        <h3 className="text-white text-2xl font-[1000] uppercase tracking-tighter leading-tight">{name}</h3>
      </div>

      {/* Dot indicators — bottom right */}
      {images.length > 1 && (
        <div style={{ position: 'absolute', bottom: 10, right: 16, zIndex: 20 }} className="flex gap-1.5 items-center">
          {images.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`rounded-full border border-white transition-all ${i === current ? 'w-3 h-3 bg-white' : 'w-2 h-2 bg-white/40'}`} />
          ))}
        </div>
      )}
    </div>
  )
}
function PackagesGrid({ packages, onBook }: { packages: PkgType[]; onBook: () => void }) {
  const [selected, setSelected] = useState<PkgType | null>(null)
  const accentColors = ['#FFD54F', '#D32F2F', '#000000', '#D32F2F']

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {packages.map((pkg, i) => (
          <motion.div key={pkg.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000] overflow-hidden flex flex-col">

            {/* Package image */}
            {pkg.image_url ? (
              <div className="relative w-full shrink-0 overflow-hidden" style={{ height: '176px' }}>
                <img src={pkg.image_url} alt={pkg.name} className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {pkg.tier && (
                  <span className="absolute top-3 left-3 px-2 py-1 bg-[#D32F2F] text-white text-[8px] font-black uppercase tracking-widest">
                    {pkg.tier}
                  </span>
                )}
              </div>
            ) : (
              <div className="h-3 w-full" style={{ backgroundColor: accentColors[i % accentColors.length] }} />
            )}

            <div className="p-5 flex flex-col flex-1 space-y-3">
              <div>
                <h4 className="text-xl font-[1000] uppercase tracking-tighter italic">{pkg.name}</h4>
                <p className="text-[11px] font-black text-[#D32F2F] uppercase tracking-widest">{pkg.capacity}</p>
                {pkg.ideal_for && <p className="text-[10px] text-black/40 font-semibold uppercase tracking-widest mt-0.5">{pkg.ideal_for}</p>}
              </div>

              <p className="text-sm text-black/60 font-semibold leading-relaxed flex-1">{pkg.description}</p>

              {/* Includes preview */}
              {pkg.includes && pkg.includes.length > 0 && (
                <div className="space-y-1">
                  {pkg.includes.slice(0, 3).map((item, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs text-black/60">
                      <span className="w-1.5 h-1.5 bg-[#D32F2F] shrink-0" />
                      {item}
                    </div>
                  ))}
                  {pkg.includes.length > 3 && (
                    <p className="text-[10px] font-black text-black/30 uppercase tracking-widest">+{pkg.includes.length - 3} more items</p>
                  )}
                </div>
              )}

              <span className={`inline-block px-3 py-1 text-[9px] font-black uppercase border-2 border-black w-fit ${pkg.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {pkg.status}
              </span>

              <div className="flex gap-2 pt-1">
                <button onClick={() => setSelected(pkg)}
                  className="flex-1 py-2.5 bg-white border-2 border-black text-black font-black tracking-widest uppercase text-xs hover:bg-black hover:text-white transition-colors shadow-[3px_3px_0px_0px_#000] hover:shadow-none">
                  View Details
                </button>
                {pkg.status === 'Available' && (
                  <button onClick={onBook}
                    className="flex-1 py-2.5 bg-[#D32F2F] text-white font-black tracking-widest uppercase text-xs hover:bg-black transition-colors shadow-[3px_3px_0px_0px_#FFD54F] hover:shadow-none">
                    Book Now
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-start justify-center px-4 py-8 overflow-y-auto">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white border-4 border-black shadow-[12px_12px_0px_0px_#FFD54F] flex flex-col" style={{ minWidth: 0 }}>

              {/* Image carousel header */}
              <ImageCarousel
                images={selected.images && selected.images.length > 0 ? selected.images : selected.image_url ? [selected.image_url] : []}
                name={selected.name}
                tier={selected.tier}
                onClose={() => setSelected(null)}
              />

              <div className="p-6 space-y-5">

                {/* Basic info */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Capacity',  value: selected.capacity },
                    { label: 'Venue',     value: selected.venue_type },
                    { label: 'Ideal For', value: selected.ideal_for ?? '—' },
                  ].map((d, i) => (
                    <div key={i} className="bg-[#F9F9F9] p-3 border border-black/10">
                      <p className="text-[8px] font-black uppercase tracking-widest text-black/30 mb-0.5">{d.label}</p>
                      <p className="text-xs font-bold uppercase">{d.value}</p>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <p className="text-sm text-black/60 font-semibold leading-relaxed">{selected.description}</p>

                {/* Includes */}
                {selected.includes && selected.includes.length > 0 && (
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-2 border-l-4 border-[#FFD54F] pl-3">What's Included</p>
                    <div className="space-y-1.5">
                      {selected.includes.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-black/70 font-semibold">
                          <span className="w-2 h-2 bg-[#D32F2F] shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Checklist */}
                {selected.checklist && selected.checklist.length > 0 && (
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-2 border-l-4 border-[#D32F2F] pl-3">
                      Package Checklist ({selected.checklist.length} items)
                    </p>
                    <div className="space-y-1">
                      {/* Header */}
                      <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 110px', gap: '4px', padding: '0 4px' }}
                        className="text-[9px] font-black uppercase tracking-widest text-black/40">
                        <span>QTY</span>
                        <span>ITEM</span>
                        <span>CHARGE (₱)</span>
                      </div>
                      {/* Rows */}
                      {selected.checklist.map((row, i) => (
                        <div key={i} style={{ display: 'grid', gridTemplateColumns: '60px 1fr 110px', gap: '4px' }}>
                          <div className="border-2 border-black/20 p-1.5 text-xs font-black text-[#D32F2F] bg-white">
                            {row.qty || '—'}
                          </div>
                          <div className="border-2 border-black/20 p-1.5 text-xs font-semibold bg-white">
                            {row.item}
                          </div>
                          <div className="border-2 border-black/20 p-1.5 text-xs font-semibold text-black/50 bg-white">
                            {row.charge && row.charge !== 'N/A' ? `₱${row.charge}` : row.charge === 'N/A' ? 'N/A' : '—'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-5 border-t-2 border-black flex gap-3">
                <button onClick={() => setSelected(null)}
                  className="flex-1 py-3 border-2 border-black font-black tracking-widest uppercase text-xs hover:bg-black hover:text-white transition-colors">
                  Close
                </button>
                {selected.status === 'Available' && (
                  <button onClick={() => { setSelected(null); onBook() }}
                    className="flex-1 py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase text-xs hover:bg-black transition-colors shadow-[4px_4px_0px_0px_#FFD54F] hover:shadow-none">
                    Book This Package
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}

// ── Date Picker Modal ──────────────────────────────────────────
const MONTHS_FULL  = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS_SHORT   = ['Su','Mo','Tu','We','Th','Fr','Sa']
const MAX_INDOOR   = 4
const MAX_OUTDOOR  = 2

function getKey(y: number, m: number, d: number) {
  return `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`
}

interface SlotInfo {
  indoor_count: number
  outdoor_count: number
  events: { full_name: string; event_time: string; venue_type: string; package_name: string }[]
}

function DatePickerModal({ onClose, onConfirm }: {
  onClose: () => void
  onConfirm: (date: string) => void
}) {
  const today = new Date()
  const [viewYear, setViewYear]   = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [capacity, setCapacity]   = useState<Record<string, { indoor_count: number; outdoor_count: number }>>({})
  const [blocked, setBlocked]     = useState<Record<string, string>>({})
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [slotInfo, setSlotInfo]   = useState<SlotInfo | null>(null)
  const [loadingSlot, setLoadingSlot] = useState(false)

  const fetchMonth = useCallback(async (year: number, month: number) => {
    const start = getKey(year, month, 1)
    const end   = getKey(year, month, new Date(year, month + 1, 0).getDate())
    const [cap, blk] = await Promise.all([
      supabase.from('daily_capacity').select('*').gte('event_date', start).lte('event_date', end),
      supabase.from('blocked_dates').select('*').gte('event_date', start).lte('event_date', end),
    ])
    if (cap.data) {
      const m: Record<string, { indoor_count: number; outdoor_count: number }> = {}
      cap.data.forEach((d: any) => { m[d.event_date] = d })
      setCapacity(m)
    }
    if (blk.data) {
      const m: Record<string, string> = {}
      blk.data.forEach((d: any) => { m[d.event_date] = d.reason })
      setBlocked(m)
    }
  }, [])

  useEffect(() => { fetchMonth(viewYear, viewMonth) }, [viewYear, viewMonth, fetchMonth])

  const fetchSlotInfo = useCallback(async (date: string) => {
    setLoadingSlot(true)
    const { data } = await supabase
      .from('reservations')
      .select('full_name, event_time, venue_type, package_name')
      .eq('event_date', date)
      .neq('status', 'Cancelled')
      .order('event_time')
    setSlotInfo({
      indoor_count:  capacity[date]?.indoor_count  ?? 0,
      outdoor_count: capacity[date]?.outdoor_count ?? 0,
      events: data ?? [],
    })
    setLoadingSlot(false)
  }, [capacity])

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11) }
    else setViewMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0) }
    else setViewMonth(m => m + 1)
  }

  const todayKey    = getKey(today.getFullYear(), today.getMonth(), today.getDate())
  const firstDay    = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  const getStatus = (key: string) => {
    if (blocked[key]) return 'blocked'
    if (key < todayKey) return 'past'
    const c = capacity[key]
    if (!c) return 'available'
    const indoorFull  = c.indoor_count  >= MAX_INDOOR
    const outdoorFull = c.outdoor_count >= MAX_OUTDOOR
    if (indoorFull && outdoorFull) return 'full'
    if (c.indoor_count > 0 || c.outdoor_count > 0) return 'partial'
    return 'available'
  }

  const handleDayClick = (key: string) => {
    const status = getStatus(key)
    if (status === 'past' || status === 'blocked') return
    setSelectedDate(key)
    fetchSlotInfo(key)
  }

  const indoorLeft  = MAX_INDOOR  - (slotInfo?.indoor_count  ?? 0)
  const outdoorLeft = MAX_OUTDOOR - (slotInfo?.outdoor_count ?? 0)
  const selectedStatus = selectedDate ? getStatus(selectedDate) : null
  const canBook = selectedDate && selectedStatus !== 'full' && selectedStatus !== 'blocked' && selectedStatus !== 'past'

  return (
    <div className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        style={{ width: '100%', maxWidth: '860px', maxHeight: '90vh', display: 'flex' }}
        className="bg-white border-4 border-black shadow-[12px_12px_0px_0px_#FFD54F] overflow-hidden">

        {/* ── LEFT: Calendar ── */}
        <div style={{ flex: 1, overflowY: 'auto', borderRight: '4px solid black', padding: '32px' }}>

          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[9px] font-black uppercase tracking-widest text-[#D32F2F] mb-0.5">Step 1 of 2</p>
              <h3 className="text-3xl font-[1000] uppercase tracking-tighter leading-none">Pick a <span className="text-[#D32F2F]">Date</span></h3>
            </div>
            <button onClick={onClose} className="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all">
              <X size={16} />
            </button>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mb-5 pb-4 border-b-2 border-black/10">
            {[
              { color: 'bg-white border-2 border-black/40', label: 'Available' },
              { color: 'bg-[#FFD54F] border-2 border-black/30', label: 'Partial' },
              { color: 'bg-[#D32F2F]/20 border-2 border-[#D32F2F]/30', label: 'Full' },
              { color: 'bg-black', label: 'Blocked' },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className={`w-3.5 h-3.5 shrink-0 ${l.color}`} />
                <span className="text-[9px] font-black uppercase text-black/50">{l.label}</span>
              </div>
            ))}
          </div>

          {/* Month nav */}
          <div className="flex items-center justify-between mb-4">
            <button onClick={prevMonth} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all">
              <ChevronLeft size={16} />
            </button>
            <span className="font-[1000] text-lg uppercase tracking-tighter">{MONTHS_FULL[viewMonth]} {viewYear}</span>
            <button onClick={nextMonth} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all">
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Day headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '8px' }}>
            {DAYS_SHORT.map(d => (
              <div key={d} className="text-center text-[10px] font-black uppercase text-black/30 py-1">{d}</div>
            ))}
          </div>

          {/* Days grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
            {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const key     = getKey(viewYear, viewMonth, day)
              const status  = getStatus(key)
              const isSel   = selectedDate === key
              const isToday = key === todayKey
              const disabled = status === 'past' || status === 'blocked' || status === 'full'

              let bg = '#fff'
              let border = '2px solid rgba(0,0,0,0.12)'
              let color = '#000'
              let cursor = 'pointer'
              let opacity = '1'

              if (isSel)                   { bg = '#D32F2F'; border = '2px solid #D32F2F'; color = '#fff' }
              else if (status === 'past')  { opacity = '0.25'; cursor = 'default'; bg = '#f5f5f5'; border = '2px solid transparent' }
              else if (status === 'blocked') { bg = '#1a1a1a'; color = '#888'; cursor = 'default'; border = '2px solid #000' }
              else if (status === 'full')  { bg = 'rgba(211,47,47,0.08)'; color = 'rgba(211,47,47,0.5)'; cursor = 'not-allowed'; border = '2px solid rgba(211,47,47,0.2)' }
              else if (status === 'partial') { bg = 'rgba(255,213,79,0.5)'; border = '2px solid #FFD54F' }

              return (
                <button key={day} type="button"
                  onClick={() => handleDayClick(key)}
                  disabled={disabled}
                  title={blocked[key] ? `Blocked: ${blocked[key]}` : status === 'full' ? 'Fully booked' : ''}
                  style={{
                    aspectRatio: '1',
                    background: bg,
                    border,
                    color,
                    cursor,
                    opacity,
                    fontSize: '13px',
                    fontWeight: 900,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { if (!disabled && !isSel) { (e.currentTarget as HTMLElement).style.background = status === 'partial' ? '#FFD54F' : '#000'; (e.currentTarget as HTMLElement).style.color = '#fff' } }}
                  onMouseLeave={e => { if (!disabled && !isSel) { (e.currentTarget as HTMLElement).style.background = bg; (e.currentTarget as HTMLElement).style.color = color } }}
                >
                  {day}
                  {isToday && !isSel && (
                    <div style={{ position: 'absolute', bottom: '3px', width: '5px', height: '5px', borderRadius: '50%', background: '#D32F2F' }} />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* ── RIGHT: Slot Info ── */}
        <div style={{ width: '300px', flexShrink: 0, overflowY: 'auto', padding: '32px', background: '#F9F9F9', display: 'flex', flexDirection: 'column' }}>
          {!selectedDate ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-8">
              <div className="w-16 h-16 border-4 border-dashed border-black/10 flex items-center justify-center">
                <Clock size={28} className="text-black/20" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-black/30 leading-relaxed">
                Click a date to see available slots and booked events
              </p>
            </div>
          ) : (
            <div className="flex flex-col flex-1 gap-4">
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-black/40">Selected</p>
                <p className="text-xl font-[1000] uppercase tracking-tighter leading-tight">{selectedDate}</p>
                {blocked[selectedDate] && (
                  <p className="text-[10px] font-black text-[#D32F2F] mt-1">🚫 {blocked[selectedDate]}</p>
                )}
              </div>

              {/* Slots */}
              <div className="space-y-3">
                {/* Indoor */}
                <div className="border-2 border-black p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest">🏠 Indoor</span>
                    <span className={`text-[10px] font-black ${indoorLeft === 0 ? 'text-[#D32F2F]' : 'text-green-700'}`}>
                      {indoorLeft}/{MAX_INDOOR} slots left
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: MAX_INDOOR }).map((_, i) => (
                      <div key={i} className={`flex-1 h-3 border border-black ${i < (slotInfo?.indoor_count ?? 0) ? 'bg-black' : 'bg-white'}`} />
                    ))}
                  </div>
                </div>
                {/* Outdoor */}
                <div className="border-2 border-black p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest">☀️ Outdoor</span>
                    <span className={`text-[10px] font-black ${outdoorLeft === 0 ? 'text-[#D32F2F]' : 'text-green-700'}`}>
                      {outdoorLeft}/{MAX_OUTDOOR} slots left
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: MAX_OUTDOOR }).map((_, i) => (
                      <div key={i} className={`flex-1 h-3 border border-black ${i < (slotInfo?.outdoor_count ?? 0) ? 'bg-black' : 'bg-white'}`} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Booked events on this day */}
              <div className="flex-1 min-h-0">
                <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mb-2">
                  Booked Events ({slotInfo?.events.length ?? 0})
                </p>
                {loadingSlot ? (
                  <div className="flex justify-center py-4">
                    <div className="w-5 h-5 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
                  </div>
                ) : slotInfo?.events.length === 0 ? (
                  <p className="text-[9px] font-black uppercase text-black/20">No events booked yet</p>
                ) : (
                  <div className="space-y-2 overflow-y-auto max-h-40">
                    {slotInfo?.events.map((ev, i) => (
                      <div key={i} className="border-l-4 border-[#D32F2F] pl-2 py-1">
                        <p className="text-[10px] font-black uppercase leading-none">{ev.event_time} · {ev.venue_type}</p>
                        <p className="text-[9px] text-black/40 font-semibold">{ev.package_name}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* CTA */}
              <button
                disabled={!canBook}
                onClick={() => canBook && onConfirm(selectedDate)}
                className="w-full py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase text-xs flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-[4px_4px_0px_0px_#FFD54F] hover:shadow-none disabled:opacity-40 disabled:cursor-not-allowed">
                <ArrowRight size={13} />
                {selectedStatus === 'full' ? 'No Slots Available' : 'Book This Date'}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

// ── Booking Form ───────────────────────────────────────────────
function BookingForm({ user, packages, onSuccess, prefilledDate }: {
  user: AuthUser; packages: PkgType[]; onSuccess: () => void; prefilledDate?: string
}) {
  const [form, setForm] = useState({
    fullName: user.name === 'User' ? '' : user.name,
    email: '', phone: '', eventType: '', date: prefilledDate ?? '',
    time: '', venue: 'Indoor', guests: '', pkg: '', notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    const selectedPkg = packages.find(p => p.name === form.pkg.split(' —')[0])

    // Get current auth session user id
    const { data: { session } } = await supabase.auth.getSession()
    const userId = session?.user?.id ?? null

    const { error: err } = await supabase.from('reservations').insert({
      user_id: userId,
      full_name: form.fullName,
      email: form.email,
      phone: form.phone,
      event_type: form.eventType,
      package_id: selectedPkg?.id ?? null,
      package_name: form.pkg,
      event_date: form.date,
      event_time: form.time,
      venue_type: form.venue,
      guest_count: Number(form.guests),
      special_requests: form.notes || null,
      status: 'Pending',
    })

    setSubmitting(false)
    if (err) { setError(err.message); return }

    // Send admin notification email
    try {
      const emailRes = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type:          'new_reservation',
          clientName:    form.fullName,
          clientEmail:   form.email,
          clientPhone:   form.phone,
          eventType:     form.eventType,
          packageName:   form.pkg,
          eventDate:     form.date,
          eventTime:     form.time,
          venueType:     form.venue,
          guestCount:    Number(form.guests),
          specialRequests: form.notes || '',
          reservationId: 'pending',
        }),
      })
      const emailData = await emailRes.json()
      console.log('Email API response:', emailData)
    } catch (emailErr) { console.error('Email fetch error:', emailErr) }

    setSubmitted(true)
    onSuccess()
  }

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-[#FFD54F] border-4 border-black flex items-center justify-center shadow-[6px_6px_0px_0px_#000]">
          <CheckCircle size={40} strokeWidth={2.5} />
        </div>
        <h3 className="text-3xl font-[1000] uppercase tracking-tighter">Reservation <span className="text-[#D32F2F]">Submitted!</span></h3>
        <p className="text-sm text-black/60 font-semibold max-w-sm leading-relaxed">
          Your request has been submitted. Our team will review and confirm within 24 hours.
          Please visit EUT Catering in person to pay the down payment after confirmation.
        </p>
        <div className="p-4 bg-[#F9F9F9] border-2 border-black text-left space-y-1 w-full max-w-xs">
          <p className="text-[9px] font-black uppercase tracking-widest text-black/40">Booking Details</p>
          <p className="text-sm font-bold">{form.pkg}</p>
          <p className="text-sm font-bold">{form.date} at {form.time}</p>
          <p className="text-sm font-bold">{form.venue} · {form.guests} guests</p>
        </div>
        <button onClick={() => setSubmitted(false)}
          className="px-8 py-3 bg-black text-white font-black tracking-widest uppercase text-xs hover:bg-[#D32F2F] transition-colors">
          Make Another Booking
        </button>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-10">
      <div>
        <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">New Reservation</span>
        <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Book an <span className="text-black/40">Event</span></h3>
      </div>

      <div className="flex items-start gap-3 p-4 bg-[#FFD54F]/20 border-2 border-[#FFD54F] border-dashed">
        <AlertCircle size={16} className="text-black shrink-0 mt-0.5" />
        <p className="text-[11px] font-semibold text-black/70 leading-relaxed">
          <strong>Note:</strong> After confirmation, visit EUT Catering at Basa St, Naujan, Oriental Mindoro to pay the down payment in person.
        </p>
      </div>

      {error && <p className="text-[11px] font-black text-[#D32F2F] uppercase tracking-widest">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="border-l-4 border-[#D32F2F] pl-5 space-y-4">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">01 — Contact Details</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Full Name', key: 'fullName', type: 'text', placeholder: 'Juan dela Cruz' },
              { label: 'Email', key: 'email', type: 'text', placeholder: 'juan@example.com' },
              { label: 'Phone Number', key: 'phone', type: 'text', placeholder: '+63 9XX XXX XXXX' },
            ].map(f => (
              <div key={f.key} className="space-y-1">
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40">{f.label}</label>
                <input type={f.type} required value={(form as any)[f.key]} placeholder={f.placeholder}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent transition-colors placeholder:text-black/20" />
              </div>
            ))}
          </div>
        </div>

        <div className="border-l-4 border-[#D32F2F] pl-5 space-y-4">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">02 — Event Details</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Event Type</label>
              <select required value={form.eventType} onChange={e => setForm({ ...form, eventType: e.target.value })}
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent appearance-none">
                <option value="">Select type</option>
                {['Birthday','Debut','Wedding','Corporate','Reunion','Other'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Preferred Package</label>
              <select required value={form.pkg} onChange={e => setForm({ ...form, pkg: e.target.value })}
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent appearance-none">
                <option value="">Select package</option>
                {packages.filter(p => p.status === 'Available').map(p => (
                  <option key={p.id}>{p.name} — {p.capacity}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Event Date</label>
              <div className="w-full border-b-2 border-[#D32F2F] py-2.5 text-sm font-black text-[#D32F2F] flex items-center gap-2">
                📅 {form.date}
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Event Time</label>
              <input type="time" required value={form.time} onChange={e => setForm({ ...form, time: e.target.value })}
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent" />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Venue Type</label>
              <select value={form.venue} onChange={e => setForm({ ...form, venue: e.target.value })}
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent appearance-none">
                <option>Indoor</option>
                <option>Outdoor</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Number of Guests</label>
              <input type="number" required min={1} value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}
                placeholder="e.g. 80"
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent placeholder:text-black/20" />
            </div>
          </div>
        </div>

        <div className="border-l-4 border-[#D32F2F] pl-5 space-y-3">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">03 — Special Requests</p>
          <textarea rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
            placeholder="Dietary requirements, special setup, or any notes..."
            className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent resize-none placeholder:text-black/20" />
        </div>

        <button type="submit" disabled={submitting}
          className="w-full py-4 bg-[#D32F2F] text-white font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all shadow-[6px_6px_0px_0px_#FFD54F] hover:shadow-none hover:translate-x-1 hover:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed">
          <Send size={15} /> {submitting ? 'SUBMITTING...' : 'SUBMIT RESERVATION'}
        </button>
      </form>
    </motion.div>
  )
}

// ── Main Page ──────────────────────────────────────────────────
export default function UserDashboard() {
  const [user, setUser]           = useState<AuthUser | null>(null)
  const [checked, setChecked]     = useState(false)
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [bookingDate, setBookingDate] = useState('')

  // DB state
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [packages, setPackages]         = useState<PkgType[]>([])
  const [menuItems, setMenuItems]       = useState<MenuItem[]>([])
  const [loading, setLoading]           = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('eut_user')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (parsed.role !== 'Admin') setUser(parsed)
        else window.location.href = '/admin/dashboard'
      } catch { /* ignore */ }
    }
    setChecked(true)
  }, [])

  const fetchData = useCallback(async () => {
    setLoading(true)
    const [pkgs, menu] = await Promise.all([
      supabase.from('packages').select('*').order('created_at'),
      supabase.from('menu_items').select('*').order('category').order('name'),
    ])
    if (pkgs.data) setPackages(pkgs.data)
    if (menu.data) setMenuItems(menu.data)
    setLoading(false)
  }, [])

  const fetchReservations = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession()
    const userId = session?.user?.id
    if (!userId) return

    const { data } = await supabase
      .from('reservations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (data) setReservations(data)
  }, [])

  useEffect(() => {
    fetchData()
    fetchReservations()
  }, [fetchData, fetchReservations])

  const handleLogout = () => {
    localStorage.removeItem('eut_user')
    window.location.href = '/'
  }

  if (!checked) return null
  if (!user) {
    return (
      <div className="min-h-screen bg-[#F9F9F9] flex flex-col items-center justify-center gap-6 px-6 text-center">
        <h2 className="text-3xl font-[1000] uppercase tracking-tighter">Please <span className="text-[#D32F2F]">Log In</span></h2>
        <Link href="/" className="px-8 py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase text-xs hover:bg-black transition-colors">
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#F9F9F9] text-black font-sans">

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:sticky top-0 h-screen w-72 bg-white border-r-2 border-black flex flex-col z-50 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6 border-b-2 border-black bg-[#F9F9F9] h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black tracking-tight">
              <span className="text-[#FFD54F]">E</span>
              <span className="text-black">U</span>
              <span className="text-[#D32F2F]">T</span>
            </span>
            <div>
              <p className="font-[1000] text-sm tracking-tighter uppercase leading-none">CaterEase</p>
              <p className="text-[9px] font-black text-[#D32F2F] uppercase tracking-widest">Customer Portal</p>
            </div>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-1 border-2 border-black">
            <X size={14} />
          </button>
        </div>

        <div className="p-4 border-b-2 border-black bg-[#FFD54F]/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black flex items-center justify-center shrink-0">
              <User size={18} className="text-[#FFD54F]" />
            </div>
            <div>
              <p className="font-[1000] text-sm uppercase tracking-tight leading-none">{user.name}</p>
              <p className="text-[9px] font-black text-black/40 uppercase tracking-widest mt-0.5">Customer</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const isActive = activeTab === item.name
            return (
              <button key={item.name} onClick={() => { setActiveTab(item.name); setIsSidebarOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3 border-2 transition-all text-left ${
                  isActive ? 'bg-[#D32F2F] text-white border-black shadow-[-4px_4px_0px_0px_#000] translate-x-1 -translate-y-1'
                  : 'border-transparent text-black/50 hover:text-black hover:bg-slate-50'}`}>
                <item.icon size={16} className={isActive ? 'text-white' : ''} />
                <span className="font-black text-[10px] tracking-[0.2em] uppercase">{item.name}</span>
              </button>
            )
          })}
        </nav>

        <div className="p-4 border-t-2 border-black bg-[#F9F9F9]">
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-black/40 hover:text-[#D32F2F] font-black tracking-widest uppercase text-[10px] transition-colors">
            <LogOut size={16} /> LOGOUT
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b-2 border-black flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="md:hidden p-2 border-2 border-black">
              <ChevronRight size={16} />
            </button>
            <h2 className="text-lg font-[1000] tracking-tighter uppercase italic">{activeTab}</h2>
          </div>
          <Link href="/" className="text-[9px] font-black uppercase tracking-widest text-black/40 hover:text-black transition-colors hidden sm:block">
            ← Back to Site
          </Link>
        </header>

        <div className="p-6 md:p-8 flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">

            {/* ── DASHBOARD ── */}
            {activeTab === 'Dashboard' && (
              <motion.div key="dashboard" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div>
                  <h3 className="text-3xl font-[1000] uppercase tracking-tighter">Welcome, <span className="text-[#D32F2F]">{user.name}!</span></h3>
                  <p className="text-sm text-black/50 font-semibold mt-1">Manage your catering reservations here.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: 'My Reservations', value: reservations.length, color: '#D32F2F' },
                    { label: 'Confirmed',        value: reservations.filter(r => r.status === 'Confirmed').length, color: '#000' },
                    { label: 'Pending',          value: reservations.filter(r => r.status === 'Pending').length,   color: '#FFD54F' },
                  ].map((s, i) => (
                    <div key={i} className="bg-white border-2 border-black p-5 shadow-[4px_4px_0px_0px_#000]">
                      <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mb-1">{s.label}</p>
                      <p className="text-3xl font-[1000] italic" style={{ color: s.color }}>{s.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button onClick={() => { setShowDatePicker(true); setActiveTab('Book Now') }}
                    className="flex items-center justify-between p-5 bg-[#D32F2F] text-white border-2 border-black shadow-[6px_6px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all group">
                    <div>
                      <p className="font-[1000] text-lg uppercase tracking-tighter leading-none">Book an Event</p>
                      <p className="text-[10px] font-black opacity-70 mt-1 uppercase tracking-widest">Submit a new reservation</p>
                    </div>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button onClick={() => setActiveTab('My Reservations')}
                    className="flex items-center justify-between p-5 bg-white border-2 border-black shadow-[6px_6px_0px_0px_#FFD54F] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all group">
                    <div>
                      <p className="font-[1000] text-lg uppercase tracking-tighter leading-none">My Reservations</p>
                      <p className="text-[10px] font-black text-black/50 mt-1 uppercase tracking-widest">Track your bookings</p>
                    </div>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Recent */}
                {reservations.length > 0 && (
                  <div className="bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000]">
                    <div className="p-5 border-b-2 border-black bg-[#F9F9F9]">
                      <p className="font-[1000] text-sm uppercase tracking-widest">Recent Reservations</p>
                    </div>
                    {reservations.slice(0, 3).map(res => {
                      const sc = statusConfig[res.status] ?? statusConfig['Pending']
                      return (
                        <div key={res.id} className="p-5 border-b-2 border-black/5 last:border-0 flex items-center justify-between gap-4">
                          <div>
                            <p className="font-[1000] text-sm uppercase tracking-tight">{res.package_name}</p>
                            <p className="text-[10px] text-black/40 font-bold uppercase mt-0.5">{res.event_type} · {res.event_date}</p>
                          </div>
                          <span className={`flex items-center gap-1.5 px-3 py-1 text-[9px] font-black uppercase border-2 border-black ${sc.bg} ${sc.color}`}>
                            {sc.icon}{res.status}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                )}

                <div className="flex items-start gap-3 p-4 bg-[#FFD54F]/20 border-2 border-[#FFD54F]">
                  <AlertCircle size={15} className="shrink-0 mt-0.5" />
                  <p className="text-[11px] font-semibold text-black/70 leading-relaxed">
                    <strong>Reminder:</strong> Once confirmed, visit <strong>EUT Snack House, Basa St, Naujan, Oriental Mindoro</strong> to pay the down payment.
                  </p>
                </div>
              </motion.div>
            )}

            {/* ── MY RESERVATIONS ── */}
            {activeTab === 'My Reservations' && (
              <motion.div key="reservations" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 pb-10">
                <div>
                  <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Booking History</span>
                  <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">My <span className="text-black/40">Reservations</span></h3>
                </div>

                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <div className="w-8 h-8 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
                  </div>
                ) : reservations.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
                    <ClipboardList size={48} className="text-black/20" />
                    <p className="text-sm font-black uppercase tracking-widest text-black/30">No reservations yet</p>
                    <button onClick={() => setActiveTab('Book Now')}
                      className="px-6 py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase text-xs hover:bg-black transition-colors">
                      Book Now
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {reservations.map(res => {
                      const sc = statusConfig[res.status] ?? statusConfig['Pending']
                      return (
                        <motion.div key={res.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                          className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_#000] overflow-hidden">
                          <div className={`h-1.5 w-full ${res.status === 'Confirmed' ? 'bg-green-500' : res.status === 'Pending' ? 'bg-[#FFD54F]' : 'bg-[#D32F2F]'}`} />
                          <div className="p-5">
                            <div className="flex items-start justify-between gap-4 mb-4">
                              <div>
                                <p className="font-[1000] text-lg uppercase tracking-tighter leading-none">{res.package_name}</p>
                                <p className="text-[10px] text-black/40 font-bold uppercase mt-1">ID: {res.id.slice(0,8).toUpperCase()}</p>
                              </div>
                              <span className={`flex items-center gap-1.5 px-3 py-1.5 text-[9px] font-black uppercase border-2 border-black shrink-0 ${sc.bg} ${sc.color}`}>
                                {sc.icon}{res.status}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              {[
                                { label: 'Event', value: res.event_type },
                                { label: 'Date',  value: res.event_date },
                                { label: 'Time',  value: res.event_time },
                                { label: 'Venue', value: `${res.venue_type} · ${res.guest_count} pax` },
                              ].map((d, i) => (
                                <div key={i} className="bg-[#F9F9F9] p-3 border border-black/5">
                                  <p className="text-[8px] font-black uppercase tracking-widest text-black/30 mb-0.5">{d.label}</p>
                                  <p className="text-[11px] font-bold uppercase">{d.value}</p>
                                </div>
                              ))}
                            </div>
                            {res.status === 'Confirmed' && (
                              <div className="mt-4 p-3 bg-green-50 border border-green-200 flex items-center gap-2">
                                <CheckCircle size={14} className="text-green-600 shrink-0" />
                                <p className="text-[10px] font-semibold text-green-700">Confirmed! Please visit EUT Catering to pay your down payment.</p>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {/* ── BOOK NOW ── */}
            {activeTab === 'Book Now' && (
              <motion.div key="book" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                {!bookingDate ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-6 text-center">
                    <div className="w-20 h-20 border-4 border-black flex items-center justify-center shadow-[6px_6px_0px_0px_#FFD54F]">
                      <CalendarCheck size={36} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-[1000] uppercase tracking-tighter">Choose Your <span className="text-[#D32F2F]">Date First</span></h3>
                      <p className="text-sm text-black/50 font-semibold mt-1">Pick an available date before filling out the booking form.</p>
                    </div>
                    <button onClick={() => setShowDatePicker(true)}
                      className="px-10 py-4 bg-[#D32F2F] text-white font-black tracking-widest uppercase text-xs hover:bg-black transition-colors shadow-[6px_6px_0px_0px_#FFD54F] hover:shadow-none">
                      Open Calendar
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-[#FFD54F]/20 border-2 border-[#FFD54F]">
                      <CalendarCheck size={16} className="text-black shrink-0" />
                      <p className="text-sm font-black uppercase">Date selected: <span className="text-[#D32F2F]">{bookingDate}</span></p>
                      <button onClick={() => { setBookingDate(''); setShowDatePicker(true) }}
                        className="ml-auto text-[9px] font-black uppercase underline text-black/40 hover:text-black">
                        Change
                      </button>
                    </div>
                    <BookingForm user={user} packages={packages} onSuccess={fetchReservations} prefilledDate={bookingDate} />
                  </div>
                )}
              </motion.div>
            )}

            {/* ── PACKAGES ── */}
            {activeTab === 'Packages' && (
              <motion.div key="packages" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 pb-10">
                <div>
                  <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">What We Offer</span>
                  <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Catering <span className="text-black/40">Packages</span></h3>
                </div>
                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <div className="w-8 h-8 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
                  </div>
                ) : (
                  <PackagesGrid packages={packages} onBook={() => { setShowDatePicker(true); setActiveTab('Book Now') }} />
                )}
              </motion.div>
            )}

            {/* ── MENU ── */}
            {activeTab === 'Menu' && (
              <motion.div key="menu" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 pb-10">
                <div>
                  <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Food Selection</span>
                  <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Menu & <span className="text-black/40">Pricing</span></h3>
                </div>
                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <div className="w-8 h-8 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
                  </div>
                ) : (
                  <div className="bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000] overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-[#F9F9F9] border-b-2 border-black">
                        <tr>
                          <th className="p-4 text-left text-[9px] font-black uppercase tracking-widest text-black/40">Item</th>
                          <th className="p-4 text-left text-[9px] font-black uppercase tracking-widest text-black/40 hidden sm:table-cell">Category</th>
                          <th className="p-4 text-right text-[9px] font-black uppercase tracking-widest text-black/40">Price</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y-2 divide-black/5">
                        {menuItems.filter(m => m.status === 'Available').map((item, i) => (
                          <tr key={item.id ?? i} className="hover:bg-[#FFD54F]/5 transition-colors">
                            <td className="p-4">
                              <span className="font-[1000] text-sm uppercase tracking-tight">{item.name}</span>
                              {item.description ? (
                                <p className="text-[11px] font-semibold text-black/50 leading-snug line-clamp-2 max-w-md mt-0.5">{item.description}</p>
                              ) : null}
                            </td>
                            <td className="p-4 hidden sm:table-cell text-[9px] font-black uppercase tracking-widest text-black/40">{item.category}</td>
                            <td className="p-4 text-right font-[1000] text-[#D32F2F]">₱{item.price.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                <div className="flex items-start gap-3 p-4 bg-[#F9F9F9] border-2 border-black/10">
                  <AlertCircle size={15} className="text-black/40 shrink-0 mt-0.5" />
                  <p className="text-[11px] font-semibold text-black/50 leading-relaxed">Menu items and prices are subject to change. Contact us for custom options.</p>
                </div>
              </motion.div>
            )}

            {/* ── PROFILE ── */}
            {activeTab === 'Profile' && (
              <motion.div key="profile" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <ProfileSettings
                  user={user}
                  onUserUpdate={(name) => setUser(u => u ? { ...u, name } : u)}
                />
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>

      {/* ── Date Picker Modal ── */}
      <AnimatePresence>
        {showDatePicker && (
          <DatePickerModal
            onClose={() => setShowDatePicker(false)}
            onConfirm={(date) => {
              setBookingDate(date)
              setShowDatePicker(false)
              setActiveTab('Book Now')
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
