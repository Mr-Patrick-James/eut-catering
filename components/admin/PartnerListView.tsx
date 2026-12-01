import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Users, MapPin, Phone, Mail, 
  TrendingUp, Search, Filter, 
  ChevronRight, Globe, X, Calendar, Settings, Check, CalendarCheck, PartyPopper
} from 'lucide-react'

interface Client {
  id: number
  name: string
  location: string
  joined: string
  totalBookings: number
  status: string
  email: string
  phone: string
  eventType: string
  lastBooking: string
}

const clients = [
  { id: 1, name: 'JUAN DELA CRUZ', location: 'Naujan, Oriental Mindoro', joined: 'JAN 2024', totalBookings: 3, status: 'Regular', email: 'juan@example.com', phone: '+63 917 123 4567', eventType: 'Birthday', lastBooking: 'Dec 10, 2024' },
  { id: 2, name: 'MARIA SANTOS', location: 'Calapan City', joined: 'MAR 2024', totalBookings: 1, status: 'New', email: 'maria.s@gmail.com', phone: '+63 918 998 7766', eventType: 'Wedding', lastBooking: 'Dec 14, 2024' },
  { id: 3, name: 'HENRY SY', location: 'Roxas, Oriental Mindoro', joined: 'OCT 2023', totalBookings: 5, status: 'VIP', email: 'henry@example.com', phone: '+63 919 000 1122', eventType: 'Corporate', lastBooking: 'Dec 20, 2024' },
  { id: 4, name: 'SARAH REYES', location: 'Pinamalayan', joined: 'FEB 2024', totalBookings: 2, status: 'Regular', email: 'sarah.r@gmail.com', phone: '+63 920 444 5566', eventType: 'Debut', lastBooking: 'Dec 22, 2024' },
  { id: 5, name: 'CARLO MENDOZA', location: 'Bongabong', joined: 'APR 2024', totalBookings: 1, status: 'New', email: 'carlo.m@gmail.com', phone: '+63 921 777 8899', eventType: 'Birthday', lastBooking: 'Dec 28, 2024' },
]

