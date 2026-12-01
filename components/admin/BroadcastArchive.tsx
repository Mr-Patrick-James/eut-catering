"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, Filter, Calendar, ChevronRight, 
  ArrowLeft, Download, X, Eye, Radio, 
  Trash2, Copy, Zap, Info
} from 'lucide-react'

// Extended Mock Data
const archiveData = [
  { id: 'TX-104', title: 'EASTER PROMO KICKOFF', target: 'GLOBAL', date: 'MAR 20, 2026', time: '14:20', status: 'Delivered', priority: 'Normal', author: 'ADMIN_01', reach: '54/54 Units' },
  { id: 'TX-103', title: 'CHEESE SUPPLY SHORTAGE', target: 'METRO MANILA', date: 'MAR 18, 2026', time: '09:15', status: 'Delivered', priority: 'High', author: 'ADMIN_01', reach: '22/22 Units' },
  { id: 'TX-102', title: 'SYSTEM MAINTENANCE', target: 'DAVAO UNITS', date: 'MAR 15, 2026', time: '23:00', status: 'Delivered', priority: 'Normal', author: 'SYS_BOT', reach: '8/8 Units' },
  { id: 'TX-101', title: 'EMERGENCY: FIRE DRILL', target: 'GLOBAL', date: 'MAR 10, 2026', time: '10:00', status: 'Delivered', priority: 'Emergency', author: 'ADMIN_02', reach: '54/54 Units' },
]

