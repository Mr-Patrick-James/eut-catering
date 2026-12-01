"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MapPin, Store, Users, AlertTriangle, 
  Search, Filter, ArrowUpDown, ChevronRight,
  Settings, Building2, Activity, ShieldCheck,
  X, Check, Save, Trash2, Clock, Globe, Briefcase, Plus, Rocket
} from 'lucide-react'
import dynamic from 'next/dynamic'

const MapComponent = dynamic(() => import('./MapComponent'), { 
  ssr: false,
  loading: () => <div className="w-full h-full bg-slate-100 animate-pulse flex items-center justify-center font-black uppercase text-black/20">Initializing Map Signal...</div>
})

const branches = [
  { 
    id: 1, 
    name: 'QC CENTRAL', 
    partner: 'CARLOS RODRIGUEZ', 
    type: 'FULL STORE', 
    location: 'Quezon City', 
    status: 'Operational',
    staff: 12,
    revenue: '₱124,000',
    orders: 86
  },
  { 
    id: 2, 
    name: 'KATIPUNAN EXPRESS', 
    partner: 'CARLOS RODRIGUEZ', 
    type: 'IN-LINE', 
    location: 'Quezon City', 
    status: 'Maintenance',
    staff: 6,
    revenue: '₱42,000',
    orders: 24
  },
  { 
    id: 3, 
    name: 'CEBU IT PARK', 
    partner: 'ELENA VILLA', 
    type: 'FULL STORE', 
    location: 'Cebu City', 
    status: 'Operational',
    staff: 15,
    revenue: '₱189,000',
    orders: 112
  },
  { 
    id: 4, 
    name: 'SM MOA', 
    partner: 'HENRY SY JR.', 
    type: 'KIOSK', 
    location: 'Pasay City', 
    status: 'Operational',
    staff: 4,
    revenue: '₱68,000',
    orders: 94
  },
  { 
    id: 5, 
    name: 'DAVAO ABREEZA', 
    partner: 'SARAH CONNOR', 
    type: 'IN-LINE', 
    location: 'Davao City', 
    status: 'Operational',
    staff: 8,
    revenue: '₱94,000',
    orders: 58
  },
]

