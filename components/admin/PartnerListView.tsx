import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Users, MapPin, Phone, Mail, 
  ExternalLink, TrendingUp, Pizza, Search, Filter, 
  MoreVertical, ChevronRight, Globe, X, Briefcase, Calendar, CreditCard, Settings, Check
} from 'lucide-react'
import dynamic from 'next/dynamic'

const MapComponent = dynamic(() => import('./MapComponent'), { 
  ssr: false,
  loading: () => <div className="w-full h-full bg-slate-100 animate-pulse flex items-center justify-center font-black uppercase text-black/20">Initializing Map Signal...</div>
})

const partners = [
  { 
    id: 1, 
    name: 'CARLOS RODRIGUEZ', 
    branch: 'QUEZON CITY CENTRAL', 
    units: 3, 
    joined: 'JAN 2024', 
    revenue: '₱1.2M',
    status: 'Elite',
    email: 'carlos.r@barkada.ph',
    phone: '+63 917 123 4567',
    branches: ['QC Central', 'Katipunan Express', 'Timog Ave']
  },
  { 
    id: 2, 
    name: 'ELENA VILLA', 
    branch: 'CEBU IT PARK', 
    units: 1, 
    joined: 'MAR 2024', 
    revenue: '₱450K',
    status: 'Active',
    email: 'elena.v@barkada.ph',
    phone: '+63 918 998 7766',
    branches: ['Cebu IT Park']
  },
  { 
    id: 3, 
    name: 'HENRY SY JR.', 
    branch: 'SM MALL OF ASIA', 
    units: 5, 
    joined: 'OCT 2023', 
    revenue: '₱3.8M',
    status: 'Elite',
    email: 'henry.sy@sm.com',
    phone: '+63 919 000 1122',
    branches: ['SM MOA', 'SM Megamall', 'SM North EDSA', 'SM Aura', 'SM Makati']
  },
  { 
    id: 4, 
    name: 'SARAH CONNOR', 
    branch: 'DAVAO ABREEZA', 
    units: 2, 
    joined: 'FEB 2024', 
    revenue: '₱890K',
    status: 'Active',
    email: 'sarah.c@sky.net',
    phone: '+63 920 555 0199',
    branches: ['Davao Abreeza', 'Davao SM Lanang']
  },
  { 
    id: 5, 
    name: 'MIGUEL TAN', 
    branch: 'BGC HIGH STREET', 
    units: 4, 
    joined: 'NOV 2023', 
    revenue: '₱2.1M',
    status: 'Elite',
    email: 'miguel.t@barkada.ph',
    phone: '+63 917 888 2233',
    branches: ['BGC High Street', 'Uptown Mall', 'SM Aura Premier', 'Market Market']
  },
  { 
    id: 6, 
    name: 'ANNA ONG', 
    branch: 'MAKATI CBD', 
    units: 2, 
    joined: 'JAN 2024', 
    revenue: '₱1.5M',
    status: 'Active',
    email: 'anna.o@barkada.ph',
    phone: '+63 918 444 9988',
    branches: ['Greenbelt 5', 'Glorietta']
  },
  { 
    id: 7, 
    name: 'JOSEPH REYES', 
    branch: 'ALABANG TOWN CENTER', 
    units: 1, 
    joined: 'APR 2024', 
    revenue: '₱320K',
    status: 'Active',
    email: 'joseph.r@barkada.ph',
    phone: '+63 919 777 5544',
    branches: ['Alabang Town Center']
  },
  { 
    id: 8, 
    name: 'ISABELLA CRUZ', 
    branch: 'ILOILO MEGaworld', 
    units: 1, 
    joined: 'MAY 2024', 
    revenue: '₱280K',
    status: 'Active',
    email: 'isabella.c@barkada.ph',
    phone: '+63 920 111 3322',
    branches: ['Iloilo Festive Walk']
  },
]

