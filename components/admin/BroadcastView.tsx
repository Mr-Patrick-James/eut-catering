"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Radio, Send, Zap, Clock, ShieldCheck, 
  Settings, X, Info, AlertTriangle, Building2
} from 'lucide-react'
import BroadcastArchive from './BroadcastArchive'

const history = [
  { id: 1, title: 'EASTER PROMO KICKOFF', target: 'GLOBAL', date: 'MAR 20, 2024', status: 'Delivered', priority: 'Normal' },
  { id: 2, title: 'CHEESE SUPPLY SHORTAGE', target: 'METRO MANILA', date: 'MAR 18, 2024', status: 'Delivered', priority: 'High' },
  { id: 3, title: 'SYSTEM MAINTENANCE', target: 'DAVAO UNITS', date: 'MAR 15, 2024', status: 'Delivered', priority: 'Normal' },
]

export default function BroadcastView() {
  const [priority, setPriority] = useState('Normal')
  const [view, setView] = useState<'composer' | 'archive'>('composer')

  if (view === 'archive') {
    return <BroadcastArchive onBack={() => setView('composer')} />
  }

  return (
    <div className="space-y-8 pb-20 relative">
      {/* 1. SIGNAL STATUS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-black text-white p-8 border-2 border-black flex items-center justify-between group overflow-hidden relative shadow-[8px_8px_0px_0px_rgba(255,213,79,1)]">
           <div className="relative z-10">
              <span className="text-[10px] font-black tracking-widest text-[#FFD54F] uppercase">Active Channels</span>
              <p className="text-5xl font-[1000] tracking-tighter mt-2 italic leading-none">Global <span className="text-white/40 font-black text-2xl">+12 B</span></p>
           </div>
           <Radio size={80} className="absolute -bottom-4 -right-4 text-white/5 group-hover:scale-110 group-hover:rotate-12 transition-transform" />
        </div>
        <div className="bg-[#D32F2F] text-white p-8 border-2 border-black flex items-center justify-between group overflow-hidden relative shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
           <div className="relative z-10">
              <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">Broadcast Integrity</span>
              <p className="text-5xl font-[1000] tracking-tighter mt-2 italic leading-none">100% <span className="text-2xl font-black">SECURE</span></p>
           </div>
           <ShieldCheck size={80} className="absolute -bottom-4 -right-4 text-white/5 group-hover:scale-110 transition-transform" />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
         {/* 2. TRANSMISSION COMPOSER */}
         <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="xl:col-span-2 bg-white border-4 border-black shadow-[20px_20px_0px_0px_#000]"
         >
            <div className="p-8 border-b-4 border-black bg-[#F9F9F9] flex justify-between items-center">
               <div>
                  <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase block mb-1">Command Control</span>
                  <h3 className="text-3xl font-[1000] uppercase italic tracking-tighter">New <span className="text-black/40">Transmission</span></h3>
               </div>
               <Zap className="text-[#FFD54F] animate-pulse" size={32} strokeWidth={3} />
            </div>

            <div className="p-8 space-y-8">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Signal Target</label>
                     <select className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-black uppercase outline-none appearance-none">
                        <option>ALL UNITS (GLOBAL)</option>
                        <option>METRO MANILA CLUSTER</option>
                        <option>CEBU OPERATIONS</option>
                        <option>DAVAO UNITS</option>
                        <option>KIOSK FORMAT ONLY</option>
                     </select>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Transmission Priority</label>
                     <div className="flex gap-2">
                        {['Normal', 'High', 'Emergency'].map(p => (
                           <button 
                              key={p}
                              onClick={() => setPriority(p)}
                              className={`flex-1 py-3 border-2 border-black text-[9px] font-black uppercase tracking-widest transition-all ${
                                 priority === p 
                                 ? (p === 'Emergency' ? 'bg-[#D32F2F] text-white' : 'bg-black text-white') 
                                 : 'bg-white hover:bg-slate-50'
                              }`}
                           >
                              {p}
                           </button>
                        ))}
                     </div>
                  </div>
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Directive Title</label>
                  <input 
                     type="text" 
                     placeholder="E.G. MANDATORY MENU UPDATE..."
                     className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-black uppercase outline-none focus:bg-white"
                  />
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Signal Content (Markdown Supported)</label>
                  <textarea 
                     rows={5}
                     placeholder="ENTER DETAILED DIRECTIVE..."
                     className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-bold uppercase outline-none focus:bg-white resize-none"
                  />
               </div>

               <div className="pt-4 border-t-2 border-black border-dashed">
                  <button className="w-full py-6 bg-black text-white font-[1000] text-sm tracking-[0.4em] uppercase flex items-center justify-center gap-4 hover:bg-[#D32F2F] transition-all shadow-[12px_12px_0px_0px_#FFD54F] group">
                     <Send size={20} className="group-hover:translate-x-2 transition-transform" /> Transmit Signal
                  </button>
                  <p className="text-center text-[8px] font-black text-black/20 uppercase mt-4 tracking-widest">Caution: Signal will be pushed to all branch operational boards immediately.</p>
               </div>
            </div>
         </motion.div>

         {/* 3. TRANSMISSION LOG (Sidebar style) */}
         <div className="space-y-6">
            <h4 className="text-xl font-[1000] uppercase italic tracking-tighter border-b-4 border-black pb-2">Transmission <span className="text-black/40">Log</span></h4>
            <div className="space-y-4">
               {history.map(item => (
                  <motion.div 
                     key={item.id}
                     whileHover={{ x: 5 }}
                     className="p-6 bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000] group cursor-pointer"
                  >
                     <div className="flex justify-between items-start mb-4">
                        <span className={`px-2 py-0.5 border border-black text-[7px] font-black uppercase tracking-widest ${
                           item.priority === 'High' ? 'bg-[#FFD54F]' : 'bg-slate-100'
                        }`}>
                           {item.priority}
                        </span>
                        <span className="text-[8px] font-bold text-black/20 uppercase italic">{item.date}</span>
                     </div>
                     <h5 className="font-[1000] text-sm tracking-tight uppercase mb-1 group-hover:text-[#D32F2F] transition-colors">{item.title}</h5>
                     <div className="flex items-center justify-between mt-4">
                        <span className="text-[10px] font-black text-black/40 uppercase">{item.target}</span>
                        <div className="flex items-center gap-2">
                           <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                           <span className="text-[8px] font-black uppercase text-green-600">DELIVERED</span>
                        </div>
                     </div>
                  </motion.div>
               ))}
            </div>
            <button 
               onClick={() => setView('archive')}
               className="w-full py-4 border-2 border-black font-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all"
            >
               View Full Archive
            </button>
         </div>
      </div>
    </div>
  )
}
