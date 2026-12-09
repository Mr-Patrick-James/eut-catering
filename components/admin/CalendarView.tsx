"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Calendar, Home, Sun, X, CheckCircle, Clock, Ban, Trash2, Save } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { DailyCapacity, Reservation, BlockedDate } from '@/lib/supabase'

const MAX_INDOOR  = 4
const MAX_OUTDOOR = 2

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

function getDateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`
}

export default function CalendarView() {
  const today = new Date()
  const [viewYear, setViewYear]     = useState(today.getFullYear())
  const [viewMonth, setViewMonth]   = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [capacity, setCapacity]     = useState<Record<string, DailyCapacity>>({})
  const [blockedDates, setBlockedDates] = useState<Record<string, BlockedDate>>({})
  const [dayEvents, setDayEvents]   = useState<Reservation[]>([])
  const [loadingDay, setLoadingDay] = useState(false)

  // Block modal state
  const [showBlockModal, setShowBlockModal] = useState(false)
  const [blockReason, setBlockReason] = useState('')
  const [blocking, setBlocking] = useState(false)

  // ── Fetch capacity from reservations (source of truth) ────────
  const fetchCapacity = useCallback(async () => {
    const start = getDateKey(viewYear, viewMonth, 1)
    const end   = getDateKey(viewYear, viewMonth, new Date(viewYear, viewMonth + 1, 0).getDate())
    const { data } = await supabase
      .from('reservations')
      .select('event_date, venue_type')
      .gte('event_date', start)
      .lte('event_date', end)
      .neq('status', 'Cancelled')
    if (data) {
      const map: Record<string, DailyCapacity> = {}
      data.forEach((r: { event_date: string; venue_type: string }) => {
        if (!map[r.event_date]) {
          map[r.event_date] = { event_date: r.event_date, indoor_count: 0, outdoor_count: 0 }
        }
        if (r.venue_type === 'Indoor') map[r.event_date].indoor_count++
        else if (r.venue_type === 'Outdoor') map[r.event_date].outdoor_count++
      })
      setCapacity(map)
    }
  }, [viewYear, viewMonth])

  // ── Fetch blocked dates ─────────────────────────────────────
  const fetchBlocked = useCallback(async () => {
    const start = getDateKey(viewYear, viewMonth, 1)
    const end   = getDateKey(viewYear, viewMonth, new Date(viewYear, viewMonth + 1, 0).getDate())
    const { data } = await supabase
      .from('blocked_dates')
      .select('*')
      .gte('event_date', start)
      .lte('event_date', end)
    if (data) {
      const map: Record<string, BlockedDate> = {}
      data.forEach((d: BlockedDate) => { map[d.event_date] = d })
      setBlockedDates(map)
    }
  }, [viewYear, viewMonth])

  useEffect(() => { fetchCapacity(); fetchBlocked() }, [fetchCapacity, fetchBlocked])

  // ── Fetch events for selected date ──────────────────────────
  const fetchDayEvents = useCallback(async (date: string) => {
    setLoadingDay(true)
    const { data } = await supabase
      .from('reservations')
      .select('*')
      .eq('event_date', date)
      .neq('status', 'Cancelled')
      .order('event_time')
    if (data) setDayEvents(data)
    setLoadingDay(false)
  }, [])

  const handleSelectDate = (key: string) => {
    setSelectedDate(prev => prev === key ? null : key)
    fetchDayEvents(key)
    setShowBlockModal(false)
  }

  // ── Block a date ────────────────────────────────────────────
  const handleBlock = async () => {
    if (!selectedDate || !blockReason.trim()) return
    setBlocking(true)
    const { error } = await supabase.from('blocked_dates').insert({
      event_date: selectedDate,
      reason: blockReason.trim(),
    })
    if (error) { alert(error.message) }
    else {
      setBlockReason('')
      setShowBlockModal(false)
      fetchBlocked()
    }
    setBlocking(false)
  }

  // ── Unblock a date ──────────────────────────────────────────
  const handleUnblock = async () => {
    if (!selectedDate) return
    const blocked = blockedDates[selectedDate]
    if (!blocked) return
    const { error } = await supabase.from('blocked_dates').delete().eq('id', blocked.id)
    if (error) { alert(error.message) }
    else { fetchBlocked() }
  }

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11) }
    else setViewMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0) }
    else setViewMonth(m => m + 1)
  }

  const firstDay    = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  const getStatus = (key: string) => {
    if (blockedDates[key]) return 'blocked'
    const c = capacity[key]
    if (!c) return 'available'
    if (c.indoor_count >= MAX_INDOOR && c.outdoor_count >= MAX_OUTDOOR) return 'full'
    if (c.indoor_count > 0 || c.outdoor_count > 0) return 'partial'
    return 'available'
  }

  const isSelectedBlocked = selectedDate ? !!blockedDates[selectedDate] : false

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-20">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Schedule Monitor</span>
          <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">Event <span className="text-black/40">Calendar</span></h3>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          {[
            { color: 'bg-white border-2 border-black/20', label: 'Available' },
            { color: 'bg-[#FFD54F] border-2 border-black', label: 'Partially Booked' },
            { color: 'bg-[#D32F2F] border-2 border-black', label: 'Fully Booked' },
            { color: 'bg-black border-2 border-black', label: 'Blocked / Holiday' },
          ].map(l => (
            <div key={l.label} className="flex items-center gap-2">
              <div className={`w-4 h-4 ${l.color}`} />
              <span className="text-[9px] font-black uppercase tracking-widest text-black/50">{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Capacity reminder */}
      <div className="flex gap-4 flex-wrap">
        <div className="flex items-center gap-3 bg-white border-2 border-black px-4 py-3 shadow-[3px_3px_0px_0px_#000]">
          <Home size={16} className="text-[#D32F2F]" />
          <span className="text-[10px] font-black uppercase tracking-widest">Indoor Limit: <span className="text-[#D32F2F]">{MAX_INDOOR} events/day</span></span>
        </div>
        <div className="flex items-center gap-3 bg-white border-2 border-black px-4 py-3 shadow-[3px_3px_0px_0px_#000]">
          <Sun size={16} className="text-[#D32F2F]" />
          <span className="text-[10px] font-black uppercase tracking-widest">Outdoor Limit: <span className="text-[#D32F2F]">{MAX_OUTDOOR} events/day</span></span>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">

        {/* Calendar */}
        <div className="flex-1 bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000]">
          <div className="flex items-center justify-between p-6 border-b-2 border-black bg-[#F9F9F9]">
            <button onClick={prevMonth} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
              <ChevronLeft size={16} />
            </button>
            <h4 className="font-[1000] text-xl tracking-tighter uppercase">{MONTHS[viewMonth]} {viewYear}</h4>
            <button onClick={nextMonth} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-7 border-b-2 border-black">
            {DAYS.map(d => (
              <div key={d} className="p-3 text-center text-[9px] font-black uppercase tracking-widest text-black/40">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`e-${i}`} className="min-h-[90px] p-2 border-r-2 border-b-2 border-black/5 bg-slate-50/50" />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const key    = getDateKey(viewYear, viewMonth, day)
              const status = getStatus(key)
              const cap    = capacity[key]
              const isToday    = day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear()
              const isSelected = selectedDate === key
              const isBlocked  = status === 'blocked'
              const indoorLeft   = MAX_INDOOR  - (cap?.indoor_count  ?? 0)
              const outdoorLeft  = MAX_OUTDOOR - (cap?.outdoor_count ?? 0)

              return (
                <button key={day} onClick={() => handleSelectDate(key)}
                  className={`min-h-[90px] p-2 border-r-2 border-b-2 border-black/10 relative flex flex-col items-start justify-start transition-all group
                    ${isSelected                              ? 'bg-black text-white border-black ring-2 ring-inset ring-white/20' : ''}
                    ${!isSelected && isBlocked               ? 'bg-black/80 text-white/60' : ''}
                    ${!isSelected && status === 'full'       ? 'bg-[#D32F2F]/10 hover:bg-[#D32F2F]/20' : ''}
                    ${!isSelected && status === 'partial'    ? 'bg-[#FFD54F]/30 hover:bg-[#FFD54F]/50' : ''}
                    ${!isSelected && status === 'available'  ? 'hover:bg-slate-50' : ''}
                  `}
                >
                  {/* Day number */}
                  <span className={`text-sm font-black mb-1.5 ${
                    isToday && !isSelected
                      ? 'w-7 h-7 bg-[#D32F2F] text-white rounded-full flex items-center justify-center text-xs'
                      : isSelected ? 'text-white' : 'text-black'
                  }`}>
                    {day}
                  </span>

                  {/* Blocked state */}
                  {isBlocked && !isSelected && (
                    <div className="flex items-center gap-1 mt-auto">
                      <Ban size={11} className="text-white/70 shrink-0" />
                      <span className="text-[9px] font-black text-white/60 uppercase leading-none hidden lg:block">Blocked</span>
                    </div>
                  )}

                  {/* Slot badges */}
                  {!isBlocked && !isSelected && (
                    <div className="flex flex-col gap-1 w-full mt-auto">
                      {/* Indoor */}
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[7px] font-black uppercase tracking-wider text-black/40 flex items-center gap-0.5">
                            <Home size={7} /> In
                          </span>
                          <span className={`text-[7px] font-black ${indoorLeft === 0 ? 'text-[#D32F2F]' : 'text-black/50'}`}>
                            {indoorLeft}/{MAX_INDOOR}
                          </span>
                        </div>
                        <div className="h-1 w-full bg-black/10 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${indoorLeft === 0 ? 'bg-[#D32F2F]' : 'bg-black/60'}`}
                            style={{ width: `${((MAX_INDOOR - indoorLeft) / MAX_INDOOR) * 100}%` }}
                          />
                        </div>
                      </div>
                      {/* Outdoor */}
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[7px] font-black uppercase tracking-wider text-black/40 flex items-center gap-0.5">
                            <Sun size={7} /> Out
                          </span>
                          <span className={`text-[7px] font-black ${outdoorLeft === 0 ? 'text-[#D32F2F]' : 'text-black/50'}`}>
                            {outdoorLeft}/{MAX_OUTDOOR}
                          </span>
                        </div>
                        <div className="h-1 w-full bg-black/10 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${outdoorLeft === 0 ? 'bg-[#D32F2F]' : 'bg-[#FFD54F]'}`}
                            style={{ width: `${((MAX_OUTDOOR - outdoorLeft) / MAX_OUTDOOR) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Selected state — show slot count in white */}
                  {isSelected && (
                    <div className="flex flex-col gap-1 w-full mt-auto">
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[7px] font-black uppercase tracking-wider text-white/50 flex items-center gap-0.5">
                            <Home size={7} /> In
                          </span>
                          <span className="text-[7px] font-black text-white/80">{indoorLeft}/{MAX_INDOOR}</span>
                        </div>
                        <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-white transition-all"
                            style={{ width: `${((MAX_INDOOR - indoorLeft) / MAX_INDOOR) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[7px] font-black uppercase tracking-wider text-white/50 flex items-center gap-0.5">
                            <Sun size={7} /> Out
                          </span>
                          <span className="text-[7px] font-black text-white/80">{outdoorLeft}/{MAX_OUTDOOR}</span>
                        </div>
                        <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#FFD54F] transition-all"
                            style={{ width: `${((MAX_OUTDOOR - outdoorLeft) / MAX_OUTDOOR) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Detail panel */}
        <div className="w-full xl:w-80 space-y-4">
          {selectedDate ? (
            <motion.div key={selectedDate} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000]">

              <div className="p-5 border-b-2 border-black bg-[#F9F9F9] flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-black/40">Selected Date</p>
                  <h4 className="font-[1000] text-lg tracking-tighter uppercase leading-none">{selectedDate}</h4>
                  {isSelectedBlocked && (
                    <p className="text-[9px] font-black text-[#D32F2F] uppercase mt-0.5">
                      🚫 {blockedDates[selectedDate]?.reason}
                    </p>
                  )}
                </div>
                <button onClick={() => setSelectedDate(null)} className="p-1.5 border-2 border-black hover:bg-black hover:text-white transition-all">
                  <X size={12} />
                </button>
              </div>

              {/* Block / Unblock actions */}
              <div className="p-4 border-b-2 border-black space-y-2">
                {isSelectedBlocked ? (
                  <button onClick={handleUnblock}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-white border-2 border-black text-black font-black text-[10px] tracking-widest uppercase hover:bg-black hover:text-white transition-all shadow-[3px_3px_0px_0px_#000] hover:shadow-none">
                    <Trash2 size={12} /> Unblock This Date
                  </button>
                ) : (
                  <button onClick={() => setShowBlockModal(true)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#D32F2F] text-white font-black text-[10px] tracking-widest uppercase hover:bg-black transition-all shadow-[3px_3px_0px_0px_#000] hover:shadow-none">
                    <Ban size={12} /> Block / Mark as Holiday
                  </button>
                )}
              </div>

              {/* Capacity bars */}
              {!isSelectedBlocked && (
                <div className="p-5 border-b-2 border-black space-y-3">
                  {[
                    { label: 'Indoor', booked: capacity[selectedDate]?.indoor_count ?? 0, max: MAX_INDOOR, icon: <Home size={10}/> },
                    { label: 'Outdoor', booked: capacity[selectedDate]?.outdoor_count ?? 0, max: MAX_OUTDOOR, icon: <Sun size={10}/> },
                  ].map(c => {
                    const available = c.max - c.booked
                    const isFull = available === 0
                    return (
                      <div key={c.label} className="space-y-1.5">
                        <div className="flex justify-between">
                          <span className="text-[9px] font-black uppercase flex items-center gap-1">{c.icon} {c.label}</span>
                          <span className={`text-[9px] font-black ${isFull ? 'text-[#D32F2F]' : 'text-black'}`}>
                            {available} slot{available !== 1 ? 's' : ''} left
                          </span>
                        </div>
                        <div className="h-2 bg-black/5 border border-black/10">
                          {/* bar fills with available portion — full = red, partial = colored, empty = gray */}
                          <div
                            className={`h-full transition-all ${isFull ? 'bg-[#D32F2F]' : c.label === 'Indoor' ? 'bg-black' : 'bg-[#FFD54F]'}`}
                            style={{ width: `${Math.min((available / c.max) * 100, 100)}%` }}
                          />
                        </div>
                        <p className="text-[8px] text-black/30 font-bold">{c.booked} booked · {available} available</p>
                      </div>
                    )
                  })}
                </div>
              )}

              {/* Events list */}
              {!isSelectedBlocked && (
                <div className="p-5 space-y-3">
                  <p className="text-[9px] font-black uppercase tracking-widest text-black/40">Booked Events</p>
                  {loadingDay ? (
                    <div className="flex justify-center py-4">
                      <div className="w-6 h-6 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
                    </div>
                  ) : dayEvents.length > 0 ? dayEvents.map((ev, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 border-2 border-black/5 hover:border-black/20 transition-all">
                      <div className={`w-2 min-h-[8px] rounded-full mt-1 shrink-0 ${ev.venue_type === 'Indoor' ? 'bg-black' : 'bg-[#FFD54F]'}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-black uppercase truncate">{ev.full_name}</p>
                        <p className="text-[9px] text-black/40 font-bold uppercase truncate">{ev.package_name}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Clock size={9} className="text-black/30" />
                          <span className="text-[8px] font-black text-black/30">{ev.event_time} · {ev.venue_type}</span>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="flex items-center gap-2 py-4 text-black/30">
                      <CheckCircle size={16} />
                      <span className="text-[10px] font-black uppercase">No confirmed events</span>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ) : (
            <div className="bg-[#F9F9F9] border-2 border-black/10 p-8 flex flex-col items-center text-center gap-3">
              <Calendar size={32} className="text-black/20" />
              <p className="text-[10px] font-black uppercase tracking-widest text-black/30">Select a date to view capacity, block holidays, or manage bookings</p>
            </div>
          )}
        </div>
      </div>

      {/* Block date modal */}
      <AnimatePresence>
        {showBlockModal && selectedDate && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[200]"
              onClick={() => setShowBlockModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 m-auto w-full max-w-md h-fit bg-white border-4 border-black shadow-[12px_12px_0px_0px_#D32F2F] z-[210] p-8">
              <div className="flex items-center justify-between mb-6 border-b-2 border-black pb-4">
                <div>
                  <h4 className="font-[1000] text-xl uppercase tracking-tighter">Block <span className="text-[#D32F2F]">Date</span></h4>
                  <p className="text-[10px] font-black text-black/40 uppercase tracking-widest mt-0.5">{selectedDate}</p>
                </div>
                <button onClick={() => setShowBlockModal(false)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all">
                  <X size={14} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-2">Reason</label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {['Holiday', 'Day Off', 'Fully Booked', 'Maintenance', 'Private Event'].map(r => (
                      <button key={r} onClick={() => setBlockReason(r)}
                        className={`px-3 py-1.5 text-[9px] font-black uppercase border-2 border-black transition-all ${blockReason === r ? 'bg-black text-white' : 'bg-white hover:bg-slate-50'}`}>
                        {r}
                      </button>
                    ))}
                  </div>
                  <input
                    value={blockReason}
                    onChange={e => setBlockReason(e.target.value)}
                    placeholder="Or type a custom reason..."
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20"
                  />
                </div>
                <button onClick={handleBlock} disabled={blocking || !blockReason.trim()}
                  className="w-full py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-none disabled:opacity-50">
                  <Save size={14} /> {blocking ? 'Blocking...' : 'Confirm Block'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
