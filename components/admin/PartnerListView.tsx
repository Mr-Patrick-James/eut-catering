"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users, MapPin, Phone, Mail,
  TrendingUp, Search,
  ChevronRight, Globe, X, Calendar, CalendarCheck, PartyPopper
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { Reservation } from '@/lib/supabase'

const PAGE_SIZE = 10

export default function PartnerListView() {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Reservation | null>(null)
  const [page, setPage] = useState(1)

  // All bookings belonging to the selected client (matched by email)
  const clientBookings = selected
    ? reservations.filter(r => r.email === selected.email)
    : []

  const fetchClients = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase
      .from('reservations')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setReservations(data)
    setLoading(false)
  }, [])

  useEffect(() => { fetchClients() }, [fetchClients])

  // Deduplicate by email — one entry per unique client
  const uniqueClients = Object.values(
    reservations.reduce<Record<string, Reservation & { totalBookings: number }>>((acc, r) => {
      const key = r.email || r.full_name
      if (!acc[key]) {
        acc[key] = { ...r, totalBookings: 1 }
      } else {
        acc[key].totalBookings += 1
        // Keep the most recent booking date
        if (r.created_at > acc[key].created_at) {
          acc[key] = { ...acc[key], ...r, totalBookings: acc[key].totalBookings }
        }
      }
      return acc
    }, {})
  )

  const filtered = uniqueClients.filter(c =>
    c.full_name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.toLowerCase().includes(search.toLowerCase())
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  // Stats
  const totalClients = uniqueClients.length
  const eventTypes = [...new Set(reservations.map(r => r.event_type).filter(Boolean))]
  const confirmedRate = reservations.length > 0
    ? Math.round((reservations.filter(r => r.status === 'Confirmed' || r.status === 'Completed').length / reservations.length) * 100)
    : 0

  return (
    <div className="space-y-8 pb-20 relative">

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-black text-white p-6 border-2 border-black flex items-center justify-between shadow-[8px_8px_0px_0px_rgba(211,47,47,1)]">
          <div>
            <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase">Total Clients</span>
            <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">{totalClients}</p>
          </div>
          <Users size={40} className="text-white/10" />
        </div>
        <div className="bg-[#FFD54F] text-black p-6 border-2 border-black flex items-center justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div>
            <span className="text-[10px] font-black tracking-widest text-black/40 uppercase">Event Types</span>
            <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">{eventTypes.length}</p>
          </div>
          <Globe size={40} className="text-black/10" />
        </div>
        <div className="bg-white text-black p-6 border-2 border-black flex items-center justify-between shadow-[8px_8px_0px_0px_rgba(211,47,47,1)]">
          <div>
            <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase">Confirmation Rate</span>
            <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">{confirmedRate}% <TrendingUp size={24} className="inline text-[#D32F2F] mb-1" /></p>
          </div>
          <PartyPopper size={40} className="text-black/10" />
        </div>
      </div>

      {/* Client table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-white border-2 border-black shadow-[12px_12px_0px_0px_#000]">

        <div className="p-8 border-b-2 border-black flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#F9F9F9]">
          <div>
            <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Client <span className="text-[#D32F2F]">Registry</span></h3>
            <p className="text-[10px] font-black tracking-widest text-black/30 mt-1 uppercase">{totalClients} registered clients</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/20" size={14} />
            <input type="text" placeholder="Search clients..." value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }}
              className="bg-white border-2 border-black p-3 pl-10 text-[10px] font-black tracking-widest focus:bg-[#FFD54F]/10 focus:outline-none w-64 transition-all" />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center py-16 text-[10px] font-black uppercase text-black/30">No clients found</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {paginated.map((client, index) => (
              <div key={client.id}
                onClick={() => setSelected(client)}
                className={`p-6 flex items-center justify-between group hover:bg-black transition-all border-black cursor-pointer relative
                  ${index % 2 === 0 ? 'lg:border-r-2' : ''}
                  ${index < paginated.length - 2 ? 'border-b-2' : 'max-lg:border-b-2'}`}>
                {selected?.id === client.id && <div className="absolute left-0 top-0 h-full w-1.5 bg-[#D32F2F]" />}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#F3F3F3] border-2 border-black flex items-center justify-center text-xl font-black italic text-black/20 group-hover:text-white group-hover:bg-black transition-all shrink-0">
                    {client.full_name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-[1000] text-sm tracking-tighter uppercase italic group-hover:text-white transition-colors">{client.full_name}</h4>
                    <div className="flex flex-wrap items-center gap-x-3 mt-0.5">
                      {client.phone && (
                        <span className="text-[9px] font-black text-black/40 group-hover:text-white/40 uppercase flex items-center gap-1">
                          <Phone size={9} /> {client.phone}
                        </span>
                      )}
                      <span className="text-[9px] font-black text-[#D32F2F] group-hover:text-[#FFD54F] uppercase flex items-center gap-1">
                        <Calendar size={9} /> {client.event_type}
                      </span>
                    </div>
                    <span className="text-[9px] text-black/30 group-hover:text-white/30 font-semibold">{client.email}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-[10px] font-[1000] text-black group-hover:text-white transition-colors">
                    {(client as any).totalBookings} BOOKING{(client as any).totalBookings !== 1 ? 'S' : ''}
                  </span>
                  <span className={`text-[8px] font-black px-2 py-0.5 border border-black uppercase ${
                    client.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                    client.status === 'Pending'   ? 'bg-[#FFD54F] text-black' :
                    client.status === 'Completed' ? 'bg-black text-white' :
                    'bg-red-100 text-red-700'}`}>
                    {client.status}
                  </span>
                  <ChevronRight size={14} className="text-black/30 group-hover:text-white mt-1" strokeWidth={3} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && filtered.length > PAGE_SIZE && (
          <div className="p-6 border-t-2 border-black flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F9F9F9]">
            <span className="text-[10px] font-black tracking-widest text-black/40 uppercase">
              Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} clients
            </span>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] disabled:opacity-30">
                <ChevronRight className="rotate-180" size={16} strokeWidth={3} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-10 h-10 border-2 border-black flex items-center justify-center font-[1000] text-sm transition-all shadow-[2px_2px_0px_0px_#000] ${p === page ? 'bg-black text-[#FFD54F]' : 'bg-white hover:bg-slate-100'}`}>
                  {p}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] disabled:opacity-30">
                <ChevronRight size={16} strokeWidth={3} />
              </button>
            </div>
          </div>
        )}
      </motion.div>

      {/* Client detail slide-out */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] cursor-pointer" />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-xl bg-white border-l-4 border-black z-[110] shadow-[-20px_0px_50px_rgba(0,0,0,0.2)] flex flex-col">

              <div className="flex-1 overflow-y-auto p-10 pb-12">
                <div className="flex justify-between items-start mb-10">
                  <button onClick={() => setSelected(null)}
                    className="p-3 border-2 border-black hover:bg-black hover:text-white transition-colors shadow-[4px_4px_0px_0px_#000]">
                    <X size={20} strokeWidth={3} />
                  </button>
                </div>

                <div className="space-y-8">
                  {/* Name + status */}
                  <div className="flex items-end gap-5">
                    <div className="w-20 h-20 bg-black border-4 border-black flex items-center justify-center text-3xl font-[1000] italic text-white shrink-0">
                      {selected.full_name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">{selected.full_name}</h4>
                      <span className={`inline-block mt-2 px-3 py-0.5 border-2 border-black text-[8px] font-black uppercase ${
                        selected.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                        selected.status === 'Pending'   ? 'bg-[#FFD54F] text-black' :
                        selected.status === 'Completed' ? 'bg-black text-white' :
                        'bg-red-100 text-red-700'}`}>
                        {selected.status}
                      </span>
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 border-2 border-black bg-[#F9F9F9]">
                      <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Email</span>
                      <span className="text-xs font-black truncate block">{selected.email}</span>
                    </div>
                    <div className="p-4 border-2 border-black bg-[#F9F9F9]">
                      <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Phone</span>
                      <span className="text-xs font-black">{selected.phone || '—'}</span>
                    </div>
                  </div>

                  {/* All bookings */}
                  <div className="space-y-3">
                    <p className="text-[10px] font-black uppercase tracking-widest text-black/40 border-b-2 border-black pb-2">
                      All Bookings ({clientBookings.length})
                    </p>
                    {clientBookings.map((booking, i) => (
                      <div key={booking.id} className="border-2 border-black bg-[#F9F9F9]">
                        {/* Booking header */}
                        <div className={`flex items-center justify-between px-4 py-2 border-b border-black/10 ${
                          booking.status === 'Confirmed' ? 'bg-green-50' :
                          booking.status === 'Pending'   ? 'bg-[#FFD54F]/30' :
                          booking.status === 'Completed' ? 'bg-black/5' :
                          'bg-red-50'}`}>
                          <span className="text-[9px] font-black uppercase tracking-widest">Booking #{i + 1}</span>
                          <span className={`text-[8px] font-black px-2 py-0.5 border border-black uppercase ${
                            booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                            booking.status === 'Pending'   ? 'bg-[#FFD54F] text-black' :
                            booking.status === 'Completed' ? 'bg-black text-white' :
                            'bg-red-100 text-red-700'}`}>
                            {booking.status}
                          </span>
                        </div>
                        {/* Booking details */}
                        <div className="p-4 grid grid-cols-2 gap-3">
                          {[
                            { label: 'Package',    value: booking.package_name },
                            { label: 'Event Type', value: booking.event_type },
                            { label: 'Event Date', value: booking.event_date },
                            { label: 'Event Time', value: booking.event_time },
                            { label: 'Venue',      value: booking.venue_type },
                            { label: 'Guests',     value: `${booking.guest_count} pax` },
                          ].map((d, j) => (
                            <div key={j}>
                              <span className="text-[8px] font-black text-black/40 uppercase block mb-0.5">{d.label}</span>
                              <p className="text-xs font-bold truncate">{d.value || '—'}</p>
                            </div>
                          ))}
                          {booking.special_requests && (
                            <div className="col-span-2">
                              <span className="text-[8px] font-black text-black/40 uppercase block mb-0.5">Special Requests</span>
                              <p className="text-xs font-semibold text-black/60 leading-relaxed">{booking.special_requests}</p>
                            </div>
                          )}
                        </div>
                        <div className="px-4 pb-3">
                          <span className="text-[8px] font-black text-black/30 uppercase">
                            Submitted: {new Date(booking.created_at).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="shrink-0 w-full h-4 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#FFD54F_10px,#FFD54F_20px)] border-t-2 border-black" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