export default function PartnerListView() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPartner, setSelectedPartner] = useState<any>(null)
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isAuditRequested, setIsAuditRequested] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  return (
    <div className="space-y-8 pb-20 relative">
      {/* 1. EXECUTIVE SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-black text-white p-6 border-2 border-black flex items-center justify-between group overflow-hidden relative shadow-[8px_8px_0px_0px_rgba(211,47,47,1)]">
          <div className="relative z-10">
             <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase">Active Partners</span>
             <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">248 <span className="text-white/40 font-black">+12</span></p>
          </div>
          <Users size={40} className="text-white/10 group-hover:scale-120 group-hover:rotate-12 transition-transform" />
        </div>

        <div className="bg-[#FFD54F] text-black p-6 border-2 border-black flex items-center justify-between group overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="relative z-10">
             <span className="text-[10px] font-black tracking-widest text-black/40 uppercase">Global Footprint</span>
             <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">12 <span className="text-black/20 font-black">CITIES</span></p>
          </div>
          <Globe size={40} className="text-black/10 group-hover:scale-120 transition-transform" />
        </div>

        <div className="bg-white text-black p-6 border-2 border-black flex items-center justify-between group overflow-hidden shadow-[8px_8px_0px_0px_rgba(211,47,47,1)]">
          <div className="relative z-10">
             <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase">Net Growth</span>
             <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">24.5% <TrendingUp size={24} className="inline text-[#D32F2F] mb-1" /></p>
          </div>
          <Pizza size={40} className="text-black/10 group-hover:rotate-45 transition-transform" />
        </div>
      </div>

      {/* 2. MAIN TABLE / LIST */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-2 border-black shadow-[12px_12px_0px_0px_#000]"
      >
        {/* List Header */}
        <div className="p-8 border-b-2 border-black flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#F9F9F9]">
          <div>
            <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Partner <span className="text-[#D32F2F]">Directory</span></h3>
            <p className="text-[10px] font-black tracking-widest text-black/30 mt-1 uppercase">Central Intelligence & Distribution Network</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/20 group-hover:text-black transition-colors" size={14} />
              <input 
                type="text" 
                placeholder="SEARCH PARTNERS..." 
                className="bg-white border-2 border-black p-3 pl-10 text-[10px] font-black tracking-widest focus:bg-[#FFD54F]/10 focus:outline-none w-64 transition-all"
              />
            </div>
            <button className="p-3 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
              <Filter size={16} />
            </button>
          </div>
        </div>

        {/* The Grid of Partners */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {partners.map((partner, index) => (
            <div 
              key={partner.id}
              onClick={() => {
                 setSelectedPartner(partner);
                 setIsAuditRequested(false);
              }}
              className={`p-8 flex items-center justify-between group hover:bg-black transition-all border-black cursor-pointer relative ${index % 2 === 0 ? 'lg:border-r-2' : ''} ${index < partners.length - 2 ? 'border-b-2' : 'max-lg:border-b-2'}`}
            >
              {selectedPartner?.id === partner.id && <div className="absolute left-0 top-0 h-full w-1.5 bg-[#D32F2F]" />}

              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-[#F3F3F3] border-2 border-black rotate-2 group-hover:rotate-0 group-hover:bg-white transition-transform overflow-hidden relative">
                   <div className="absolute inset-0 flex items-center justify-center text-xl font-black italic text-black/20 group-hover:text-black">
                     {partner.name.charAt(0)}
                   </div>
                </div>
                <div>
                   <div className="flex items-center gap-2">
                     <h4 className="font-[1000] text-lg tracking-tighter uppercase italic group-hover:text-white transition-colors">{partner.name}</h4>
                     {partner.status === 'Elite' && (
                       <span className="bg-[#FFD54F] text-black text-[8px] font-black tracking-widest uppercase px-1.5 border border-black transform -rotate-2">
                          ELITE
                       </span>
                     )}
                   </div>
                   <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                      <span className="text-[9px] font-black text-black/40 group-hover:text-white/40 uppercase flex items-center gap-1"><MapPin size={10} /> {partner.branch}</span>
                      <span className="text-[9px] font-black text-[#D32F2F] uppercase flex items-center gap-1"><Pizza size={10} /> {partner.units} BRANCHES</span>
                   </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                 <span className="text-[10px] font-[1000] text-black group-hover:text-white transition-colors">{partner.revenue} REV</span>
                 <button className="p-2 border border-black bg-white group-hover:bg-[#FFD54F] transition-all hover:scale-110">
                    <ChevronRight size={14} strokeWidth={3} />
                 </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination / Footer */}
        <div className="p-6 border-t-2 border-black flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F9F9F9]">
           <span className="text-[10px] font-black tracking-widest text-black/40 uppercase">
              Showing Data Segment 1-8 of 248 Operational Partners
           </span>
           <div className="flex gap-2">
              <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1">
                 <ChevronRight className="rotate-180" size={16} strokeWidth={3} />
              </button>
              
              <button className="w-10 h-10 border-2 border-black bg-black text-[#FFD54F] flex items-center justify-center font-[1000] text-sm shadow-[4px_4px_0px_0px_#D32F2F]">
                 1
              </button>
              <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center font-[1000] text-sm hover:bg-slate-100 transition-all shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1">
                 2
              </button>
              <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center font-[1000] text-sm hover:bg-slate-100 transition-all shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1">
                 3
              </button>
              <span className="w-10 h-10 flex items-center justify-center font-[1000] text-black">...</span>
              <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center font-[1000] text-sm hover:bg-slate-100 transition-all shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1">
                 62
              </button>

              <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1">
                 <ChevronRight size={16} strokeWidth={3} />
              </button>
           </div>
        </div>
      </motion.div>

      {/* 3. PARTNER DOSSIER OVERLAY (Slide-out) */}
      <AnimatePresence>
        {selectedPartner && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPartner(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] cursor-pointer"
            />
            <motion.div 
              initial={{ x: '100%' }} 
              animate={{ x: 0 }} 
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-xl bg-white border-l-4 border-black z-[110] shadow-[-20px_0px_50px_rgba(0,0,0,0.2)] flex flex-col" // Changed to flex-col
            >
              {/* --- SCROLLABLE BODY --- */}
              <div className="flex-1 overflow-y-auto p-10 pb-12 custom-scrollbar">
                {/* Header Actions */}
                <div className="flex justify-between items-start mb-12">
                  <button onClick={() => setSelectedPartner(null)} className="p-3 border-2 border-black hover:bg-black hover:text-white transition-colors shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1">
                    <X size={20} strokeWidth={3} />
                  </button>
                  <div className="flex gap-3">
                    <button onClick={() => setIsAlertOpen(true)} className="flex items-center gap-2 px-6 py-3 bg-[#FFD54F] border-2 border-black text-black font-black text-[10px] tracking-widest uppercase hover:bg-black hover:text-white transition-all">
                      <Mail size={14} /> Send Alert
                    </button>
                    <button onClick={() => setIsEditOpen(true)} className="p-3 border-2 border-black bg-black text-white hover:bg-[#D32F2F] transition-colors shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none active:translate-x-1 active:translate-y-1">
                      <Settings size={16} />
                    </button>
                  </div>
                </div>

                {/* Partner Profile Section */}
                <div className="space-y-10">
                  <section className="relative">
                    <div className="flex items-end gap-6 mb-6">
                       <div className="w-24 h-24 bg-black border-4 border-black rotate-3 flex items-center justify-center text-4xl font-[1000] italic text-white flex-shrink-0">
                         {selectedPartner.name.charAt(0)}
                       </div>
                       <div>
                         <span className="text-[10px] font-black text-[#D32F2F] tracking-[0.4em] uppercase block mb-1">Dossier: REF_{selectedPartner.id}092</span>
                         <h4 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">{selectedPartner.name}</h4>
                         <div className="mt-3 flex items-center gap-2">
                           <span className={`px-3 py-0.5 border-2 border-black text-[8px] font-black uppercase ${selectedPartner.status === 'Elite' ? 'bg-[#FFD54F]' : 'bg-slate-100'}`}>
                             {selectedPartner.status} Operator
                           </span>
                           <span className="text-[9px] font-bold text-black/40 uppercase">Partner Since {selectedPartner.joined}</span>
                         </div>
                       </div>
                    </div>
                  </section>

                  {/* Contact Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-6 border-2 border-black bg-[#F9F9F9] relative group overflow-hidden">
                      <Mail className="absolute top-4 right-4 text-black/5 group-hover:text-[#D32F2F]/20 transition-colors" size={24} />
                      <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Official Registry</span>
                      <span className="text-xs font-black truncate block uppercase">{selectedPartner.email}</span>
                    </div>
                    <div className="p-6 border-2 border-black bg-[#F9F9F9] relative group overflow-hidden">
                      <Phone className="absolute top-4 right-4 text-black/5 group-hover:text-[#D32F2F]/20 transition-colors" size={24} />
                      <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Direct Line</span>
                      <span className="text-xs font-black block uppercase">{selectedPartner.phone}</span>
                    </div>
                  </div>

                  {/* Operational Snapshot */}
                  <div className="bg-black text-white p-8 border-2 border-black relative overflow-hidden group shadow-[8px_8px_0px_0px_#D32F2F]">
                    <div className="relative z-10 flex justify-between items-center">
                       <div>
                         <h5 className="text-xl font-[1000] tracking-tighter uppercase italic mb-1">Operational <span className="text-[#FFD54F]">Intelligence</span></h5>
                         <p className="text-[9px] font-black text-white/40 uppercase tracking-widest">Aggregate network performance</p>
                       </div>
                       <TrendingUp className="text-[#FFD54F]" size={32} />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-6 mt-8 relative z-10">
                       <div className="border-l-2 border-white/20 pl-4">
                         <span className="text-[8px] font-black text-white/40 uppercase block mb-1">Branches</span>
                         <p className="text-2xl font-[1000] italic">{selectedPartner.units}</p>
                       </div>
                       <div className="border-l-2 border-white/20 pl-4">
                         <span className="text-[8px] font-black text-white/40 uppercase block mb-1">Active Rev</span>
                         <p className="text-2xl font-[1000] italic">{selectedPartner.revenue}</p>
                       </div>
                       <div className="border-l-2 border-white/20 pl-4">
                         <span className="text-[8px] font-black text-white/40 uppercase block mb-1">Compliance</span>
                         <p className="text-2xl font-[1000] italic text-[#FFD54F]">100%</p>
                       </div>
                    </div>
                    <div className="absolute bottom-[-40px] right-[-40px] opacity-[0.03] group-hover:scale-110 transition-transform">
                       <Pizza size={200} />
                    </div>
                  </div>

                  {/* Active Branches */}
                  <section>
                    <div className="flex items-center justify-between mb-4 border-b-2 border-black pb-2">
                      <span className="text-[10px] font-black tracking-widest uppercase">Registry Branches</span>
                      <button 
                         onClick={() => setIsMapOpen(true)}
                         className="text-[9px] font-black text-[#D32F2F] hover:underline uppercase"
                      >
                         View Map
                      </button>
                    </div>
                    <div className="space-y-2">
                       {selectedPartner.branches.map((br: string) => (
                         <div key={br} className="flex items-center justify-between p-4 bg-slate-50 border-2 border-black hover:bg-white transition-all cursor-default">
                            <div className="flex items-center gap-3">
                               <MapPin size={12} className="text-[#D32F2F]" />
                               <span className="text-xs font-black uppercase italic">{br}</span>
                            </div>
                            <span className="text-[8px] font-black px-2 py-0.5 border border-black uppercase text-green-600">Operational</span>
                         </div>
                       ))}
                    </div>
                  </section>

                  {/* Risk & Audit Area */}
                  <div className="pt-6">
                     <div className="p-6 bg-[#D32F2F]/5 border-2 border-dashed border-[#D32F2F]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div>
                            <span className="text-[10px] font-black text-[#D32F2F] uppercase block mb-1 tracking-widest text-center sm:text-left">Security Protocol</span>
                            <p className="text-[9px] font-bold text-black/60 uppercase text-center sm:text-left">Manual audit of partner financials and hygiene standards</p>
                        </div>
                        <button 
                            onClick={() => setIsAuditRequested(true)}
                            disabled={isAuditRequested}
                            className={`w-full sm:w-auto px-5 py-2 text-[9px] font-black uppercase tracking-widest transition-all ${
                               isAuditRequested 
                               ? 'bg-green-600 text-white cursor-default shadow-[4px_4px_0px_0px_#000]' 
                               : 'bg-[#D32F2F] text-white hover:bg-black'
                            }`}
                        >
                            {isAuditRequested ? <span className="flex items-center justify-center gap-2"><Check size={12} strokeWidth={4} /> Audit Triggered</span> : 'Request Audit'}
                        </button>
                     </div>
                  </div>
                </div>
              </div>

              {/* --- THE STICKY TAPE (Now pinned to visible bottom) --- */}
              <div className="shrink-0 w-full h-4 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#FFD54F_10px,#FFD54F_20px)] border-t-2 border-black" />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 4. MAP MODAL (Geospatial Overview) */}
      <AnimatePresence>
        {isMapOpen && selectedPartner && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsMapOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[200] cursor-pointer"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30, rotate: 2 }}
              transition={{ type: "spring", damping: 18, stiffness: 180 }}
              className="fixed inset-0 m-auto w-full max-w-4xl h-fit max-h-[95vh] bg-white border-4 border-black z-[210] shadow-[30px_30px_0px_0px_#000] p-10 flex flex-col custom-scrollbar"
            >
               <div className="flex justify-between items-center mb-8 pb-4 border-b-4 border-black">
                  <div>
                    <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase block mb-1">Geospatial Overview</span>
                    <h4 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">{selectedPartner.name} <span className="text-black/40">Territory</span></h4>
                  </div>
                  <button onClick={() => setIsMapOpen(false)} className="p-3 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none">
                    <X size={18} strokeWidth={3} />
                  </button>
               </div>
               
               <div className="w-full h-[500px] border-4 border-black relative group shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)] block">
                 <MapComponent position={[14.6760, 121.0437]} setPosition={() => {}} />
                 
                 <div className="absolute top-4 left-4 bg-black text-white p-4 border-2 border-white/20 shadow-xl z-[10] pointer-events-none group-hover:opacity-0 transition-opacity">
                    <p className="text-[10px] font-black tracking-widest uppercase opacity-40 mb-2 leading-none">Active Units</p>
                    <div className="space-y-1">
                      {selectedPartner.branches.map((b: string) => (
                         <div key={b} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#FFD54F] rounded-full animate-pulse" />
                            <p className="text-[10px] font-bold uppercase">{b}</p>
                         </div>
                      ))}
                    </div>
                 </div>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 5. PRIORITY ALERT MODAL */}
      <AnimatePresence>
        {isAlertOpen && selectedPartner && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsAlertOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[200] cursor-pointer"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="fixed inset-0 m-auto w-full max-w-xl h-fit bg-white border-4 border-black z-[210] shadow-[20px_20px_0px_0px_#000] p-8 flex flex-col"
            >
               <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Priority Comms Link</span>
                    <h4 className="text-2xl font-[1000] tracking-tighter uppercase italic leading-none">Emergency <span className="text-[#FFD54F]">Broadcast</span></h4>
                  </div>
                  <button onClick={() => setIsAlertOpen(false)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none">
                    <X size={16} strokeWidth={3} />
                  </button>
               </div>
               
               <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#D32F2F] block mb-2">Target Recipient</label>
                    <div className="w-full bg-[#F3F3F3] border-2 border-black p-4 text-xs font-[1000] italic uppercase">
                       {selectedPartner.name} // {selectedPartner.email}
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Priority Level</label>
                    <select className="w-full bg-white border-2 border-black p-4 text-xs font-[1000] uppercase focus:outline-none focus:bg-[#FFD54F]/10">
                       <option>Standard Advisory</option>
                       <option>Code Red / Supply Halt</option>
                       <option>Hygiene Recall</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Transmission Payload</label>
                    <textarea 
                       rows={4} 
                       className="w-full bg-white border-2 border-black p-4 text-xs font-black focus:outline-none focus:bg-[#FFD54F]/10 resize-none"
                       placeholder="ENTER MESSAGE PROTOCOL..."
                    />
                  </div>
               </div>
               
               <button 
                onClick={() => setIsAlertOpen(false)}
                className="mt-8 w-full py-4 bg-[#D32F2F] text-white font-[1000] tracking-[0.2em] uppercase text-[10px] hover:bg-black transition-all shadow-[6px_6px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none"
               >
                  Transmit Signal
               </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 6. EDIT PARTNER MODAL */}
      <AnimatePresence>
        {isEditOpen && selectedPartner && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsEditOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[200] cursor-pointer"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="fixed inset-0 m-auto w-full max-w-xl h-fit max-h-[90vh] overflow-y-auto custom-scrollbar bg-white border-4 border-black z-[210] shadow-[30px_30px_0px_0px_#D32F2F] p-8 flex flex-col"
            >
               <div className="flex justify-between items-start mb-8 border-b-4 border-black pb-4">
                  <div>
                    <span className="text-[10px] font-black tracking-[0.4em] text-black/40 uppercase block mb-1">Configuration</span>
                    <h4 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Partner <span className="text-[#D32F2F]">Identity</span></h4>
                  </div>
                  <button onClick={() => setIsEditOpen(false)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none">
                    <X size={16} strokeWidth={3} />
                  </button>
               </div>
               
               <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#D32F2F] block mb-2">Legal Identity</label>
                    <input 
                       type="text" 
                       defaultValue={selectedPartner.name}
                       className="w-full bg-white border-2 border-black p-4 text-sm font-[1000] italic uppercase focus:outline-none focus:bg-[#FFD54F]/10"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Primary Branch</label>
                      <input 
                         type="text" 
                         defaultValue={selectedPartner.branch}
                         className="w-full bg-[#F3F3F3] border-2 border-black p-4 text-xs font-[1000] uppercase focus:outline-none focus:bg-[#FFD54F]/10"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Status Tier</label>
                      <select defaultValue={selectedPartner.status} className="w-full bg-white border-2 border-black p-4 text-xs font-[1000] uppercase focus:outline-none focus:bg-[#FFD54F]/10">
                         <option value="Elite">Elite</option>
                         <option value="Active">Active</option>
                         <option value="Probation">Probation</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Registry Email</label>
                    <input 
                       type="email" 
                       defaultValue={selectedPartner.email}
                       className="w-full bg-white border-2 border-black p-4 text-xs font-[1000] focus:outline-none focus:bg-[#FFD54F]/10"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Direct Line</label>
                    <input 
                       type="text" 
                       defaultValue={selectedPartner.phone}
                       className="w-full bg-white border-2 border-black p-4 text-xs font-[1000] focus:outline-none focus:bg-[#FFD54F]/10"
                    />
                  </div>
               </div>
               
               <div className="mt-8 pt-6 border-t-2 border-black/10 flex justify-end gap-4">
                 <button onClick={() => setIsEditOpen(false)} className="px-6 py-4 border-2 border-black text-[10px] font-black tracking-widest uppercase hover:bg-slate-100 transition-colors">Cancel</button>
                 <button 
                  onClick={() => setIsEditOpen(false)}
                  className="px-10 py-4 bg-black text-white font-[1000] tracking-[0.2em] uppercase text-[10px] hover:text-[#FFD54F] transition-all shadow-[6px_6px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none"
                 >
                    Save OVERRIDE
                 </button>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
  