export default function PartnerListView() {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  const [isAuditRequested, setIsAuditRequested] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  return (
    <div className="space-y-8 pb-20 relative">
      {/* 1. EXECUTIVE SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-black text-white p-6 border-2 border-black flex items-center justify-between group overflow-hidden relative shadow-[8px_8px_0px_0px_rgba(211,47,47,1)]">
          <div className="relative z-10">
             <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase">Registered Clients</span>
             <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">152 <span className="text-white/40 font-black">+8</span></p>
          </div>
          <Users size={40} className="text-white/10 group-hover:scale-120 group-hover:rotate-12 transition-transform" />
        </div>

        <div className="bg-[#FFD54F] text-black p-6 border-2 border-black flex items-center justify-between group overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="relative z-10">
             <span className="text-[10px] font-black tracking-widest text-black/40 uppercase">Service Coverage</span>
             <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">7 <span className="text-black/20 font-black">TOWNS</span></p>
          </div>
          <Globe size={40} className="text-black/10 group-hover:scale-120 transition-transform" />
        </div>

        <div className="bg-white text-black p-6 border-2 border-black flex items-center justify-between group overflow-hidden shadow-[8px_8px_0px_0px_rgba(211,47,47,1)]">
          <div className="relative z-10">
             <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase">Booking Growth</span>
             <p className="text-4xl font-[1000] tracking-tighter mt-1 italic leading-none">18.5% <TrendingUp size={24} className="inline text-[#D32F2F] mb-1" /></p>
          </div>
          <PartyPopper size={40} className="text-black/10 group-hover:rotate-12 transition-transform" />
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
            <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Client <span className="text-[#D32F2F]">Registry</span></h3>
            <p className="text-[10px] font-black tracking-widest text-black/30 mt-1 uppercase">Registered Clients</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/20 group-hover:text-black transition-colors" size={14} />
              <input 
                type="text" 
                placeholder="SEARCH CLIENTS..." 
                className="bg-white border-2 border-black p-3 pl-10 text-[10px] font-black tracking-widest focus:bg-[#FFD54F]/10 focus:outline-none w-64 transition-all"
              />
            </div>
            <button className="p-3 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
              <Filter size={16} />
            </button>
          </div>
        </div>

        {/* The Grid of Clients */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {clients.map((client, index) => (
            <div 
              key={client.id}
              onClick={() => {
                 setSelectedClient(client);
                 setIsAuditRequested(false);
              }}
              className={`p-8 flex items-center justify-between group hover:bg-black transition-all border-black cursor-pointer relative ${index % 2 === 0 ? 'lg:border-r-2' : ''} ${index < clients.length - 2 ? 'border-b-2' : 'max-lg:border-b-2'}`}
            >
              {selectedClient?.id === client.id && <div className="absolute left-0 top-0 h-full w-1.5 bg-[#D32F2F]" />}

              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-[#F3F3F3] border-2 border-black rotate-2 group-hover:rotate-0 group-hover:bg-white transition-transform overflow-hidden relative">
                   <div className="absolute inset-0 flex items-center justify-center text-xl font-black italic text-black/20 group-hover:text-black">
                     {client.name.charAt(0)}
                   </div>
                </div>
                <div>
                   <div className="flex items-center gap-2">
                     <h4 className="font-[1000] text-lg tracking-tighter uppercase italic group-hover:text-white transition-colors">{client.name}</h4>
                     {client.status === 'VIP' && (
                       <span className="bg-[#FFD54F] text-black text-[8px] font-black tracking-widest uppercase px-1.5 border border-black transform -rotate-2">
                          VIP
                       </span>
                     )}
                   </div>
                   <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                      <span className="text-[9px] font-black text-black/40 group-hover:text-white/40 uppercase flex items-center gap-1"><MapPin size={10} /> {client.location}</span>
                      <span className="text-[9px] font-black text-[#D32F2F] uppercase flex items-center gap-1"><Calendar size={10} /> {client.eventType}</span>
                   </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                 <span className="text-[10px] font-[1000] text-black group-hover:text-white transition-colors">{client.totalBookings} EVENTS</span>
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
              Showing 1-5 of 152 Registered Clients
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
                 31
              </button>

              <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1">
                 <ChevronRight size={16} strokeWidth={3} />
              </button>
           </div>
        </div>
      </motion.div>

      {/* 3. CLIENT DOSSIER OVERLAY (Slide-out) */}
      <AnimatePresence>
        {selectedClient && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setSelectedClient(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] cursor-pointer"
            />
            <motion.div 
              initial={{ x: '100%' }} 
              animate={{ x: 0 }} 
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-xl bg-white border-l-4 border-black z-[110] shadow-[-20px_0px_50px_rgba(0,0,0,0.2)] flex flex-col"
            >
              {/* --- SCROLLABLE BODY --- */}
              <div className="flex-1 overflow-y-auto p-10 pb-12 custom-scrollbar">
                {/* Header Actions */}
                <div className="flex justify-between items-start mb-12">
                  <button onClick={() => setSelectedClient(null)} className="p-3 border-2 border-black hover:bg-black hover:text-white transition-colors shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1">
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

                {/* Client Profile Section */}
                <div className="space-y-10">
                  <section className="relative">
                    <div className="flex items-end gap-6 mb-6">
                       <div className="w-24 h-24 bg-black border-4 border-black rotate-3 flex items-center justify-center text-4xl font-[1000] italic text-white flex-shrink-0">
                         {selectedClient.name.charAt(0)}
                       </div>
                       <div>
                         <span className="text-[10px] font-black text-[#D32F2F] tracking-[0.4em] uppercase block mb-1">Client: REF_{selectedClient.id}092</span>
                         <h4 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">{selectedClient.name}</h4>
                         <div className="mt-3 flex items-center gap-2">
                           <span className={`px-3 py-0.5 border-2 border-black text-[8px] font-black uppercase ${selectedClient.status === 'VIP' ? 'bg-[#FFD54F]' : 'bg-slate-100'}`}>
                             {selectedClient.status} Client
                           </span>
                           <span className="text-[9px] font-bold text-black/40 uppercase">Client Since {selectedClient.joined}</span>
                         </div>
                       </div>
                    </div>
                  </section>

                  {/* Contact Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-6 border-2 border-black bg-[#F9F9F9] relative group overflow-hidden">
                      <Mail className="absolute top-4 right-4 text-black/5 group-hover:text-[#D32F2F]/20 transition-colors" size={24} />
                      <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Official Email</span>
                      <span className="text-xs font-black truncate block uppercase">{selectedClient.email}</span>
                    </div>
                    <div className="p-6 border-2 border-black bg-[#F9F9F9] relative group overflow-hidden">
                      <Phone className="absolute top-4 right-4 text-black/5 group-hover:text-[#D32F2F]/20 transition-colors" size={24} />
                      <span className="text-[8px] font-black text-black/40 uppercase block mb-1">Direct Line</span>
                      <span className="text-xs font-black block uppercase">{selectedClient.phone}</span>
                    </div>
                  </div>

                  {/* Booking Snapshot */}
                  <div className="bg-black text-white p-8 border-2 border-black relative overflow-hidden group shadow-[8px_8px_0px_0px_#D32F2F]">
                    <div className="relative z-10 flex justify-between items-center">
                       <div>
                         <h5 className="text-xl font-[1000] tracking-tighter uppercase italic mb-1">Booking <span className="text-[#FFD54F]">Overview</span></h5>
                         <p className="text-[9px] font-black text-white/40 uppercase tracking-widest">Client booking history at a glance</p>
                       </div>
                       <TrendingUp className="text-[#FFD54F]" size={32} />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-6 mt-8 relative z-10">
                       <div className="border-l-2 border-white/20 pl-4">
                         <span className="text-[8px] font-black text-white/40 uppercase block mb-1">Total Bookings</span>
                         <p className="text-2xl font-[1000] italic">{selectedClient.totalBookings} events</p>
                       </div>
                       <div className="border-l-2 border-white/20 pl-4">
                         <span className="text-[8px] font-black text-white/40 uppercase block mb-1">Event Type</span>
                         <p className="text-2xl font-[1000] italic">{selectedClient.eventType}</p>
                       </div>
                       <div className="border-l-2 border-white/20 pl-4">
                         <span className="text-[8px] font-black text-white/40 uppercase block mb-1">Last Booking</span>
                         <p className="text-2xl font-[1000] italic text-[#FFD54F]">{selectedClient.lastBooking}</p>
                       </div>
                    </div>
                    <div className="absolute bottom-[-40px] right-[-40px] opacity-[0.03] group-hover:scale-110 transition-transform">
                       <PartyPopper size={200} />
                    </div>
                  </div>

                  {/* Booking History */}
                  <section>
                    <div className="flex items-center justify-between mb-4 border-b-2 border-black pb-2">
                      <span className="text-[10px] font-black tracking-widest uppercase">Recent Bookings</span>
                      <span className="text-[9px] font-black text-[#D32F2F] uppercase italic">{selectedClient.eventType} Client</span>
                    </div>
                    <div className="space-y-2">
                       {Array.from({ length: selectedClient.totalBookings }).map((_, i) => (
                         <div key={i} className="flex items-center justify-between p-4 bg-slate-50 border-2 border-black hover:bg-white transition-all cursor-default">
                            <div className="flex items-center gap-3">
                               <CalendarCheck size={12} className="text-[#D32F2F]" />
                               <span className="text-xs font-black uppercase italic">{selectedClient.eventType} Event // {selectedClient.eventType === 'Corporate' ? 'Corporate Package' : selectedClient.eventType === 'Wedding' ? 'Grand Package' : 'Intimate Package'}</span>
                            </div>
                            <span className="text-[8px] font-black px-2 py-0.5 border border-black uppercase text-green-600">Completed</span>
                         </div>
                       ))}
                    </div>
                  </section>

                  {/* Feedback & Follow-up Area */}
                  <div className="pt-6">
                     <div className="p-6 bg-[#D32F2F]/5 border-2 border-dashed border-[#D32F2F]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div>
                            <span className="text-[10px] font-black text-[#D32F2F] uppercase block mb-1 tracking-widest text-center sm:text-left">Follow-up Protocol</span>
                            <p className="text-[9px] font-bold text-black/60 uppercase text-center sm:text-left">Send a thank-you note and collect post-event feedback from the client</p>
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
                            {isAuditRequested ? <span className="flex items-center justify-center gap-2"><Check size={12} strokeWidth={4} /> Follow-up Sent</span> : 'Send Follow-up'}
                        </button>
                     </div>
                  </div>
                </div>
              </div>

              {/* --- THE STICKY TAPE --- */}
              <div className="shrink-0 w-full h-4 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#FFD54F_10px,#FFD54F_20px)] border-t-2 border-black" />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 4. PRIORITY ALERT MODAL */}
      <AnimatePresence>
        {isAlertOpen && selectedClient && (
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
                    <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Client Comms Link</span>
                    <h4 className="text-2xl font-[1000] tracking-tighter uppercase italic leading-none">Event <span className="text-[#FFD54F]">Notification</span></h4>
                  </div>
                  <button onClick={() => setIsAlertOpen(false)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none">
                    <X size={16} strokeWidth={3} />
                  </button>
               </div>
               
               <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#D32F2F] block mb-2">Target Recipient</label>
                    <div className="w-full bg-[#F3F3F3] border-2 border-black p-4 text-xs font-[1000] italic uppercase">
                       {selectedClient.name} — {selectedClient.email}
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Message Type</label>
                    <select className="w-full bg-white border-2 border-black p-4 text-xs font-[1000] uppercase focus:outline-none focus:bg-[#FFD54F]/10">
                       <option>Booking Confirmation</option>
                       <option>Schedule Reminder</option>
                       <option>Menu & Package Update</option>
                       <option>Balance Due Reminder</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Message</label>
                    <textarea 
                       rows={4} 
                       className="w-full bg-white border-2 border-black p-4 text-xs font-black focus:outline-none focus:bg-[#FFD54F]/10 resize-none"
                       placeholder="ENTER MESSAGE FOR THE CLIENT..."
                    />
                  </div>
               </div>
               
               <button 
                onClick={() => setIsAlertOpen(false)}
                className="mt-8 w-full py-4 bg-[#D32F2F] text-white font-[1000] tracking-[0.2em] uppercase text-[10px] hover:bg-black transition-all shadow-[6px_6px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none"
               >
                  Send Message
               </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 5. EDIT CLIENT MODAL */}
      <AnimatePresence>
        {isEditOpen && selectedClient && (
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
                    <h4 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Client <span className="text-[#D32F2F]">Profile</span></h4>
                  </div>
                  <button onClick={() => setIsEditOpen(false)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none">
                    <X size={16} strokeWidth={3} />
                  </button>
               </div>
               
               <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#D32F2F] block mb-2">Client Name</label>
                    <input 
                       type="text" 
                       defaultValue={selectedClient.name}
                       className="w-full bg-white border-2 border-black p-4 text-sm font-[1000] italic uppercase focus:outline-none focus:bg-[#FFD54F]/10"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Location</label>
                      <input 
                         type="text" 
                         defaultValue={selectedClient.location}
                         className="w-full bg-[#F3F3F3] border-2 border-black p-4 text-xs font-[1000] uppercase focus:outline-none focus:bg-[#FFD54F]/10"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Client Tier</label>
                      <select defaultValue={selectedClient.status} className="w-full bg-white border-2 border-black p-4 text-xs font-[1000] uppercase focus:outline-none focus:bg-[#FFD54F]/10">
                         <option value="VIP">VIP</option>
                         <option value="Regular">Regular</option>
                         <option value="New">New</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Client Email</label>
                    <input 
                       type="email" 
                       defaultValue={selectedClient.email}
                       className="w-full bg-white border-2 border-black p-4 text-xs font-[1000] focus:outline-none focus:bg-[#FFD54F]/10"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-2">Direct Line</label>
                    <input 
                       type="text" 
                       defaultValue={selectedClient.phone}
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
                    Save Changes
                 </button>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
