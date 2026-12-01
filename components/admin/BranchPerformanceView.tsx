"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BarChart3, TrendingUp, Clock, Pizza, 
  MapPin, ChevronDown, Calendar, Search, 
  ArrowUpRight, ArrowDownRight, Activity, Users
} from 'lucide-react'
import CalendarPicker from './CalendarPicker'

const performanceData = {
  "QC CENTRAL": {
    revenue: "₱1.2M",
    growth: "+14.2%",
    orders: 1240,
    speed: "12.5 min",
    topSKUs: [
      { name: "Overload Cheese", sales: 420 },
      { name: "Bacon Blast", sales: 380 },
      { name: "Garden Fresh", sales: 240 }
    ],
    heatmap: [
      [2, 3, 5, 8, 10, 12, 10, 8, 15, 20, 18, 12], // 12 hours
      [3, 4, 6, 9, 12, 15, 12, 10, 18, 25, 22, 15]
    ]
  },
  "CEBU IT PARK": {
    revenue: "₱890k",
    growth: "+8.5%",
    orders: 980,
    speed: "14.2 min",
    topSKUs: [
       { name: "Cebu Special", sales: 310 },
       { name: "Overload Cheese", sales: 290 },
       { name: "Pepperoni Max", sales: 210 }
    ],
    heatmap: [
      [1, 2, 4, 6, 8, 10, 8, 6, 12, 18, 15, 10],
      [2, 3, 5, 8, 10, 14, 10, 8, 15, 22, 18, 12]
    ]
  }
}

