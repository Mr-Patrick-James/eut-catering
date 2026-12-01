"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

export default function AnalyticsView() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      {/* STAT CARDS (Retaining the Shadow Pop) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: '₱12.4M', color: '#D32F2F' },
          { label: 'Branches', value: '54', color: '#000' },
          { label: 'Avg Order', value: '₱745', color: '#FFD54F' },
          { label: 'AI Sync', value: '98%', color: '#D32F2F' },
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
        {/* CHART AREA (Cleaner) */}
        <div className="md:col-span-2 bg-white border-2 border-black p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-black text-sm tracking-widest uppercase italic underline decoration-[#FFD54F] decoration-4">Sales Velocity</h3>
            <TrendingUp size={16} className="text-black/20" />
          </div>
          <div className="h-48 w-full bg-slate-50 border-2 border-dashed border-black/5 flex items-center justify-center text-[10px] font-black text-black/20 uppercase tracking-[0.4em]">
            Real-time data stream
          </div>
        </div>

        {/* TOP SELLING (The Menu Style) */}
        <div className="bg-[#FFD54F] border-2 border-black p-6 shadow-[6px_6px_0px_0px_#000]">
          <h3 className="font-black text-sm tracking-widest uppercase italic mb-4">Top Pizzas</h3>
          <div className="space-y-2">
            {['Pepperoni Feast', 'Classic Margherita', 'Special'].map((pizza, i) => (
              <div key={pizza} className="flex justify-between bg-white border-2 border-black p-2 text-[10px] font-black uppercase hover:bg-white/80 transition-colors">
                <span>{i+1}. {pizza}</span>
                <span className="text-[#D32F2F]">🔥</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
