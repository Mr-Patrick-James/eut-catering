"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ShieldCheck, AlertTriangle, Check, Search, Filter, 
  ChevronRight, Calendar, ExternalLink, Activity, Info,
  X, Clock, ClipboardCheck, FileText, ChevronDown
} from 'lucide-react'

const audits = [
  { 
    id: 'AUD-2024-001', 
    unit: 'QC CENTRAL', 
    operator: 'CARLOS RODRIGUEZ', 
    date: 'MAR 15, 2024', 
    score: '98/100', 
    status: 'Passed',
    sections: [
      { name: 'Kitchen Ops', score: '25/25', items: ['Temp Control: PASS', 'Cross-Contam: PASS'] },
      { name: 'Hygiene', score: '25/25', items: ['Handwashing: PASS', 'PPE Usage: PASS'] },
      { name: 'Inventory', score: '24/25', items: ['Stock Rotation: PASS', 'Waste Logs: MINOR'] },
      { name: 'Service', score: '24/25', items: ['Order Accuracy: PASS', 'Wait Time: PASS'] },
    ]
  },
  { 
    id: 'AUD-2024-002', 
    unit: 'CEBU IT PARK', 
    operator: 'ELENA VILLA', 
    date: 'MAR 12, 2024', 
    score: '92/100', 
    status: 'Passed',
    sections: [
      { name: 'Kitchen Ops', score: '22/25', items: ['Temp Control: PASS', 'Cleanliness: PASS'] },
      { name: 'Hygiene', score: '25/25', items: ['Handwashing: PASS', 'PPE Usage: PASS'] },
      { name: 'Inventory', score: '22/25', items: ['Stock Rotation: PASS', 'Waste Logs: PASS'] },
      { name: 'Service', score: '23/25', items: ['Order Accuracy: PASS', 'Wait Time: PASS'] },
    ]
  },
  { 
    id: 'AUD-2024-003', 
    unit: 'SM MOA', 
    operator: 'HENRY SY JR.', 
    date: 'MAR 10, 2024', 
    score: '78/100', 
    status: 'Warning',
    sections: [
      { name: 'Kitchen Ops', score: '15/25', items: ['Temp Control: FAIL', 'Oil Quality: WARN'] },
      { name: 'Hygiene', score: '20/25', items: ['Handwashing: PASS', 'General Surface: WARN'] },
      { name: 'Inventory', score: '20/25', items: ['Stock Rotation: PASS', 'Exp. Check: FAIL'] },
      { name: 'Service', score: '23/25', items: ['Order Accuracy: PASS', 'Wait Time: PASS'] },
    ]
  },
  { 
    id: 'AUD-2024-004', 
    unit: 'DAVAO ABREEZA', 
    operator: 'SARAH CONNOR', 
    date: 'MAR 08, 2024', 
    score: '95/100', 
    status: 'Passed',
    sections: [
      { name: 'Kitchen Ops', score: '24/25', items: ['Temp Control: PASS'] },
      { name: 'Hygiene', score: '24/25', items: ['Handwashing: PASS'] },
      { name: 'Inventory', score: '23/25', items: ['Stock Rotation: PASS'] },
      { name: 'Service', score: '24/25', items: ['Order Accuracy: PASS'] },
    ]
  },
  { 
    id: 'AUD-2024-005', 
    unit: 'KATIPUNAN EXPRESS', 
    operator: 'CARLOS RODRIGUEZ', 
    date: 'MAR 05, 2024', 
    score: '--/--', 
    status: 'Pending',
    sections: []
  },
]

