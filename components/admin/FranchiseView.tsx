"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Check, X, MapPin, Briefcase, Calendar, 
  FileText, ChevronRight, Plus, 
  Save, UserPlus, ShieldCheck, Mail, Phone, 
  Search, Filter, ArrowRight, ClipboardList, Clock, User, Globe, Rocket
} from 'lucide-react'
import dynamic from 'next/dynamic'

const MapComponent = dynamic(() => import('./MapComponent'), { 
  ssr: false,
  loading: () => <div className="w-full h-full bg-slate-100 animate-pulse flex items-center justify-center font-black uppercase text-black/20">Initializing Map Signal...</div>
})

// Define the steps of the pipeline
const PIPELINE_STEPS = [
  { id: 'Pending', label: '1. APPLICATION', color: '#000' },
  { id: 'Vetting', label: '2. VETTING', color: '#FFD54F' },
  { id: 'Assessment', label: '3. SITE ASSESSMENT', color: '#D32F2F' },
  { id: 'Training', label: '4. TRAINING', color: '#000' }
]

export default function FranchiseView() {
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [selectedCoords, setSelectedCoords] = useState<[number, number]>([14.6760, 121.0437]);

  // Mock Data with varying status
  const apps = [
    { id: 1, name: 'JUAN DELA CRUZ', location: 'QUEZON CITY', date: 'MAR 20', status: 'Pending', email: 'juan@example.com', model: 'FULL STORE', experience: '10 years in retail management.' },
    { id: 2, name: 'MARIA SANTOS', location: 'CEBU CITY', date: 'MAR 18', status: 'Vetting', email: 'maria@example.com', model: 'IN-LINE', experience: 'Cafe owner.' },
    { id: 3, name: 'ROBERT LIM', location: 'DAVAO CITY', date: 'MAR 15', status: 'Assessment', email: 'robert@example.com', model: 'KIOSK', experience: 'Investor.' },
  ]

  // Logic to determine the next step in the pipeline
  const getNextStep = (currentStatus: string) => {
    const currentIndex = PIPELINE_STEPS.findIndex(s => s.id === currentStatus);
    return PIPELINE_STEPS[currentIndex + 1] || null;
  }

  // Handle advancing the pipeline (mock logic that just triggers the onboarding wizard when completed)
  const handleAdvance = () => {
     if (!getNextStep(selectedApp.status)) {
         setIsOnboardingOpen(true);
     } else {
         alert(`This would technically update the status to: ${getNextStep(selectedApp.status)?.id}`);
     }
  }

  return (
    <div className="space-y-6 relative">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <span className="text-[10px] font-black text-[#D32F2F] tracking-[0.3em] uppercase">Development Pipeline</span>
            <h3 className="font-[1000] text-4xl tracking-tighter uppercase italic leading-none mt-1">Partner <span className="text-[#D32F2F]">Onboarding</span></h3>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="px-6 py-3 bg-[#FFD54F] border-2 border-black text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            <Plus size={14} strokeWidth={3} className="inline mr-2" /> Register Walk-in
          </button>
        </div>

        <div className="space-y-3">
          {apps.map((app) => (
            <div 
              key={app.id} 
              onClick={() => setSelectedApp(app)}
              className="flex items-center justify-between p-5 border-2 border-black hover:bg-[#F9F9F9] transition-all cursor-pointer relative overflow-hidden group"
            >
              {/* Highlight bar for selected */}
              {selectedApp?.id === app.id && <div className="absolute left-0 top-0 h-full w-2 bg-[#D32F2F] z-10" />}

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black italic border-2 border-black group-hover:bg-[#FFD54F] group-hover:text-black transition-colors rotate-3 group-hover:rotate-0">
                  {app.name.charAt(0)}
                </div>
                <div>
                  <p className="font-[1000] text-sm uppercase tracking-tight">{app.name}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[9px] font-bold text-black/40 uppercase">{app.location}</span>
                    <span className={`text-[8px] font-black px-2 py-0.5 border border-black uppercase ${
                      app.status === 'Assessment' ? 'bg-[#D32F2F] text-white' : 
                      app.status === 'Vetting' ? 'bg-[#FFD54F]' : 'bg-white'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight size={18} className="text-black/20 group-hover:text-black group-hover:translate-x-1 transition-all" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* --- DOSSIER SLIDE-OUT WITH PIPELINE CONTROL --- */}
      <AnimatePresence>
        {selectedApp && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedApp(null)} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] cursor-pointer" />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-xl bg-white border-l-4 border-black z-[110] flex flex-col shadow-[-20px_0px_50px_rgba(0,0,0,0.1)] custom-scrollbar"
            >
              <div className="flex-1 overflow-y-auto p-10 pb-12">
                {/* Header Actions */}
                <div className="flex justify-between items-center mb-10">
                  <button onClick={() => setSelectedApp(null)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none"><X size={20} strokeWidth={3} /></button>
                  <span className="text-[10px] font-[1000] tracking-widest text-black/20 uppercase italic">File ID: BKD-AP-00{selectedApp.id}</span>
                </div>

                {/* --- THE PIPELINE TRACKER --- */}
                <div className="mb-12">
                  <div className="flex justify-between mb-4">
                    {PIPELINE_STEPS.map((step, idx) => {
                      const isCurrent = selectedApp.status === step.id;
                      const isPast = PIPELINE_STEPS.findIndex(s => s.id === selectedApp.status) > idx;
                      return (
                        <div key={step.id} className="flex flex-col items-center gap-2 flex-1">
                          <div className={`h-2 w-full border border-black ${isCurrent || isPast ? 'bg-[#D32F2F]' : 'bg-slate-100'}`} />
                          <span className={`text-[7px] font-black tracking-tighter text-center max-w-[80px] leading-tight ${isCurrent ? 'text-black' : 'text-black/20'}`}>{step.label}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="p-4 bg-slate-50 border-2 border-black border-dashed flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase">Current Phase: <span className="text-[#D32F2F] italic">{selectedApp.status}</span></span>
                    <Clock size={14} className="text-black/20 animate-pulse" />
                  </div>
                </div>

                <div className="space-y-10">
                  <header>
                    <h4 className="text-5xl font-[1000] tracking-tighter uppercase italic leading-none">{selectedApp.name}</h4>
                    <p className="text-sm font-bold text-[#D32F2F] mt-2 underline">{selectedApp.email}</p>
                  </header>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 border-2 border-black bg-[#F9F9F9] relative group">
                      <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Target Area</span>
                      <span className="text-sm font-black uppercase italic">{selectedApp.location}</span>
                      <MapPin className="absolute top-4 right-4 text-black/5" size={24} />
                    </div>
                    <div className="p-6 border-2 border-black bg-[#FFD54F]/10 relative group">
                      <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Store Format</span>
                      <span className="text-sm font-black uppercase italic">{selectedApp.model}</span>
                      <Briefcase className="absolute top-4 right-4 text-black/5" size={24} />
                    </div>
                  </div>

                  <section className="p-8 border-4 border-black bg-slate-50 relative">
                    <FileText className="absolute top-4 right-4 text-black/5" size={40} />
                    <h5 className="text-[10px] font-black tracking-widest uppercase mb-4 text-black/40">Statement of Intent</h5>
                    <p className="font-bold text-lg text-black leading-relaxed italic">"{selectedApp.experience}"</p>
                  </section>
                </div>
              </div>

              {/* --- STICKY FOOTER ACTION PANEL --- */}
              <div className="p-8 border-t-4 border-black bg-[#F9F9F9]">
                {getNextStep(selectedApp.status) ? (
                  <button onClick={handleAdvance} className="w-full py-5 bg-black text-white font-[1000] text-xs tracking-widest uppercase flex items-center justify-center gap-3 group shadow-[10px_10px_0px_0px_#FFD54F] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
                    Move to {getNextStep(selectedApp.status)?.label.split('. ')[1]} 
                    <ArrowRight size={18} strokeWidth={3} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                ) : (
                  <button onClick={handleAdvance} className="w-full py-5 bg-green-600 text-white font-[1000] text-xs tracking-widest uppercase flex items-center justify-center gap-3 shadow-[10px_10px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
                    <ShieldCheck size={20} strokeWidth={3} /> Application Completed
                  </button>
                )}
                
                <div className="flex gap-4 mt-6">
                  <button className="flex-1 py-3 border-2 border-black bg-white text-[9px] font-black uppercase hover:bg-slate-50 transition-all font-[1000]">Download Dossier</button>
                  <button className="flex-1 py-3 border-2 border-black bg-white text-[#D32F2F] text-[9px] font-black uppercase hover:bg-[#D32F2F] hover:text-white transition-all font-[1000]">Reject App</button>
                </div>
              </div>
              <div className="shrink-0 w-full h-4 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#FFD54F_10px,#FFD54F_20px)] border-t-2 border-black" />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- WALK-IN REGISTRY MODAL (with Interactive Map) --- */}
      <AnimatePresence>
        {isAddModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[200] cursor-pointer"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30, rotate: 2 }}
              transition={{ type: "spring", damping: 18, stiffness: 180 }}
              className="fixed inset-0 m-auto w-full max-w-4xl h-fit max-h-[95vh] overflow-y-auto bg-white border-4 border-black z-[210] shadow-[30px_30px_0px_0px_#000] p-10 custom-scrollbar"
            >
               <div className="flex justify-between items-center mb-8 pb-4 border-b-4 border-black">
                  <div>
                    <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase block mb-1">Internal Pipeline</span>
                    <h4 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Register <span className="text-black/40">Walk-in</span></h4>
                  </div>
                  <button onClick={() => setIsAddModalOpen(false)} className="p-3 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none">
                    <X size={18} strokeWidth={3} />
                  </button>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                 {/* --- LEFT: CORE DETAILS --- */}
                 <div className="space-y-6">
                   <div>
                      <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Applicant Full Name</label>
                      <div className="relative">
                         <User className="absolute left-4 top-1/2 -translate-y-1/2 text-black/20" size={16} />
                         <input 
                           type="text" 
                           placeholder="ENTER FULL NAME..."
                           className="w-full bg-[#F9F9F9] border-2 border-black p-4 pl-12 text-xs font-black uppercase focus:bg-white outline-none shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)]"
                         />
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <div>
                          <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Contact Email</label>
                          <input type="email" placeholder="EMAIL@DOMAIN.COM" className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-bold uppercase outline-none" />
                      </div>
                      <div>
                          <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Phone Number</label>
                          <input type="text" placeholder="+63 XXX XXX XXXX" className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-bold uppercase outline-none" />
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <div>
                          <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Store Model</label>
                          <select className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-black uppercase outline-none appearance-none">
                             <option>Full Store</option>
                             <option>In-line</option>
                             <option>Kiosk</option>
                          </select>
                      </div>
                      <div>
                          <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Target City</label>
                          <input type="text" placeholder="E.G. MANILA" className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-bold uppercase outline-none" />
                      </div>
                   </div>
                 </div>

                 {/* --- RIGHT: MAP PICKER --- */}
                 <div className="space-y-4 h-full flex flex-col">
                   <label className="text-[10px] font-black tracking-widest uppercase block flex justify-between items-center">
                     Proposed Location
                     <span className="text-[#D32F2F] text-[8px] font-[1000] bg-[#D32F2F]/10 px-2 py-0.5 rounded italic animate-pulse">
                       Satellite Linked
                     </span>
                   </label>
                   
                   <div className="relative flex-1 min-h-[250px] lg:min-h-0 border-4 border-black bg-slate-200 overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,0.05)] group">
                     {/* Map Integration */}
                     <div className="absolute inset-0">
                       <MapComponent position={selectedCoords} setPosition={setSelectedCoords} />
                     </div>

                     {/* Coordinate Badge Overlay (Pinned to small map) */}
                     <div className="absolute top-4 left-4 bg-black text-white p-3 border-2 border-white/20 shadow-xl z-[10] pointer-events-none group-hover:opacity-0 transition-opacity">
                        <p className="text-[8px] font-black tracking-widest uppercase opacity-40 mb-1 leading-none">GPS LOCK</p>
                        <p className="text-[10px] font-mono font-bold leading-none text-white">
                          {selectedCoords[0].toFixed(4)}, {selectedCoords[1].toFixed(4)}
                        </p>
                     </div>
                   </div>
                   
                   <div className="p-4 bg-slate-50 border-2 border-black border-dashed flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-[#FFD54F]">
                       <Globe size={14} className="animate-[spin_10s_linear_infinite]" />
                     </div>
                     <p className="text-[8px] font-bold text-black/60 uppercase leading-tight italic">
                       Record potential site coordinates for viability assessment mapping.
                     </p>
                   </div>
                 </div>
               </div>

               {/* FOOTER ACTIONS */}
               <div className="mt-12 pt-8 border-t-4 border-black flex flex-col sm:flex-row gap-6">
                 <button className="flex-1 py-5 bg-black text-white font-[1000] text-sm tracking-[0.2em] uppercase flex items-center justify-center gap-4 hover:bg-[#D32F2F] transition-all shadow-[10px_10px_0px_0px_#FFD54F] active:translate-x-1 active:translate-y-1 active:shadow-none">
                    <Save size={18} strokeWidth={3} /> Submit to Pipeline
                 </button>
                 <button 
                   onClick={() => setIsAddModalOpen(false)}
                   className="px-10 py-5 bg-white border-2 border-black text-black font-black text-xs tracking-widest uppercase hover:bg-slate-50 transition-all"
                 >
                   Cancel
                 </button>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- PROMOTION WIZARD (Approved -> Partner) --- */}
      <AnimatePresence>
        {isOnboardingOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsOnboardingOpen(false)}
              className="fixed inset-0 bg-[#D32F2F]/90 backdrop-blur-md z-[220] cursor-pointer"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30, rotate: 2 }}
              transition={{ type: "spring", damping: 18, stiffness: 180 }}
              className="fixed inset-0 m-auto w-full max-w-2xl h-fit max-h-[90vh] overflow-y-auto bg-white border-8 border-black z-[230] shadow-[40px_40px_0px_0px_rgba(0,0,0,1)] p-12"
            >
               {/* Decorative background icon */}
               <UserPlus className="absolute -bottom-10 -right-10 text-black/5 size-64 rotate-12" />

               <div className="relative z-10 text-center">
                  <div className="w-24 h-24 bg-[#FFD54F] border-4 border-black rounded-full flex items-center justify-center mx-auto mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] animate-bounce">
                     <ShieldCheck size={48} strokeWidth={2.5} />
                  </div>
                  
                  <span className="text-[12px] font-black tracking-[0.6em] text-[#D32F2F] uppercase block mb-2">Operational Promotion</span>
                  <h2 className="text-5xl font-[1000] tracking-tighter uppercase italic leading-none mb-6">
                     Mint New <span className="text-[#D32F2F]">Partner</span>?
                  </h2>
                  
                  <p className="text-lg font-bold text-black/60 max-w-md mx-auto mb-10 leading-relaxed uppercase">
                     You are about to promote <span className="text-black font-[1000] underline decoration-4 underline-offset-8 decoration-[#FFD54F] italic">{selectedApp?.name}</span> to the official **Partner Registry**.
                  </p>

                  <div className="space-y-4 max-w-sm mx-auto">
                     <button 
                        onClick={() => {
                           setIsOnboardingOpen(false);
                           setSelectedApp(null);
                        }}
                        className="w-full py-5 bg-black text-white font-black text-xs tracking-widest uppercase hover:bg-green-600 transition-all flex items-center justify-center gap-3 group shadow-[10px_10px_0px_0px_#FFD54F] active:translate-x-1 active:translate-y-1 active:shadow-none"
                     >
                        <Check size={20} strokeWidth={3} className="group-hover:rotate-12 transition-transform" /> Confirm & Provision Registry
                     </button>
                     <button 
                        onClick={() => setIsOnboardingOpen(false)}
                        className="w-full py-5 bg-white border-4 border-black text-black font-black text-xs tracking-widest uppercase hover:bg-slate-50 transition-all"
                     >
                        Hold Request
                     </button>
                  </div>

                  <div className="mt-12 flex items-center justify-center gap-8 text-[10px] font-black text-black/20 uppercase tracking-widest">
                     <span className="flex items-center gap-2"><Mail size={12} /> Email Auto-sent</span>
                     <span className="flex items-center gap-2"><Briefcase size={12} /> Contract Ready</span>
                  </div>
               </div>

               {/* Caution tape at bottom */}
               <div className="absolute bottom-0 left-0 w-full h-4 bg-[repeating-linear-gradient(-45deg,#000,#000_10px,#FFD54F_10px,#FFD54F_20px)]" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