export default function BroadcastArchive({ onBack }: { onBack: () => void }) {
  const [selectedSignal, setSelectedSignal] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="space-y-8 pb-20"
    >
      {/* 1. HEADER & CONTROLS */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div>
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[10px] font-black tracking-widest uppercase text-black/40 hover:text-[#D32F2F] transition-colors mb-4 group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Return to Composer
          </button>
          <h3 className="text-5xl font-[1000] tracking-tighter uppercase italic leading-none">
            Signal <span className="text-black/20">Archive</span>
          </h3>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/20" size={14} />
            <input 
              type="text" 
              placeholder="SEARCH LOGS..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white border-2 border-black p-3 pl-10 text-[10px] font-black tracking-widest focus:bg-[#FFD54F]/10 focus:outline-none w-64 transition-all"
            />
          </div>
          <button className="px-6 py-3 border-2 border-black bg-white font-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1">
            <Filter size={14} className="inline mr-2" /> Filter
          </button>
          <button className="p-3 border-2 border-black bg-black text-white hover:bg-[#D32F2F] transition-all">
            <Download size={18} />
          </button>
        </div>
      </div>

      {/* 2. THE VAULT TABLE */}
      <div className="bg-white border-4 border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,0.05)] overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black text-white text-[10px] font-black tracking-[0.2em] uppercase">
              <th className="p-6">ID</th>
              <th className="p-6">Transmission Title</th>
              <th className="p-6 hidden md:table-cell">Targeting</th>
              <th className="p-6 hidden sm:table-cell">Priority</th>
              <th className="p-6">Timestamp</th>
              <th className="p-6 text-right">Preview</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-black/5">
            {archiveData.map((tx) => (
              <tr 
                key={tx.id} 
                className="group hover:bg-[#FFD54F]/5 cursor-pointer transition-colors"
                onClick={() => setSelectedSignal(tx)}
              >
                <td className="p-6 text-[10px] font-black text-black/30 group-hover:text-black">{tx.id}</td>
                <td className="p-6">
                  <span className="font-[1000] text-sm tracking-tight uppercase group-hover:text-[#D32F2F] transition-colors">
                    {tx.title}
                  </span>
                </td>
                <td className="p-6 hidden md:table-cell">
                  <span className="text-[10px] font-black uppercase text-black/40">{tx.target}</span>
                </td>
                <td className="p-6 hidden sm:table-cell">
                  <span className={`px-2 py-0.5 border-2 border-black text-[8px] font-black uppercase tracking-tighter ${
                    tx.priority === 'Emergency' ? 'bg-[#D32F2F] text-white' : 
                    tx.priority === 'High' ? 'bg-[#FFD54F]' : 'bg-slate-100 text-black/40'
                  }`}>
                    {tx.priority}
                  </span>
                </td>
                <td className="p-6">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase">{tx.date}</span>
                    <span className="text-[9px] font-bold text-black/20">{tx.time} GMT</span>
                  </div>
                </td>
                <td className="p-6 text-right">
                  <button className="p-2 border-2 border-black group-hover:bg-black group-hover:text-white transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.1)] group-hover:shadow-none">
                    <Eye size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 3. SIGNAL DETAIL DRAWER */}
      <AnimatePresence>
        {selectedSignal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedSignal(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] cursor-pointer"
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-xl bg-white border-l-4 border-black z-[210] flex flex-col shadow-[-20px_0px_60px_rgba(0,0,0,0.3)]"
            >
              <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                <header className="mb-12 flex justify-between items-start">
                   <button 
                    onClick={() => setSelectedSignal(null)}
                    className="p-3 border-2 border-black hover:bg-black hover:text-white transition-colors"
                   >
                     <X size={20} strokeWidth={3} />
                   </button>
                   <div className="flex gap-2">
                      <button className="p-3 border-2 border-black hover:bg-[#FFD54F] transition-colors shadow-[4px_4px_0px_0px_#000] active:shadow-none">
                        <Copy size={16} />
                      </button>
                      <button className="p-3 border-2 border-black hover:bg-[#D32F2F] hover:text-white transition-colors shadow-[4px_4px_0px_0px_#000] active:shadow-none">
                        <Trash2 size={16} />
                      </button>
                   </div>
                </header>

                <div className="space-y-10">
                  <section>
                    <div className="flex items-center gap-3 mb-2">
                       <Radio size={16} className="text-[#D32F2F]" />
                       <span className="text-[10px] font-black tracking-[0.4em] text-black/40 uppercase">Broadcast Dossier</span>
                    </div>
                    <h4 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">{selectedSignal.title}</h4>
                  </section>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 border-2 border-black bg-[#F9F9F9]">
                      <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Author / Entity</span>
                      <span className="text-xs font-black uppercase tracking-widest">{selectedSignal.author}</span>
                    </div>
                    <div className="p-5 border-2 border-black bg-[#F9F9F9]">
                      <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Branch Reach</span>
                      <span className="text-xs font-black uppercase tracking-widest">{selectedSignal.reach}</span>
                    </div>
                  </div>

                  <div className="p-8 border-4 border-black bg-[#FDFDFD] relative shadow-[8px_8px_0px_0px_rgba(0,0,0,0.05)]">
                    <div className="absolute top-0 left-0 w-full h-1 bg-[repeating-linear-gradient(90deg,#000,#000_10px,transparent_10px,transparent_20px)]" />
                    <h5 className="text-[10px] font-black tracking-widest uppercase mb-6 text-[#D32F2F]">Signal Payload:</h5>
                    <p className="font-bold text-lg text-black leading-relaxed italic">
                      "Attention all branch managers. The mandatory menu update for Q2 is now live. Please ensure all digital boards are synced by 06:00 GMT tomorrow. Failure to sync will result in an automated compliance flag."
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2 p-4 bg-blue-50 border-l-4 border-blue-500">
                    <Info size={16} className="text-blue-500" />
                    <span className="text-[9px] font-black uppercase tracking-tighter text-blue-800">Signal integrity verified by global core. No alterations detected.</span>
                  </div>
                </div>
              </div>
              
              {/* Bottom Sticky Tape (Consistent with your fixes) */}
              <div className="shrink-0 w-full h-4 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#FFD54F_10px,#FFD54F_20px)] border-t-2 border-black" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