export default function AuditHubView() {
  const [selectedAudit, setSelectedAudit] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="space-y-8 pb-20 relative">
      {/* 1. COMPLIANCE METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-black text-white p-8 border-2 border-black shadow-[8px_8px_0px_0px_#D32F2F] group relative overflow-hidden">
           <div className="relative z-10">
              <span className="text-[10px] font-black uppercase text-[#D32F2F] tracking-widest">Global Compliance</span>
              <p className="text-5xl font-[1000] italic leading-none mt-2">98.4%</p>
              <p className="text-[9px] font-bold text-white/40 mt-2 uppercase tracking-widest">Network standard: Superior</p>
           </div>
           <ShieldCheck size={80} className="absolute -bottom-4 -right-4 text-white/5 group-hover:text-white/10 transition-colors" />
        </div>
        
        <div className="bg-white p-8 border-2 border-black shadow-[8px_8px_0px_0px_#000] group relative overflow-hidden">
           <div className="relative z-10">
              <span className="text-[10px] font-black uppercase text-black/40 tracking-widest">Active Review</span>
              <p className="text-5xl font-[1000] italic leading-none mt-2">12 <span className="text-black/20 text-2xl font-black">UNITS</span></p>
              <p className="text-[9px] font-bold text-black/40 mt-2 uppercase tracking-widest">Pending operator response</p>
           </div>
           <Activity size={80} className="absolute -bottom-4 -right-4 text-black/5 group-hover:text-black/10 transition-colors" />
        </div>

        <div className="bg-[#FFD54F] p-8 border-2 border-black shadow-[8px_8px_0px_0px_#000] group relative overflow-hidden">
           <div className="relative z-10 text-black">
              <span className="text-[10px] font-black uppercase text-black/40 tracking-widest">Critical Alerts</span>
              <p className="text-5xl font-[1000] italic leading-none mt-2 text-[#D32F2F]">02</p>
              <p className="text-[9px] font-black text-black/60 mt-2 uppercase tracking-widest flex items-center gap-1">
                 <AlertTriangle size={10} /> Immediate Action Req.
              </p>
           </div>
           <AlertTriangle size={80} className="absolute -bottom-4 -right-4 text-black/5 group-hover:text-[#D32F2F]/10 transition-colors" />
        </div>
      </div>

      {/* 2. AUDIT REGISTRY */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-4 border-black shadow-[20px_20px_0px_0px_#000]"
      >
        <div className="p-8 border-b-4 border-black flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#F9F9F9]">
          <div>
            <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Vault: COMPLIANCE_RECORDS</span>
            <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">Audit <span className="text-black/40">Repository</span></h3>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/20" size={14} />
                <input 
                  type="text" 
                  placeholder="FILTER BY UNIT..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-white border-2 border-black p-3 pl-10 text-[10px] font-black tracking-widest focus:bg-[#FFD54F]/10 focus:outline-none w-64 transition-all"
                />
             </div>
             <button className="px-6 py-3 bg-black text-white font-[1000] text-[10px] uppercase tracking-widest hover:bg-[#D32F2F] transition-all shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none active:translate-x-1 active:translate-y-1">
                Schedule Audit
             </button>
          </div>
        </div>

        <div className="overflow-x-auto">
           <table className="w-full text-left border-collapse">
              <thead>
                 <tr className="bg-black text-white uppercase text-[10px] font-black tracking-widest">
                    <th className="p-6">Store Unit</th>
                    <th className="p-6">Operator Asset</th>
                    <th className="p-6">Assessment Date</th>
                    <th className="p-6">System Score</th>
                    <th className="p-6">Verdict</th>
                    <th className="p-6 text-right">Dossier</th>
                 </tr>
              </thead>
              <tbody>
                 {audits.filter(a => a.unit.toLowerCase().includes(searchTerm.toLowerCase())).map((audit) => (
                   <tr key={audit.id} className="border-b-2 border-black hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => setSelectedAudit(audit)}>
                      <td className="p-6">
                         <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#F9F9F9] border-2 border-black flex items-center justify-center font-black italic text-[10px] group-hover:bg-[#FFD54F]">
                               {audit.unit.charAt(0)}
                            </div>
                            <span className="font-[1000] text-xs tracking-tight uppercase">{audit.unit}</span>
                         </div>
                      </td>
                      <td className="p-6">
                         <span className="text-[10px] font-black text-black/40 uppercase tracking-widest">{audit.operator}</span>
                      </td>
                      <td className="p-6">
                         <div className="flex items-center gap-2 text-[10px] font-black uppercase">
                            <Calendar size={12} className="text-black/20" /> {audit.date}
                         </div>
                      </td>
                      <td className="p-6">
                         <span className={`text-xs font-[1000] italic ${audit.status === 'Warning' ? 'text-[#D32F2F]' : 'text-black'}`}>
                            {audit.score}
                         </span>
                      </td>
                      <td className="p-6">
                         <span className={`px-2 py-0.5 border-2 border-black text-[8px] font-black uppercase tracking-widest ${
                            audit.status === 'Passed' ? 'bg-green-100 text-green-700' : 
                            audit.status === 'Warning' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-black/40'
                         }`}>
                            {audit.status}
                         </span>
                      </td>
                      <td className="p-6 text-right">
                         <button className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] group-active:translate-y-1">
                            <ChevronRight size={14} />
                         </button>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>

        <div className="p-6 bg-slate-50 border-t-2 border-black flex justify-between items-center">
           <p className="text-[9px] font-black text-black/20 uppercase tracking-[0.3em]">Historical Analysis Complete • 08:30 GMT</p>
           <button className="text-[9px] font-black text-[#D32F2F] hover:underline uppercase tracking-widest flex items-center gap-2">
              <ExternalLink size={12} /> Download Compliance PDF
           </button>
        </div>
      </motion.div>

      {/* 3. AUDIT DOSSIER (Slide-out) */}
      <AnimatePresence>
        {selectedAudit && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedAudit(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] cursor-pointer"
            />
            <motion.div 
              initial={{ x: '100%' }} 
              animate={{ x: 0 }} 
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-xl bg-white border-l-4 border-black z-[110] shadow-[-20px_0px_50px_rgba(0,0,0,0.2)] flex flex-col" // Added flex flex-col
            >
              {/* --- SCROLLABLE CONTENT AREA --- */}
              <div className="flex-1 overflow-y-auto p-10 pb-12 custom-scrollbar">
                <button 
                  onClick={() => setSelectedAudit(null)} 
                  className="mb-12 p-3 border-2 border-black hover:bg-black hover:text-white transition-colors shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none"
                >
                  <X size={20} strokeWidth={3} />
                </button>

                <div className="space-y-10">
                  <header>
                    <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">
                      Audit Intelligence Dossier
                    </span>
                    <h4 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">
                      {selectedAudit.unit}
                    </h4>
                    <div className="flex gap-4 mt-3">
                      <p className="text-[9px] font-black text-black/30 uppercase flex items-center gap-2">
                        <Clock size={10} /> {selectedAudit.id}
                      </p>
                      <p className="text-[9px] font-black text-black/30 uppercase flex items-center gap-2">
                        <Calendar size={10} /> {selectedAudit.date}
                      </p>
                    </div>
                  </header>

                  {/* Score Grid */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-black text-white border-2 border-black shadow-[4px_4px_0px_0px_#D32F2F]">
                      <span className="text-[8px] font-black text-white/40 uppercase block mb-1">System Score</span>
                      <p className="text-3xl font-[1000] italic leading-none">{selectedAudit.score}</p>
                    </div>
                    <div className={`p-6 border-2 border-black shadow-[4px_4px_0px_0px_#000] ${
                      selectedAudit.status === 'Passed' ? 'bg-[#FFD54F]' : 'bg-red-500 text-white'
                    }`}>
                      <span className="text-[8px] font-black opacity-40 uppercase block mb-1">Compliance Verdict</span>
                      <p className="text-3xl font-[1000] italic leading-none">{selectedAudit.status}</p>
                    </div>
                  </div>

                  {/* Breakdown */}
                  <section className="space-y-6">
                    <h5 className="text-[10px] font-[1000] tracking-widest uppercase border-b-2 border-black pb-2 flex items-center gap-2">
                      <ClipboardCheck size={14} /> Score Breakdown
                    </h5>
                    <div className="space-y-4">
                      {selectedAudit.sections.map((section: any) => (
                        <div key={section.name} className="p-6 border-2 border-black bg-[#F9F9F9] group hover:bg-white transition-colors">
                          <div className="flex justify-between items-center mb-4">
                            <span className="text-[10px] font-black uppercase tracking-widest">{section.name}</span>
                            <span className="text-xs font-[1000] italic">{section.score}</span>
                          </div>
                          <div className="space-y-2">
                            {section.items.map((item: string) => (
                              <div key={item} className="flex items-center gap-2 text-[9px] font-black uppercase text-black/40 group-hover:text-black">
                                <div className="w-1.5 h-1.5 bg-black rotate-45" />
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Inspector Notes */}
                  <section className="p-8 border-4 border-black bg-[#FFD54F]/5 relative overflow-hidden">
                    <div className="relative z-10">
                      <h5 className="text-[10px] font-[1000] tracking-widest uppercase mb-4 flex items-center gap-2">
                        <FileText size={14} /> Inspector Notes
                      </h5>
                      <p className="text-[10px] font-bold italic leading-relaxed text-black/60">
                         "Unit demonstrating strong operational discipline. Minor wasting logging inconsistencies identified in inventory phase. Compliance protocols maintained to standard."
                      </p>
                      <p className="text-[8px] font-black mt-4 uppercase text-[#D32F2F]">Signed: Digital Auditor_v2.0</p>
                    </div>
                    <ShieldCheck size={100} className="absolute bottom-[-30px] right-[-30px] text-black/5" />
                  </section>

                  {/* Action Button */}
                  <div className="pt-6">
                    <button className="w-full py-4 border-2 border-black bg-white text-black font-black text-[10px] tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all shadow-[6px_6px_0px_0px_#000] active:shadow-none translate-x-0 active:translate-x-1 active:translate-y-1">
                      <ExternalLink size={14} /> Generate Full Audit Report
                    </button>
                  </div>
                </div>
              </div>

              {/* --- THE FIXED WARNING TAPE (Outside scroll area) --- */}
              <div className="shrink-0 w-full h-4 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#D32F2F_10px,#D32F2F_20px)] border-t-2 border-black" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
