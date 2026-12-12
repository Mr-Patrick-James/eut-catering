"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ChevronDown, CheckCircle, Clock, XCircle, AlertCircle, X, ChevronRight, Package } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { Reservation } from '@/lib/supabase'

const statusColors: Record<string, string> = {
  Pending:   'bg-[#FFD54F] text-black',
  Confirmed: 'bg-green-100 text-green-700',
  Cancelled: 'bg-[#D32F2F] text-white',
  Completed: 'bg-black text-white',
}

const statusIcons: Record<string, React.ReactNode> = {
  Pending:   <Clock size={12} />,
  Confirmed: <CheckCircle size={12} />,
  Cancelled: <XCircle size={12} />,
  Completed: <CheckCircle size={12} />,
}

export default function OperationalOrderBoardView() {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading]           = useState(true)
  const [filter, setFilter]             = useState('All')
  const [search, setSearch]             = useState('')
  const [selected, setSelected]         = useState<Reservation | null>(null)
  const [updating, setUpdating]         = useState(false)

  const fetchReservations = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase
      .from('reservations')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setReservations(data)
    setLoading(false)
  }, [])

  useEffect(() => { fetchReservations() }, [fetchReservations])

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdating(true)
    
    // Find the reservation being changed
    const res = reservations.find(r => r.id === id) ?? selected
    const oldStatus = res?.status ?? ''

    const { error } = await supabase
      .from('reservations')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', id)

    if (!error && res) {
      // ── Set total_price from package base_price when Confirmed ──
      if (newStatus === 'Confirmed' && res.package_id) {
        const { data: pkg } = await supabase
          .from('packages')
          .select('base_price')
          .eq('id', res.package_id)
          .single()
        const basePrice = pkg?.base_price ?? 0
        const addOnTotal = res.selected_checklist
          ? res.selected_checklist.reduce((sum, i) => sum + i.price * Number(i.qty || 1), 0)
          : 0
        await supabase.from('reservations')
          .update({ total_price: basePrice + addOnTotal })
          .eq('id', id)
      }
      // ───────────────────────────────────────────────────────────
      const eventDate = res.event_date
      const isIndoor  = res.venue_type === 'Indoor'
      const field     = isIndoor ? 'indoor_count' : 'outdoor_count'

      const wasActive = oldStatus === 'Confirmed' || oldStatus === 'Completed'
      const isNowActive = newStatus === 'Confirmed' || newStatus === 'Completed'

      if (!wasActive && isNowActive) {
        // Increment: get current count then upsert
        const { data: cap } = await supabase
          .from('daily_capacity')
          .select('*')
          .eq('event_date', eventDate)
          .single()

        if (cap) {
          await supabase.from('daily_capacity').update({
            [field]: cap[field] + 1,
          }).eq('event_date', eventDate)
        } else {
          await supabase.from('daily_capacity').insert({
            event_date:     eventDate,
            indoor_count:   isIndoor ? 1 : 0,
            outdoor_count:  isIndoor ? 0 : 1,
          })
        }
      } else if (wasActive && !isNowActive) {
        // Decrement
        const { data: cap } = await supabase
          .from('daily_capacity')
          .select('*')
          .eq('event_date', eventDate)
          .single()

        if (cap) {
          await supabase.from('daily_capacity').update({
            [field]: Math.max(0, cap[field] - 1),
          }).eq('event_date', eventDate)
        }
      }
      // ─────────────────────────────────────────────────────────

      await fetchReservations()
      setSelected(prev => prev ? { ...prev, status: newStatus } : null)

      // Send email notification to client
      if ((newStatus === 'Confirmed' || newStatus === 'Cancelled') && selected) {
        try {
          await fetch('/api/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: newStatus === 'Confirmed' ? 'reservation_confirmed' : 'reservation_cancelled',
              clientName:    selected.full_name,
              clientEmail:   selected.email,
              packageName:   selected.package_name,
              eventType:     selected.event_type,
              eventDate:     selected.event_date,
              eventTime:     selected.event_time,
              venueType:     selected.venue_type,
              guestCount:    selected.guest_count,
              reservationId: selected.id,
            }),
          })
        } catch (emailErr) {
          console.error('Email notification failed:', emailErr)
        }
      }
    }
    setUpdating(false)
  }

  const filtered = reservations.filter(r => {
    const matchStatus = filter === 'All' || r.status === filter
    const matchSearch = r.full_name.toLowerCase().includes(search.toLowerCase()) ||
                        r.package_name.toLowerCase().includes(search.toLowerCase()) ||
                        r.id.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  const counts = {
    All:       reservations.length,
    Pending:   reservations.filter(r => r.status === 'Pending').length,
    Confirmed: reservations.filter(r => r.status === 'Confirmed').length,
    Cancelled: reservations.filter(r => r.status === 'Cancelled').length,
    Completed: reservations.filter(r => r.status === 'Completed').length,
  }

  return (
    <div className="space-y-6 pb-20">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Incoming Reservations</span>
          <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">Reservations <span className="text-black/40">Board</span></h3>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/30" />
            <input type="text" placeholder="Search name, package, ID..." value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-white border-2 border-black p-3 pl-9 text-[10px] font-black tracking-widest focus:outline-none w-56 shadow-[3px_3px_0px_0px_#000]" />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(counts).map(([status, count]) => (
          <button key={status} onClick={() => setFilter(status)}
            className={`p-4 border-2 border-black text-left transition-all shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 ${filter === status ? 'bg-black text-white' : 'bg-white'}`}>
            <p className={`text-[9px] font-black uppercase tracking-widest mb-1 ${filter === status ? 'text-white/60' : 'text-black/40'}`}>{status}</p>
            <p className="text-2xl font-[1000] italic">{count}</p>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F9F9F9] border-b-2 border-black">
              <tr>
                {['Client', 'Package', 'Date', 'Venue', 'Guests', 'Status', ''].map(h => (
                  <th key={h} className="p-4 text-[9px] font-black uppercase tracking-widest text-black/40">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/5">
              {loading ? (
                <tr><td colSpan={7} className="p-10 text-center">
                  <div className="w-8 h-8 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin mx-auto" />
                </td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={7} className="p-10 text-center text-[10px] font-black uppercase text-black/30">No reservations found</td></tr>
              ) : filtered.map(res => (
                <tr key={res.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setSelected(res)}>
                  <td className="p-4">
                    <p className="font-[1000] text-sm uppercase tracking-tight">{res.full_name}</p>
                    <p className="text-[9px] text-black/30 font-bold uppercase">{res.event_type}</p>
                  </td>
                  <td className="p-4 text-[10px] font-black uppercase">{res.package_name}</td>
                  <td className="p-4 text-[10px] font-black">{res.event_date}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 text-[8px] font-black uppercase border border-black ${res.venue_type === 'Indoor' ? 'bg-black/5' : 'bg-[#FFD54F]/30'}`}>
                      {res.venue_type}
                    </span>
                  </td>
                  <td className="p-4 text-[10px] font-black">{res.guest_count} pax</td>
                  <td className="p-4">
                    <span className={`flex items-center gap-1 w-fit px-2 py-1 text-[8px] font-black uppercase border-2 border-black ${statusColors[res.status] ?? 'bg-white'}`}>
                      {statusIcons[res.status]}{res.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <ChevronRight size={14} className="text-black/30" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-out detail panel */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white border-l-4 border-black z-[110] flex flex-col shadow-[-20px_0_50px_rgba(0,0,0,0.1)]">

              <div className="p-6 border-b-2 border-black bg-[#F9F9F9] flex justify-between items-start">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mb-1">Reservation Details</p>
                  <h4 className="text-xl font-[1000] uppercase tracking-tighter">{selected.full_name}</h4>
                  <p className="text-[9px] font-black text-black/30 uppercase mt-0.5">{selected.id.slice(0,8).toUpperCase()}</p>
                </div>
                <button onClick={() => setSelected(null)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all">
                  <X size={16} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-5">

                {/* Status badge */}
                <span className={`flex items-center gap-2 w-fit px-4 py-2 text-[10px] font-black uppercase border-2 border-black ${statusColors[selected.status] ?? 'bg-white'}`}>
                  {statusIcons[selected.status]}{selected.status}
                </span>

                {/* Details grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Package',    value: selected.package_name },
                    { label: 'Event Type', value: selected.event_type },
                    { label: 'Date',       value: selected.event_date },
                    { label: 'Time',       value: selected.event_time },
                    { label: 'Venue',      value: selected.venue_type },
                    { label: 'Guests',     value: `${selected.guest_count} pax` },
                    { label: 'Location',   value: selected.event_location ?? '—' },
                  ].map((d, i) => (
                    <div key={i} className="bg-[#F9F9F9] p-3 border border-black/10">
                      <p className="text-[8px] font-black uppercase tracking-widest text-black/30 mb-0.5">{d.label}</p>
                      <p className="text-xs font-bold uppercase">{d.value}</p>
                    </div>
                  ))}
                </div>

                {/* Contact */}
                <div className="space-y-2 p-4 bg-[#F9F9F9] border-2 border-black">
                  <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mb-2">Contact Info</p>
                  <p className="text-xs font-bold">{selected.email}</p>
                  <p className="text-xs font-bold">{selected.phone}</p>
                </div>

                {/* Special requests */}
                {selected.special_requests && (
                  <div className="p-4 bg-[#FFD54F]/20 border-2 border-[#FFD54F]">
                    <p className="text-[9px] font-black uppercase tracking-widest mb-1">Special Requests</p>
                    <p className="text-xs font-semibold text-black/70">{selected.special_requests}</p>
                  </div>
                )}

                {/* Custom checklist */}
                {selected.selected_checklist && selected.selected_checklist.length > 0 && (
                  <div className="border-2 border-black">
                    <div className="p-3 bg-black flex items-center justify-between">
                      <p className="text-[9px] font-black uppercase tracking-widest text-white">Customer Add-ons</p>
                      <span className="text-[8px] font-black text-[#FFD54F] uppercase">{selected.selected_checklist.length} items</span>
                    </div>
                    <div className="divide-y divide-black/10">
                      {selected.selected_checklist.map((item, i) => {
                        const lineTotal = item.price * Number(item.qty || 1)
                        return (
                          <div key={i} className="p-3 flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <p className="text-[11px] font-black uppercase truncate">{item.name}</p>
                              {item.note && <p className="text-[9px] text-black/40 font-semibold mt-0.5">{item.note}</p>}
                            </div>
                            <div className="text-right shrink-0">
                              <p className="text-[10px] font-black">x{item.qty} · ₱{item.price.toLocaleString()}</p>
                              <p className="text-[10px] font-black text-[#D32F2F]">₱{lineTotal.toLocaleString()}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                    {/* Add-on subtotal */}
                    <div className="p-3 border-t-2 border-black bg-[#F9F9F9] flex items-center justify-between">
                      <p className="text-[9px] font-black uppercase tracking-widest text-black/50">Add-on Subtotal</p>
                      <p className="text-sm font-[1000] text-black">
                        ₱{selected.selected_checklist.reduce((sum, i) => sum + i.price * Number(i.qty || 1), 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                )}

                {/* Final price summary */}
                {(selected.total_price != null || (selected.selected_checklist && selected.selected_checklist.length > 0)) && (
                  <div className="border-2 border-black bg-[#FFD54F]/10">
                    <div className="p-3 border-b-2 border-black bg-[#FFD54F]">
                      <p className="text-[9px] font-black uppercase tracking-widest">Price Summary</p>
                    </div>
                    <div className="p-3 space-y-2">
                      {selected.total_price != null && (
                        <div className="flex justify-between">
                          <span className="text-[10px] font-black text-black/60 uppercase">Package Base Price</span>
                          <span className="text-[10px] font-black">₱{selected.total_price.toLocaleString()}</span>
                        </div>
                      )}
                      {selected.selected_checklist && selected.selected_checklist.length > 0 && (
                        <div className="flex justify-between">
                          <span className="text-[10px] font-black text-black/60 uppercase">Customer Add-ons</span>
                          <span className="text-[10px] font-black">
                            ₱{selected.selected_checklist.reduce((sum, i) => sum + i.price * Number(i.qty || 1), 0).toLocaleString()}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between pt-2 border-t-2 border-black">
                        <span className="text-[11px] font-[1000] uppercase">Total</span>
                        <span className="text-[11px] font-[1000] text-[#D32F2F]">
                          ₱{(
                            (selected.total_price ?? 0) +
                            (selected.selected_checklist?.reduce((sum, i) => sum + i.price * Number(i.qty || 1), 0) ?? 0)
                          ).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="p-5 border-t-2 border-black space-y-3 bg-[#F9F9F9]">
                <p className="text-[9px] font-black uppercase tracking-widest text-black/40">Update Status</p>
                <div className="grid grid-cols-2 gap-3">
                  {['Confirmed', 'Pending', 'Completed', 'Cancelled'].map(status => (
                    <button key={status} disabled={updating || selected.status === status}
                      onClick={() => handleStatusChange(selected.id, status)}
                      className={`py-3 text-[9px] font-black uppercase tracking-widest border-2 border-black transition-all shadow-[3px_3px_0px_0px_#000] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed
                        ${selected.status === status ? 'bg-black text-white' :
                          status === 'Confirmed' ? 'bg-green-100 hover:bg-green-200' :
                          status === 'Cancelled' ? 'bg-red-100 hover:bg-red-200' :
                          status === 'Completed' ? 'bg-black/5 hover:bg-black/10' :
                          'bg-[#FFD54F]/30 hover:bg-[#FFD54F]/60'}`}>
                      {updating ? '...' : status}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