export default function BranchPerformanceView() {
  const [selectedBranch, setSelectedBranch] = useState("QC CENTRAL")
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const data = performanceData[selectedBranch as keyof typeof performanceData] || performanceData["QC CENTRAL"]

  return (
    <div className="space-y-8 pb-20 relative">
      {/* 1. SELECTION & HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
         <div>
            <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Intelligence Module: PERF_v2</span>
            <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">Branch <span className="text-black/40">Performance</span></h3>
         </div>
         <div className="flex items-center gap-4">
            <div className="relative">
               <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" size={14} />
               <select 
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="bg-white border-2 border-black p-4 pl-12 pr-10 text-[10px] font-black uppercase tracking-widest outline-none shadow-[4px_4px_0px_0px_#000] appearance-none cursor-pointer hover:bg-slate-50 transition-all"
               >
                  <option>QC CENTRAL</option>
                  <option>CEBU IT PARK</option>
                  <option>SM MOA</option>
                  <option>DAVAO ABREEZA</option>
               </select>
               <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40 pointer-events-none" size={14} />
            </div>
            <button 
               onClick={() => setIsCalendarOpen(true)}
               className="p-4 border-2 border-black bg-[#FFD54F] shadow-[4px_4px_0px_0px_#000] hover:bg-black hover:text-white transition-all active:shadow-none active:translate-x-1 active:translate-y-1"
            >
               <Calendar size={18} />
            </button>
         </div>
      </div>

      {/* 2. CORE KPIS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         <div className="bg-black text-white p-8 border-2 border-black shadow-[8px_8px_0px_0px_#D32F2F] group relative overflow-hidden">
            <span className="text-[10px] font-black uppercase text-[#D32F2F] tracking-widest">Gross Revenue</span>
            <p className="text-4xl font-[1000] italic leading-none mt-2">{data.revenue}</p>
            <div className="flex items-center gap-2 mt-4 text-green-400">
               <ArrowUpRight size={14} />
               <span className="text-[10px] font-black uppercase">{data.growth} growth</span>
            </div>
            <BarChart3 size={80} className="absolute -bottom-4 -right-4 text-white/5 group-hover:text-white/10 transition-colors" />
         </div>
         <div className="bg-white p-8 border-2 border-black shadow-[8px_8px_0px_0px_#000] group relative overflow-hidden">
            <span className="text-[10px] font-black uppercase text-black/40 tracking-widest">Order Volume</span>
            <p className="text-4xl font-[1000] italic leading-none mt-2">{data.orders}</p>
            <span className="text-[9px] font-bold text-black/40 mt-4 uppercase block tracking-widest">Processed Units</span>
            <Activity size={80} className="absolute -bottom-4 -right-4 text-black/5 group-hover:text-black/10 transition-colors" />
         </div>
         <div className="bg-white p-8 border-2 border-black shadow-[8px_8px_0px_0px_#000] group relative overflow-hidden">
            <span className="text-[10px] font-black uppercase text-black/40 tracking-widest">Service Speed</span>
            <p className="text-4xl font-[1000] italic leading-none mt-2">{data.speed}</p>
            <span className="text-[9px] font-bold text-black/40 mt-4 uppercase block tracking-widest text-[#D32F2F]">Within SL Target</span>
            <Clock size={80} className="absolute -bottom-4 -right-4 text-black/5 group-hover:text-black/10 transition-colors" />
         </div>
         <div className="bg-[#FFD54F] p-8 border-2 border-black shadow-[8px_8px_0px_0px_#000] group relative overflow-hidden">
            <span className="text-[10px] font-black uppercase text-black/40 tracking-widest">Staff Efficiency</span>
            <p className="text-4xl font-[1000] italic leading-none mt-2">92%</p>
            <span className="text-[9px] font-black text-black/60 mt-4 uppercase block tracking-widest">Operational Peak</span>
            <Users size={80} className="absolute -bottom-4 -right-4 text-black/5 group-hover:text-black/10 transition-colors" />
         </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
         {/* 3. REVENUE HEATMAP */}
         <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-4 border-black shadow-[20px_20px_0px_0px_#000]"
         >
            <div className="p-8 border-b-4 border-black bg-[#F9F9F9]">
               <h4 className="text-2xl font-[1000] uppercase italic tracking-tighter">Velocity <span className="text-black/40">Heatmap</span></h4>
               <p className="text-[9px] font-black text-black/30 uppercase mt-1 tracking-widest italic">Hourly transaction frequency (10AM - 10PM)</p>
            </div>
            <div className="p-8">
               <div className="grid grid-cols-12 gap-2">
                  {data.heatmap.map((row, i) => (
                    row.map((val, j) => (
                      <div 
                        key={`${i}-${j}`}
                        className={`aspect-square border-2 border-black transition-all hover:scale-110 cursor-help ${
                          val > 20 ? 'bg-[#D32F2F]' : 
                          val > 15 ? 'bg-[#FFD54F]' : 
                          val > 10 ? 'bg-orange-200' : 'bg-slate-100'
                        }`}
                        title={`Hour: ${j+10}:00 | Volume: ${val}`}
                      />
                    ))
                  ))}
               </div>
               <div className="flex justify-between mt-4 text-[8px] font-black text-black/40 uppercase tracking-widest">
                  <span>10:00 AM</span>
                  <span>10:00 PM</span>
               </div>
               
               <div className="flex items-center gap-4 mt-8 pt-8 border-t-2 border-black border-dashed">
                  <span className="text-[9px] font-black uppercase tracking-widest text-black/40">Density:</span>
                  <div className="flex items-center gap-2">
                     <div className="w-3 h-3 bg-slate-100 border border-black" />
                     <span className="text-[8px] font-black uppercase">Low</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-3 h-3 bg-[#FFD54F] border border-black" />
                     <span className="text-[8px] font-black uppercase">Normal</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-3 h-3 bg-[#D32F2F] border border-black" />
                     <span className="text-[8px] font-black uppercase">Peak</span>
                  </div>
               </div>
            </div>
         </motion.div>

         {/* 4. TOP SELLING SKUS */}
         <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-4 border-black shadow-[20px_20px_0px_0px_#000]"
         >
            <div className="p-8 border-b-4 border-black bg-[#F9F9F9]">
               <h4 className="text-2xl font-[1000] uppercase italic tracking-tighter">Product <span className="text-black/40">Velocity</span></h4>
               <p className="text-[9px] font-black text-black/30 uppercase mt-1 tracking-widest italic">Top performing menu assets</p>
            </div>
            <div className="p-8 space-y-6">
               {data.topSKUs.map((sku, index) => (
                 <div key={index} className="space-y-2">
                    <div className="flex justify-between items-end">
                       <span className="text-xs font-black uppercase tracking-tight">{sku.name}</span>
                       <span className="text-[10px] font-[1000] italic">{sku.sales} units</span>
                    </div>
                    <div className="h-4 border-2 border-black bg-slate-50 relative overflow-hidden">
                       <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(sku.sales / 500) * 100}%` }}
                          className={`h-full border-r-2 border-black ${index === 0 ? 'bg-[#FFD54F]' : index === 1 ? 'bg-black' : 'bg-[#D32F2F]'}`}
                       />
                    </div>
                 </div>
               ))}
               
               <div className="p-6 bg-slate-50 border-2 border-black border-dashed mt-8">
                  <div className="flex items-center gap-2 mb-2">
                     <Pizza size={16} className="text-[#D32F2F]" />
                     <span className="text-[10px] font-black uppercase">Asset Suggestion</span>
                  </div>
                  <p className="text-[10px] font-bold text-black/60 uppercase leading-relaxed italic">
                     "{selectedBranch} shows high demand for 'Overload Cheese' during lunch hours. Suggest increasing 'Thin Crust' options temporarily."
                  </p>
               </div>
            </div>
         </motion.div>
      </div>
      <CalendarPicker isOpen={isCalendarOpen} onClose={() => setIsCalendarOpen(false)} />
    </div>
  )
}
