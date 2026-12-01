"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

export default function AnalyticsView() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Bookings', value: '128', color: '#D32F2F' },
          { label: 'Upcoming Events', value: '14', color: '#000' },
          { label: 'Confirmed', value: '98', color: '#FFD54F' },
          { label: 'Pending', value: '16', color: '#D32F2F' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border-2 border-black p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:-translate-y-1 transition-transform">
            <p className="text-[9px] font-black tracking-[0.2em] text-black/40 uppercase mb-2">{stat.label}</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-[1000] tracking-tighter">{stat.value}</span>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: stat.color }} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* BOOKING TREND */}
        <div className="md:col-span-2 bg-white border-2 border-black p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-black text-sm tracking-widest uppercase italic underline decoration-[#FFD54F] decoration-4">Booking Trend</h3>
            <TrendingUp size={16} className="text-black/20" />
          </div>
          <div className="h-48 w-full bg-slate-50 border-2 border-dashed border-black/5 flex items-center justify-center text-[10px] font-black text-black/20 uppercase tracking-[0.4em]">
            Real-time data stream
          </div>
        </div>

        {/* TOP PACKAGES */}
        <div className="bg-[#FFD54F] border-2 border-black p-6 shadow-[6px_6px_0px_0px_#000]">
          <h3 className="font-black text-sm tracking-widest uppercase italic mb-4">Top Packages</h3>
          <div className="space-y-2">
            {['Intimate Package', 'Social Package', 'Grand Package'].map((pkg, i) => (
              <div key={pkg} className="flex justify-between bg-white border-2 border-black p-2 text-[10px] font-black uppercase hover:bg-white/80 transition-colors">
                <span>{i + 1}. {pkg}</span>
                <span className="text-[#D32F2F]">🔥</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RECENT RESERVATIONS */}
      <div className="bg-white border-2 border-black p-6">
        <h3 className="font-black text-sm tracking-widest uppercase italic mb-6 underline decoration-[#D32F2F] decoration-4">Recent Reservations</h3>
        <div className="space-y-3">
          {[
            { name: 'Juan dela Cruz', pkg: 'Intimate Package', date: 'Dec 10, 2024', status: 'Confirmed' },
            { name: 'Maria Santos', pkg: 'Grand Package', date: 'Dec 14, 2024', status: 'Pending' },
            { name: 'Carlo Reyes', pkg: 'Social Package', date: 'Dec 18, 2024', status: 'Confirmed' },
            { name: 'Ana Lim', pkg: 'Corporate Package', date: 'Dec 20, 2024', status: 'Pending' },
          ].map((res, i) => (
            <div key={i} className="flex items-center justify-between border-2 border-black/5 p-3 hover:border-black/20 transition-colors">
              <div>
                <p className="font-black text-xs uppercase">{res.name}</p>
                <p className="text-[9px] text-black/40 font-black tracking-widest uppercase">{res.pkg} · {res.date}</p>
              </div>
              <span className={`text-[9px] font-black tracking-widest uppercase px-3 py-1 ${
                res.status === 'Confirmed' ? 'bg-black text-white' : 'bg-[#FFD54F] text-black border border-black'
              }`}>
                {res.status}
              </span>
            </div>
          ))}
        </div>
      </div>

    </motion.div>
  )
}
