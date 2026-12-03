"use client"

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, CalendarCheck, Users, Clock, Star } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { Reservation } from '@/lib/supabase'

export default function AnalyticsView() {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from('reservations')
        .select('*')
        .order('created_at', { ascending: false })
      if (data) setReservations(data)
      setLoading(false)
    }
    fetch()
  }, [])

  const total     = reservations.length
  const confirmed = reservations.filter(r => r.status === 'Confirmed').length
  const pending   = reservations.filter(r => r.status === 'Pending').length
  const completed = reservations.filter(r => r.status === 'Completed').length

  // Package breakdown
  const pkgCounts: Record<string, number> = {}
  reservations.forEach(r => {
    const name = r.package_name.split(' —')[0].split(' Package')[0].trim()
    pkgCounts[name] = (pkgCounts[name] ?? 0) + 1
  })
  const topPackages = Object.entries(pkgCounts).sort((a, b) => b[1] - a[1]).slice(0, 4)
  const maxPkg = topPackages[0]?.[1] ?? 1

  // Event type breakdown
  const typeCounts: Record<string, number> = {}
  reservations.forEach(r => { typeCounts[r.event_type] = (typeCounts[r.event_type] ?? 0) + 1 })
  const eventTypes = Object.entries(typeCounts).sort((a, b) => b[1] - a[1])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {[
          { label: 'Total Bookings',   value: total,     icon: CalendarCheck, color: '#D32F2F' },
          { label: 'Confirmed',        value: confirmed, icon: Star,          color: '#000' },
          { label: 'Pending',          value: pending,   icon: Clock,         color: '#FFD54F' },
          { label: 'Completed',        value: completed, icon: Users,         color: '#D32F2F' },
        ].map((s, i) => (
          <div key={i} className="bg-white border-2 border-black p-5 shadow-[4px_4px_0px_0px_#000] relative overflow-hidden group">
            <p className="text-[9px] font-black tracking-widest uppercase text-black/40 mb-1">{s.label}</p>
            <p className="text-3xl font-[1000] italic">{s.value}</p>
            <s.icon size={48} className="absolute -bottom-2 -right-2 opacity-5 group-hover:opacity-10 transition-opacity" style={{ color: s.color }} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        {/* Package popularity */}
        <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp size={18} className="text-[#D32F2F]" />
            <h4 className="font-[1000] text-sm uppercase tracking-widest">Package Popularity</h4>
          </div>
          {topPackages.length === 0 ? (
            <p className="text-[10px] font-black uppercase text-black/30 text-center py-8">No data yet</p>
          ) : (
            <div className="space-y-5">
              {topPackages.map(([name, count], i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[10px] font-black uppercase">{name}</span>
                    <span className="text-[10px] font-black text-[#D32F2F]">{count} booking{count !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="h-3 bg-black/5 border border-black/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(count / maxPkg) * 100}%` }}
                      transition={{ delay: i * 0.1, duration: 0.7 }}
                      className={`h-full border-r-2 border-black ${i === 0 ? 'bg-[#D32F2F]' : i === 1 ? 'bg-[#FFD54F]' : 'bg-black/40'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Event type breakdown */}
        <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6">
          <div className="flex items-center gap-3 mb-6">
            <Star size={18} className="text-[#D32F2F]" />
            <h4 className="font-[1000] text-sm uppercase tracking-widest">Bookings by Event Type</h4>
          </div>
          {eventTypes.length === 0 ? (
            <p className="text-[10px] font-black uppercase text-black/30 text-center py-8">No data yet</p>
          ) : (
            <div className="space-y-3">
              {eventTypes.map(([type, count], i) => (
                <div key={i} className="flex items-center justify-between p-3 border-2 border-black/5 hover:border-black/20 transition-all">
                  <span className="text-[10px] font-black uppercase">{type}</span>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-24 bg-black/5">
                      <div className="h-full bg-[#D32F2F]"
                        style={{ width: `${(count / (eventTypes[0]?.[1] ?? 1)) * 100}%` }} />
                    </div>
                    <span className="text-[10px] font-black w-4 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent reservations */}
        <div className="xl:col-span-2 bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6">
          <div className="flex items-center gap-3 mb-6">
            <CalendarCheck size={18} className="text-[#D32F2F]" />
            <h4 className="font-[1000] text-sm uppercase tracking-widest">Recent Reservations</h4>
          </div>
          {reservations.length === 0 ? (
            <p className="text-[10px] font-black uppercase text-black/30 text-center py-8">No reservations yet</p>
          ) : (
            <div className="space-y-3">
              {reservations.slice(0, 6).map((r, i) => (
                <div key={i} className="flex items-center justify-between p-3 border-2 border-black/5 hover:border-black/20 transition-all gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-[1000] text-xs uppercase truncate">{r.full_name}</p>
                    <p className="text-[9px] text-black/40 font-bold uppercase">{r.package_name} · {r.event_date}</p>
                  </div>
                  <span className={`shrink-0 text-[8px] font-black px-2 py-1 uppercase border-2 border-black ${
                    r.status === 'Confirmed' ? 'bg-black text-white' :
                    r.status === 'Pending'   ? 'bg-[#FFD54F] text-black' :
                    r.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'}`}>
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </motion.div>
  )
}
