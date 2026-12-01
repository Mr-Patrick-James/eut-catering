"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Settings, 
  Cpu, 
  ShieldAlert, 
  BellRing, 
  Globe, 
  Save,
  RefreshCw,
  Database
} from 'lucide-react'

export default function SystemSettings() {
  const [aiEnabled, setAiEnabled] = useState(true)

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="max-w-5xl mx-auto space-y-8 pb-20"
    >
      {/* SECTION HEADER */}
      <div className="flex items-end justify-between border-b-2 border-black pb-6">
        <div>
          <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">GLOBAL <span className="text-[#D32F2F]">Config</span></h3>
          <p className="text-[10px] font-black tracking-[0.2em] text-black/40 mt-2 uppercase">Ecosystem Core Version 2.0.4</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-black text-white font-black text-[10px] tracking-widest uppercase hover:bg-[#D32F2F] transition-colors shadow-[4px_4px_0px_0px_#FFD54F]">
          <Save size={14} /> Commit All Changes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: SYSTEM STATUS */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white border-2 border-black p-6 space-y-6">
            <h4 className="text-xs font-[1000] tracking-widest uppercase border-l-4 border-[#FFD54F] pl-3">Infrastructure</h4>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-black/40 uppercase">Server Region</span>
                <span className="text-[10px] font-black uppercase">PH-East-01</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-black/40 uppercase">Database Sync</span>
                <span className="text-[10px] font-black uppercase text-green-600">Active</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 overflow-hidden">
                 <motion.div 
                   animate={{ x: [-100, 200] }} 
                   transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                   className="w-1/2 h-full bg-[#D32F2F]" 
                 />
              </div>
            </div>

            <button className="w-full py-3 border-2 border-black font-black text-[9px] tracking-widest uppercase hover:bg-black hover:text-white transition-all flex items-center justify-center gap-2">
              <RefreshCw size={12} /> Force Global Refresh
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: TOGGLES & SETTINGS */}
        <div className="md:col-span-2 space-y-6">
          
          {/* AI INTEGRATION CARD */}
          <div className="bg-white border-2 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.02)] transition-all">
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#FFD54F] border-2 border-black rotate-3">
                  <Cpu size={24} strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="font-[1000] text-lg tracking-tighter uppercase italic">Barkada AI Core</h4>
                  <p className="text-[10px] font-bold text-black/40 uppercase">Automated Order Routing & Predictions</p>
                </div>
              </div>
              
              {/* CUSTOM BRUTALIST TOGGLE */}
              <button 
                onClick={() => setAiEnabled(!aiEnabled)}
                className={`w-14 h-8 border-2 border-black p-1 transition-colors ${aiEnabled ? 'bg-green-500' : 'bg-slate-200'}`}
              >
                <motion.div 
                  animate={{ x: aiEnabled ? 24 : 0 }}
                  className="w-6 h-full bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 border-2 border-dashed border-black/10">
                <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Confidence Threshold</span>
                <span className="text-xl font-[1000]">85%</span>
              </div>
              <div className="p-4 bg-slate-50 border-2 border-dashed border-black/10">
                <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Processing Mode</span>
                <span className="text-xl font-[1000]">ULTRA</span>
              </div>
            </div>
          </div>

          {/* NOTIFICATION OVERRIDE */}
          <div className="bg-white border-2 border-black p-8">
            <div className="flex items-center gap-4 mb-6">
               <BellRing size={20} className="text-[#D32F2F]" />
               <h4 className="font-[1000] text-lg tracking-tighter uppercase italic">Broadcasting</h4>
            </div>
            
            <div className="space-y-4">
              {[
                { label: 'Branch Critical Alerts', desc: 'Notify Global Admins on system failure' },
                { label: 'Franchise App Webhooks', desc: 'Real-time pings for new applications' },
                { label: 'Maintenance Mode', desc: 'Suspend branch operations for upgrades' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b-2 border-black/5 last:border-0">
                  <div>
                    <p className="text-[10px] font-[1000] uppercase tracking-tight">{item.label}</p>
                    <p className="text-[9px] font-bold text-black/30 uppercase">{item.desc}</p>
                  </div>
                  <input type="checkbox" className="w-4 h-4 accent-[#D32F2F] cursor-pointer" defaultChecked={i < 2} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  )
}
