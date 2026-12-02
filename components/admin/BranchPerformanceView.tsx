"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, CalendarCheck, Users, Star, Clock } from 'lucide-react'

const monthlyBookings = [
  { month: 'Jul', count: 8 },
  { month: 'Aug', count: 12 },
  { month: 'Sep', count: 10 },
  { month: 'Oct', count: 15 },
  { month: 'Nov', count: 18 },
  { month: 'Dec', count: 14 },
]

const packageStats = [
  { name: 'Intimate Package', bookings: 42, pct: 84 },
  { name: 'Social Package', bookings: 35, pct: 70 },
  { name: 'Grand Package', bookings: 28, pct: 56 },
  { name: 'Corporate Package', bookings: 23, pct: 46 },
]

const eventTypeStats = [
  { type: 'Birthday', count: 38 },
  { type: 'Wedding', count: 22 },
  { type: 'Debut', count: 18 },
  { type: 'Corporate', count: 15 },
  { type: 'Other', count: 35 },
]

const maxBookings = Math.max(...monthlyBookings.map(m => m.count))

export default function BranchPerformanceView() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 pb-20">

      {/* Header */}
      <div>
        <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">System Reports</span>
        <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">Reservation <span className="text-black/40">Reports</span></h3>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {[
          { label: 'Total Reservations', value: '128', icon: CalendarCheck, color: '#D32F2F' },
          { label: 'Confirmed', value: '98', icon: Star, color: '#000' },
          { label: 'Pending', value: '16', icon: Clock, color: '#FFD54F' },
          { label: 'Total Clients', value: '84', icon: Users, color: '#D32F2F' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white border-2 border-black p-5 shadow-[4px_4px_0px_0px_#000] relative overflow-hidden group">
            <p className="text-[9px] font-black tracking-widest uppercase text-black/40 mb-1">{kpi.label}</p>
            <p className="text-3xl font-[1000] italic">{kpi.value}</p>
            <kpi.icon size={48} className="absolute -bottom-2 -right-2 opacity-5 group-hover:opacity-10 transition-opacity" style={{ color: kpi.color }} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        {/* Monthly booking chart */}
        <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 size={18} className="text-[#D32F2F]" />
            <h4 className="font-[1000] text-sm uppercase tracking-widest">Monthly Booking Trend</h4>
          </div>
          <div className="flex items-end gap-3 h-40">
            {monthlyBookings.map((m, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] font-black text-black/40">{m.count}</span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(m.count / maxBookings) * 100}%` }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="w-full bg-[#D32F2F] border-2 border-black min-h-[8px]"
                />
                <span className="text-[9px] font-black uppercase text-black/50">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Package popularity */}
        <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp size={18} className="text-[#D32F2F]" />
            <h4 className="font-[1000] text-sm uppercase tracking-widest">Package Popularity</h4>
          </div>
          <div className="space-y-5">
            {packageStats.map((pkg, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[10px] font-black uppercase">{pkg.name}</span>
                  <span className="text-[10px] font-black text-[#D32F2F]">{pkg.bookings} bookings</span>
                </div>
                <div className="h-3 bg-black/5 border border-black/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pkg.pct}%` }}
                    transition={{ delay: i * 0.1, duration: 0.7 }}
                    className={`h-full border-r-2 border-black ${i === 0 ? 'bg-[#D32F2F]' : i === 1 ? 'bg-[#FFD54F]' : i === 2 ? 'bg-black' : 'bg-black/40'}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Event type breakdown */}
        <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6">
          <div className="flex items-center gap-3 mb-6">
            <Star size={18} className="text-[#D32F2F]" />
            <h4 className="font-[1000] text-sm uppercase tracking-widest">Bookings by Event Type</h4>
          </div>
          <div className="space-y-3">
            {eventTypeStats.map((ev, i) => (
              <div key={i} className="flex items-center justify-between p-3 border-2 border-black/5 hover:border-black/20 transition-all">
                <span className="text-[10px] font-black uppercase">{ev.type}</span>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-24 bg-black/5">
                    <div
                      className="h-full bg-[#D32F2F]"
                      style={{ width: `${(ev.count / 38) * 100}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-black w-6 text-right">{ev.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="bg-[#FFD54F] border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6">
          <h4 className="font-[1000] text-sm uppercase tracking-widest mb-6">Recent Reservations</h4>
          <div className="space-y-3">
            {[
              { name: 'Juan dela Cruz', pkg: 'Intimate', date: 'Dec 10', status: 'Confirmed' },
              { name: 'Maria Santos', pkg: 'Grand', date: 'Dec 14', status: 'Pending' },
              { name: 'Carlo Reyes', pkg: 'Social', date: 'Dec 18', status: 'Confirmed' },
              { name: 'Ana Lim', pkg: 'Corporate', date: 'Dec 20', status: 'Pending' },
            ].map((r, i) => (
              <div key={i} className="bg-white border-2 border-black p-3 flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-black uppercase">{r.name}</p>
                  <p className="text-[8px] text-black/40 font-bold uppercase">{r.pkg} · {r.date}</p>
                </div>
                <span className={`text-[8px] font-black px-2 py-0.5 uppercase border border-black ${r.status === 'Confirmed' ? 'bg-black text-white' : 'bg-[#FFD54F] text-black'}`}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