export default function BranchRegistryView() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeBranch, setActiveBranch] = useState<any>(null)
  const [settingsBranch, setSettingsBranch] = useState<any>(null)
  const [isInitializeModalOpen, setIsInitializeModalOpen] = useState(false)
  const [selectedCoords, setSelectedCoords] = useState<[number, number]>([14.6760, 121.0437])

  return (
    <div className="space-y-8 pb-20 relative">
      {/* 1. OPERATIONAL MONITOR */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white border-2 border-black p-6 shadow-[8px_8px_0px_0px_#000] group relative overflow-hidden">
           <span className="text-[10px] font-black tracking-widest text-black/40 uppercase">Total Access Points</span>
           <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">42</p>
           <Building2 size={60} className="absolute -bottom-4 -right-4 text-black/5 group-hover:text-black/10 transition-colors" />
        </div>
        <div className="bg-white border-2 border-black p-6 shadow-[8px_8px_0px_0px_#000] group relative overflow-hidden">
           <span className="text-[10px] font-black tracking-widest text-green-600 uppercase">Live Operations</span>
           <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">38</p>
           <Activity size={60} className="absolute -bottom-4 -right-4 text-green-600/5 group-hover:text-green-600/10 transition-colors" />
        </div>
        <div className="bg-white border-2 border-black p-6 shadow-[8px_8px_0px_0px_#000] group relative overflow-hidden text-[#D32F2F]">
           <span className="text-[10px] font-black tracking-widest uppercase">Under Review</span>
           <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">4</p>
           <AlertTriangle size={60} className="absolute -bottom-4 -right-4 text-[#D32F2F]/5 group-hover:text-[#D32F2F]/10 transition-colors" />
        </div>
        <div className="bg-black text-white border-2 border-black p-6 shadow-[8px_8px_0px_0px_#D32F2F] group relative overflow-hidden">
           <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase">System Integrity</span>
           <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">99.2%</p>
           <ShieldCheck size={60} className="absolute -bottom-4 -right-4 text-white/5 group-hover:text-white/10 transition-colors" />
        </div>
      </div>

      {/* 2. REGISTRY TABLE */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-4 border-black shadow-[20px_20px_0px_0px_#000]"
      >
        <div className="p-8 border-b-4 border-black flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-[#F9F9F9]">
          <div>
            <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Database: GLOBAL_STORE_REGISTRY</span>
            <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">Central <span className="text-black/40">Repository</span></h3>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/20" size={14} />
              <input 
                type="text" 
                placeholder="LOOKUP STORE_ID..." 
                className="bg-white border-2 border-black p-3 pl-10 text-[10px] font-black tracking-widest focus:bg-[#FFD54F]/10 focus:outline-none w-64 transition-all"
              />
            </div>
            <button className="p-3 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:shadow-none">
              <Filter size={18} />
            </button>
            <button 
              onClick={() => setIsInitializeModalOpen(true)}
              className="px-6 py-3 bg-[#FFD54F] border-2 border-black text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all flex items-center gap-2 shadow-[6px_6px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none group"
            >
               <Rocket size={14} strokeWidth={3} className="group-hover:animate-bounce" /> Initialize New Unit
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-black text-white uppercase text-[10px] font-black tracking-widest">
                <th className="p-6">Branch / Store Unit</th>
                <th className="p-6 hidden md:table-cell">Partner Asset</th>
                <th className="p-6 hidden sm:table-cell">Format</th>
                <th className="p-6">Territory</th>
                <th className="p-6">Status</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((branch) => (
                <tr key={branch.id} className="border-b-2 border-black hover:bg-slate-50 transition-colors">
                  <td className="p-6 cursor-pointer" onClick={() => setActiveBranch(branch)}>
                    <div className="flex items-center gap-4">
                       <div className={`w-10 h-10 border-2 border-black rotate-2 flex items-center justify-center font-black italic text-xs ${branch.status === 'Operational' ? 'bg-[#FFD54F]' : 'bg-slate-200'}`}>
                          {branch.name.charAt(0)}
                       </div>
                       <div>
                          <p className="font-[1000] text-sm tracking-tight uppercase">{branch.name}</p>
                          <p className="text-[9px] font-black text-black/30 uppercase">ID_{branch.id}0029</p>
                       </div>
                    </div>
                  </td>
                  <td className="p-6 hidden md:table-cell">
                    <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase">{branch.partner}</span>
                  </td>
                  <td className="p-6 hidden sm:table-cell">
                    <span className="px-2 py-1 border border-black text-[8px] font-black uppercase bg-slate-100">
                       {branch.type}
                    </span>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center gap-1">
                      <MapPin size={10} className="text-black/20" />
                      <span className="text-[10px] font-black uppercase">{branch.location}</span>
                    </div>
                  </td>
                  <td className="p-6">
                     <span className={`px-3 py-1 text-[8px] font-black tracking-widest uppercase border-2 border-black ${branch.status === 'Operational' ? 'bg-green-100 text-green-700' : 'bg-[#FFD54F] text-black'}`}>
                        {branch.status}
                     </span>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setActiveBranch(branch)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
                        <Activity size={14} />
                      </button>
                      <button onClick={() => setSettingsBranch(branch)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
                         <Settings size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Branding Footer */}
        <div className="p-6 bg-black text-white flex justify-between items-center overflow-hidden relative">
           <p className="text-[9px] font-black tracking-[0.5em] uppercase opacity-40">CoreLux Infrastructure v1.2.0 • Data Sync 100%</p>
           <div className="flex items-center gap-6">
              <span className="text-[9px] font-black italic opacity-60">BARKADA_SLICE_CORP</span>
              <div className="w-12 h-12 bg-[#D32F2F] flex items-center justify-center rotate-12 scale-150 transform translate-y-4">
                 <Building2 size={24} />
              </div>
           </div>
        </div>
      </motion.div>

      {/* 3. BRANCH INTELLIGENCE (Slide-out) */}
      <AnimatePresence>
        {activeBranch && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setActiveBranch(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] cursor-pointer"
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-xl bg-white border-l-4 border-black z-[110] shadow-[-20px_0px_50px_rgba(0,0,0,0.2)] overflow-y-auto"
            >
              <div className="p-10 pb-24">
                <button onClick={() => setActiveBranch(null)} className="mb-12 p-3 border-2 border-black hover:bg-black hover:text-white transition-colors shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1">
                  <X size={20} strokeWidth={3} />
                </button>

                <div className="space-y-10">
                   <header>
                      <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Live Intelligence Feed</span>
                      <h4 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">{activeBranch.name}</h4>
                      <p className="text-[9px] font-black text-black/30 mt-2 uppercase flex items-center gap-2">
                        <MapPin size={10} /> {activeBranch.location} • {activeBranch.type}
                      </p>
                   </header>

                   <div className="grid grid-cols-2 gap-6">
                      <div className="p-6 bg-black text-white border-2 border-black shadow-[4px_4px_0px_0px_#D32F2F]">
                         <span className="text-[8px] font-black text-white/40 uppercase block mb-1">Live Revenue</span>
                         <p className="text-2xl font-[1000] italic leading-none">{activeBranch.revenue}</p>
                      </div>
                      <div className="p-6 bg-[#FFD54F] text-black border-2 border-black shadow-[4px_4px_0px_0px_#000]">
                         <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Active Orders</span>
                         <p className="text-2xl font-[1000] italic leading-none">{activeBranch.orders}</p>
                      </div>
                   </div>

                   <section>
                      <h5 className="text-[10px] font-[1000] tracking-widest uppercase border-b-2 border-black pb-2 mb-4">System Alerts & Logs</h5>
                      <div className="space-y-3">
                         <div className="p-4 border-2 border-black bg-green-50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                               <Check className="text-green-600" size={14} />
                               <span className="text-[10px] font-black uppercase">Morning Stock Sync Successful</span>
                            </div>
                            <span className="text-[8px] font-bold text-black/20 uppercase italic">08:30 AM</span>
                         </div>
                         <div className="p-4 border-2 border-black bg-[#FFD54F]/10 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                               <Clock className="text-[#D32F2F]" size={14} />
                               <span className="text-[10px] font-black uppercase">Dough Supply Low [Threshold: 15.0kg]</span>
                            </div>
                            <span className="text-[8px] font-bold text-black/20 uppercase italic">10:45 AM</span>
                         </div>
                         <div className="p-4 border-2 border-black bg-white flex items-center justify-between opacity-50">
                            <div className="flex items-center gap-3">
                               <Users size={14} className="text-black/40" />
                               <span className="text-[10px] font-black uppercase">Staff Shift Rotation: 12 Members Online</span>
                            </div>
                            <span className="text-[8px] font-bold text-black/20 uppercase italic">06:00 AM</span>
                         </div>
                      </div>
                   </section>

                   <div className="p-8 border-4 border-black bg-[#F9F9F9] relative overflow-hidden">
                      <h5 className="text-[10px] font-[1000] tracking-widest uppercase mb-4">Operational Health</h5>
                      <div className="h-2 bg-black/10 rounded-full overflow-hidden mb-2">
                        <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} className="h-full bg-green-500" />
                      </div>
                      <p className="text-[8px] font-black uppercase text-black/40">Reliability Score: <span className="text-black">92% Superior</span></p>
                      <Activity size={100} className="absolute bottom-[-30px] right-[-30px] text-black/5" />
                   </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-3 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#D32F2F_10px,#D32F2F_20px)]" />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 4. STORE CONFIGURATION (Modal) */}
      <AnimatePresence>
        {settingsBranch && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSettingsBranch(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[120] cursor-pointer"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30, rotate: 2 }}
              transition={{ type: "spring", damping: 18, stiffness: 180 }}
              className="fixed inset-0 m-auto w-full max-w-4xl h-fit max-h-[95vh] overflow-y-auto bg-white border-4 border-black z-[130] shadow-[30px_30px_0px_0px_#000] p-10 custom-scrollbar"
            >
              <div className="flex justify-between items-center mb-8 pb-4 border-b-4 border-black">
                 <div>
                    <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase block mb-1">Configuration Engine</span>
                    <h4 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Branch <span className="text-black/40">Settings</span></h4>
                 </div>
                 <button onClick={() => setSettingsBranch(null)} className="p-3 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none">
                    <X size={18} strokeWidth={3} />
                 </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* --- LEFT: CORE DETAILS --- */}
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Store Identity</label>
                    <input 
                      type="text" 
                      defaultValue={settingsBranch.name}
                      className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-black uppercase focus:bg-white outline-none shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Partner Allocation</label>
                    <select 
                      defaultValue={settingsBranch.partner}
                      className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-black uppercase outline-none appearance-none cursor-pointer text-left"
                    >
                      <option value="CARLOS RODRIGUEZ">CARLOS RODRIGUEZ (Elite)</option>
                      <option value="ELENA VILLA">ELENA VILLA (Active)</option>
                      <option value="HENRY SY JR.">HENRY SY JR. (Elite)</option>
                      <option value="SARAH CONNOR">SARAH CONNOR (Active)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Format</label>
                      <select 
                        defaultValue={settingsBranch.type}
                        className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-black uppercase outline-none text-left"
                      >
                        <option value="FULL STORE">Full Store</option>
                        <option value="IN-LINE">In-line</option>
                        <option value="KIOSK">Kiosk</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Target Area</label>
                      <input 
                        type="text" 
                        defaultValue={settingsBranch.location} 
                        className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-bold uppercase outline-none" 
                      />
                    </div>
                  </div>

                  <div className="p-6 bg-[#D32F2F]/5 border-2 border-dashed border-[#D32F2F]/30">
                    <span className="text-[9px] font-black text-[#D32F2F] tracking-widest uppercase block mb-3">Provisioning Protocols</span>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" defaultChecked className="w-4 h-4 accent-black border-2 border-black" />
                        <span className="text-[9px] font-black uppercase group-hover:text-black transition-colors text-black/60">Auto-Sync Inventory Engine</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" defaultChecked className="w-4 h-4 accent-black border-2 border-black" />
                        <span className="text-[9px] font-black uppercase group-hover:text-black transition-colors text-black/60">Establish Real-time POS Bridge</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* --- RIGHT: MAP PICKER (Refined) --- */}
                <div className="space-y-4 h-full flex flex-col">
                  <label className="text-[10px] font-black tracking-widest uppercase block flex justify-between items-center">
                    Geospatial Positioning
                    <span className="text-[#D32F2F] text-[8px] font-[1000] bg-[#D32F2F]/10 px-2 py-0.5 rounded italic animate-pulse">
                      Satellite Linked
                    </span>
                  </label>
                  
                  <div className="relative flex-1 min-h-[350px] lg:min-h-0 border-4 border-black bg-slate-200 overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,0.05)] group">
                    <div className="absolute inset-0">
                      <MapComponent position={selectedCoords} setPosition={setSelectedCoords} />
                    </div>

                    <div className="absolute top-4 left-4 bg-black text-white p-3 border-2 border-white/20 shadow-xl z-[10] pointer-events-none group-hover:opacity-0 transition-opacity">
                       <p className="text-[8px] font-black tracking-widest uppercase opacity-40 mb-1 leading-none">GPS LOCK</p>
                       <p className="text-[10px] font-mono font-bold leading-none">
                         {selectedCoords[0].toFixed(4)}, {selectedCoords[1].toFixed(4)}
                       </p>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-slate-50 border-2 border-black border-dashed flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-[#FFD54F]">
                      <Globe size={14} className="animate-[spin_10s_linear_infinite]" />
                    </div>
                    <p className="text-[8px] font-bold text-black/60 uppercase leading-tight italic">
                      Map data is used to calculate "Barkada Delivery Radius" and local territory tax compliance.
                    </p>
                  </div>
                </div>
              </div>

              {/* FOOTER ACTIONS */}
              <div className="mt-12 pt-8 border-t-4 border-black flex flex-col sm:flex-row gap-6">
                 <button className="flex-1 py-5 bg-[#FFD54F] border-2 border-black font-[1000] text-sm tracking-[0.2em] uppercase flex items-center justify-center gap-4 hover:bg-black hover:text-white transition-all shadow-[10px_10px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none">
                    <Save size={18} strokeWidth={3} /> Update Registry
                 </button>
                 <button 
                  onClick={() => setSettingsBranch(null)}
                  className="px-10 py-5 bg-white border-2 border-black text-[#D32F2F] font-black text-xs tracking-widest uppercase hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                 >
                    <Trash2 size={16} /> Retire Unit
                 </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 5. INITIALIZE NEW UNIT (Wizard Modal) */}
      <AnimatePresence>
        {isInitializeModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsInitializeModalOpen(false)}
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
                  <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase block mb-1">Asset Initialization</span>
                  <h4 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">New Store <span className="text-black/40">Deployment</span></h4>
                </div>
                <button onClick={() => setIsInitializeModalOpen(false)} className="p-3 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none">
                  <X size={18} strokeWidth={3} />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* --- LEFT: CORE DETAILS --- */}
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Store Identity</label>
                    <input 
                      type="text" 
                      placeholder="E.G. QC WEST AVENUE..."
                      className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-black uppercase focus:bg-white outline-none shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Partner Allocation</label>
                    <select className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-black uppercase outline-none appearance-none cursor-pointer text-left">
                      <option>CARLOS RODRIGUEZ (Elite)</option>
                      <option>ELENA VILLA (Active)</option>
                      <option>HENRY SY JR. (Elite)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Format</label>
                      <select className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-black uppercase outline-none text-left">
                        <option>Full Store</option>
                        <option>In-line</option>
                        <option>Kiosk</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black tracking-widest uppercase block mb-2">Target Area</label>
                      <input type="text" placeholder="CITY" className="w-full bg-[#F9F9F9] border-2 border-black p-4 text-xs font-bold uppercase outline-none" />
                    </div>
                  </div>

                  <div className="p-6 bg-[#D32F2F]/5 border-2 border-dashed border-[#D32F2F]/30">
                    <span className="text-[9px] font-black text-[#D32F2F] tracking-widest uppercase block mb-3">Provisioning Protocols</span>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" defaultChecked className="w-4 h-4 accent-black border-2 border-black" />
                        <span className="text-[9px] font-black uppercase group-hover:text-black transition-colors text-black/60">Auto-Sync Inventory Engine</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" defaultChecked className="w-4 h-4 accent-black border-2 border-black" />
                        <span className="text-[9px] font-black uppercase group-hover:text-black transition-colors text-black/60">Establish Real-time POS Bridge</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* --- RIGHT: MAP PICKER (Refined) --- */}
                <div className="space-y-4 h-full flex flex-col">
                  <label className="text-[10px] font-black tracking-widest uppercase block flex justify-between items-center">
                    Geospatial Positioning
                    <span className="text-[#D32F2F] text-[8px] font-[1000] bg-[#D32F2F]/10 px-2 py-0.5 rounded italic animate-pulse">
                      Satellite Linked
                    </span>
                  </label>
                  
                  <div className="relative flex-1 min-h-[350px] lg:min-h-0 border-4 border-black bg-slate-200 overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,0.05)] group">
                    {/* Map Integration */}
                    <div className="absolute inset-0">
                      <MapComponent position={selectedCoords} setPosition={setSelectedCoords} />
                    </div>

                    {/* Coordinate Badge Overlay (Pinned to small map) */}
                    <div className="absolute top-4 left-4 bg-black text-white p-3 border-2 border-white/20 shadow-xl z-[10] pointer-events-none group-hover:opacity-0 transition-opacity">
                       <p className="text-[8px] font-black tracking-widest uppercase opacity-40 mb-1 leading-none">GPS LOCK</p>
                       <p className="text-[10px] font-mono font-bold leading-none">
                         {selectedCoords[0].toFixed(4)}, {selectedCoords[1].toFixed(4)}
                       </p>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-slate-50 border-2 border-black border-dashed flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-[#FFD54F]">
                      <Globe size={14} className="animate-[spin_10s_linear_infinite]" />
                    </div>
                    <p className="text-[8px] font-bold text-black/60 uppercase leading-tight italic">
                      Map data is used to calculate "Barkada Delivery Radius" and local territory tax compliance.
                    </p>
                  </div>
                </div>
              </div>

              {/* FOOTER ACTIONS */}
              <div className="mt-12 pt-8 border-t-4 border-black flex flex-col sm:flex-row gap-6">
                <button className="flex-1 py-5 bg-black text-white font-[1000] text-sm tracking-[0.2em] uppercase flex items-center justify-center gap-4 hover:bg-[#D32F2F] transition-all shadow-[10px_10px_0px_0px_#FFD54F] active:translate-x-1 active:translate-y-1 active:shadow-none">
                   <Rocket size={18} strokeWidth={3} /> Launch Infrastructure Unit
                </button>
                <button 
                  onClick={() => setIsInitializeModalOpen(false)}
                  className="px-10 py-5 bg-white border-2 border-black text-black font-black text-xs tracking-widest uppercase hover:bg-slate-50 transition-all"
                >
                  Abort
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
