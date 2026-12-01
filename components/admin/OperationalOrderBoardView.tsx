"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Monitor, Clock, AlertCircle, 
  MapPin, ChevronRight, Filter, Search,
  CheckCircle2, Timer, Zap, LayoutGrid,
  Truck, Package, ChevronDown
} from 'lucide-react'

const initialInventoryOrders = [
  { id: 'SUP-1092', branch: 'QC CENTRAL', items: ['50kg Dough (A-Grad)', '20kg Mozzarella'], status: 'Fulfilling', time: '02:45', priority: 'High', truck: 'BKD-04' },
  { id: 'SUP-1093', branch: 'CEBU IT PARK', items: ['10x Sauce Barrels', '5kg Pepperoni'], status: 'Requested', time: '01:15', priority: 'Normal', truck: '--' },
  { id: 'SUP-1094', branch: 'QC CENTRAL', items: ['1000x Pizza Boxes (L)', '2kg Chili'], status: 'In Transit', time: '04:10', priority: 'Normal', truck: 'BKD-09' },
  { id: 'SUP-1095', branch: 'SM MOA', items: ['30kg Dough (A-Grad)', '15kg Cheese'], status: 'Fulfilling', time: '00:30', priority: 'High', truck: 'BKD-02' },
  { id: 'SUP-1096', branch: 'DAVAO ABREEZA', items: ['5x Oil Drums', '10kg Bacon'], status: 'Requested', time: '00:20', priority: 'Normal', truck: '--' },
]

export default function OperationalOrderBoardView() {
  const [filter, setFilter] = useState('ALL')
  const [orders, setOrders] = useState(initialInventoryOrders)
  const [selectedOrder, setSelectedOrder] = useState<any>(null)

  const filteredOrders = filter === 'ALL' ? orders : orders.filter(o => o.branch === filter)

  return (
    <div className="space-y-8 pb-20 relative min-h-screen">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
         <div>
            <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Logistics Feed: SUPPLY_CHAIN_v1</span>
            <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">Inventory <span className="text-black/40">Order Board</span></h3>
         </div>

         <div className="flex flex-wrap items-center gap-4">
            <div className="flex gap-2">
               <div className="relative group/search bg-white border-2 border-black p-1 shadow-[4px_4px_0px_0px_#000] focus-within:shadow-none focus-within:translate-x-1 focus-within:translate-y-1 transition-all">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" />
                  <input 
                     type="text"
                     placeholder="SEARCH ORDER ID..."
                     className="bg-transparent pl-8 pr-4 py-2 text-[8px] font-black uppercase tracking-widest outline-none w-48"
                  />
               </div>
               
               <div className="relative group/branch bg-white border-2 border-black p-1 shadow-[4px_4px_0px_0px_#000] focus-within:shadow-none focus-within:translate-x-1 focus-within:translate-y-1 transition-all">
                  <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D32F2F]" />
                  <select 
                     value={filter}
                     onChange={(e) => setFilter(e.target.value)}
                     className="bg-transparent pl-8 pr-8 py-2 text-[8px] font-black uppercase tracking-widest outline-none appearance-none cursor-pointer w-48"
                  >
                     <option value="ALL">ALL OPERATIONAL BRANCHES</option>
                     <option value="QC CENTRAL">QC CENTRAL HUB</option>
                     <option value="CEBU IT PARK">CEBU IT PARK</option>
                     <option value="SM MOA">SM MOA METRO</option>
                     <option value="DAVAO ABREEZA">DAVAO ABREEZA</option>
                     {/* Scaleable as branches increase */}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-black/20 pointer-events-none" />
               </div>
            </div>

            <div className="flex items-center gap-2 bg-[#FFD54F] border-2 border-black px-4 py-3 shadow-[4px_4px_0px_0px_#000]">
               <Truck size={16} strokeWidth={3} />
               <span className="text-[10px] font-black uppercase">Fulfillment: 94.2%</span>
            </div>
         </div>
      </div>

      {/* SUPPLY STATUS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
         {[
           { label: 'Requested', count: 5, color: 'bg-slate-100' },
           { label: 'Fulfilling', count: 12, color: 'bg-blue-100 text-blue-700' },
           { label: 'In Transit', count: 3, color: 'bg-green-100 text-green-700' },
           { label: 'Critical/Low', count: 1, color: 'bg-[#D32F2F] text-white' }
         ].map(stat => (
            <div key={stat.label} className={`${stat.color} border-2 border-black p-6 shadow-[6px_6px_0px_0px_#000] relative overflow-hidden group`}>
               <span className="text-[10px] font-black uppercase tracking-widest opacity-60">{stat.label}</span>
               <p className="text-4xl font-[1000] italic leading-none mt-1">{stat.count}</p>
               <Package size={40} className="absolute -bottom-2 -right-2 opacity-5 group-hover:opacity-10 transition-opacity" />
            </div>
         ))}
      </div>

      {/* INVENTORY ORDER GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8">
         <AnimatePresence>
            {filteredOrders.map((order, index) => (
               <motion.div 
                  key={order.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -5, rotate: index % 2 === 0 ? 1 : -1 }}
                  className="bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_#000] flex flex-col relative cursor-pointer"
                  onClick={() => setSelectedOrder(order)}
               >
                  {order.priority === 'High' && (
                     <div className="absolute top-0 right-8 -translate-y-1/2 bg-[#D32F2F] text-white px-3 py-1 border-2 border-black text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                        <AlertCircle size={10} /> Urgent Supply
                     </div>
                  )}

                  <header className="mb-6 pb-4 border-b-2 border-black flex justify-between items-start">
                     <div>
                        <span className="text-[8px] font-black text-black/30 uppercase block">{order.branch}</span>
                        <h4 className="text-xl font-[1000] italic leading-none">{order.id}</h4>
                     </div>
                     <span className={`px-2 py-0.5 border-2 border-black text-[7px] font-black uppercase tracking-widest ${
                        order.status === 'Fulfilling' ? 'bg-blue-100' : 
                        order.status === 'In Transit' ? 'bg-green-100' : 'bg-slate-100'
                     }`}>
                        {order.status}
                     </span>
                  </header>

                  <ul className="flex-1 space-y-3 mb-8">
                     {order.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-3">
                           <div className="w-1.5 h-1.5 bg-black rounded-full" />
                           <span className="text-[10px] font-black uppercase italic leading-tight">{item}</span>
                        </li>
                     ))}
                  </ul>

                  <footer className="mt-auto pt-6 border-t-2 border-black border-dashed flex justify-between items-center">
                     <div className="flex flex-col">
                        <span className="text-[7px] font-black text-black/20 uppercase">Logistics Hub</span>
                        <div className="flex items-center gap-2">
                           <Truck size={12} className="text-[#D32F2F]" />
                           <span className="text-[10px] font-[1000] italic uppercase">{order.truck}</span>
                        </div>
                     </div>
                     <button className="p-2 border-2 border-black hover:bg-[#FFD54F] transition-all">
                        <ChevronRight size={14} />
                     </button>
                  </footer>
               </motion.div>
            ))}
         </AnimatePresence>

         {/* REQUEST MORE SUPPLIES (Mock action for Admin) */}
         <button className="border-4 border-black border-dashed p-8 flex flex-col items-center justify-center gap-4 text-black/20 hover:text-black hover:bg-slate-50 transition-all hover:border-solid hover:shadow-[12px_12px_0px_0px_#FFD54F]">
            <span className="w-12 h-12 border-4 border-black border-dotted flex items-center justify-center">
               <Package size={24} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Generate Supply Requisition</span>
         </button>
      </div>

      {/* --- DASHBOARD LOGISTICS SLIDE-OUT --- */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-xl bg-white border-l-8 border-black h-full flex flex-col shadow-[-20px_0px_0px_0px_rgba(0,0,0,0.1)]"
            >
               {/* MODAL HEADER */}
               <div className="p-8 border-b-4 border-black bg-black text-white flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-black tracking-widest uppercase text-[#D32F2F]">Dispatch Requisition</span>
                    <h2 className="text-3xl font-[1000] uppercase italic tracking-tighter">{selectedOrder.id}</h2>
                  </div>
                  <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-white/10 transition-colors">
                     <AlertCircle size={24} className="rotate-45" />
                  </button>
               </div>

               <div className="flex-1 overflow-y-auto p-10 space-y-12">
                  {/* BRANCH INTEL */}
                  <div className="flex items-start gap-6 border-b-2 border-black border-dashed pb-8">
                     <div className="w-16 h-16 bg-[#FFD54F] border-4 border-black flex items-center justify-center transform -rotate-12">
                        <MapPin size={32} />
                     </div>
                     <div>
                        <h3 className="text-xl font-[1000] uppercase italic leading-none">{selectedOrder.branch}</h3>
                        <p className="text-[10px] font-black text-black/40 uppercase mt-2 tracking-widest">Regional Distribution Zone: METRO_NCR</p>
                        <div className="flex items-center gap-4 mt-4 text-[9px] font-black uppercase tracking-widest">
                           <span className="flex items-center gap-1"><Clock size={12} className="text-[#D32F2F]"/> Requested: {selectedOrder.time} ago</span>
                        </div>
                     </div>
                  </div>

                  {/* ITEM CHECKLIST */}
                  <div className="space-y-6">
                     <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#D32F2F]">Manifest Fulfillment Checklist</h4>
                     <div className="space-y-4">
                        {selectedOrder.items.map((item: string, i: number) => (
                           <div key={i} className="flex items-center gap-4 group cursor-pointer border-2 border-black p-4 hover:bg-slate-50 transition-all shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
                              <div className="w-6 h-6 border-4 border-black flex items-center justify-center bg-white group-hover:bg-[#FFD54F]">
                                 <CheckCircle2 size={12} className="opacity-0 group-hover:opacity-100" />
                              </div>
                              <span className="text-xs font-black uppercase italic tracking-tighter">{item}</span>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* LOGISTICS CONTROLS */}
                  <div className="space-y-6 bg-slate-50 p-8 border-4 border-black border-dashed">
                     <h4 className="text-[11px] font-bold uppercase tracking-widest">Logistics Allocation</h4>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="text-[9px] font-black uppercase opacity-40">Dispatch Truck</label>
                           <select className="w-full bg-white border-2 border-black p-3 text-[10px] font-black uppercase outline-none focus:bg-[#FFD54F] transition-all">
                              <option>BKD-01 (Heavy)</option>
                              <option>BKD-04 (Mid-Range)</option>
                              <option>BKD-09 (Express)</option>
                           </select>
                        </div>
                        <div className="space-y-2">
                           <label className="text-[9px] font-black uppercase opacity-40">Operational Priority</label>
                           <select className="w-full bg-white border-2 border-black p-3 text-[10px] font-black uppercase outline-none focus:bg-[#FFD54F] transition-all">
                              <option>Normal Routine</option>
                              <option>High Priority</option>
                              <option>Emergency Supply</option>
                           </select>
                        </div>
                     </div>
                  </div>
               </div>

               {/* ACTIONS */}
               <div className="p-8 border-t-4 border-black flex gap-4 bg-slate-50">
                  <button 
                    onClick={() => setSelectedOrder(null)}
                    className="flex-1 bg-white border-4 border-black py-6 text-[11px] font-[1000] uppercase tracking-widest italic shadow-[8px_8px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
                  >
                     HOLD REQUEST
                  </button>
                  <button className="flex-1 bg-black text-white border-4 border-black py-6 text-[11px] font-[1000] uppercase tracking-widest italic shadow-[8px_8px_0px_0px_#D32F2F] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center gap-3 group">
                     SHIP REQUISITION <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
                  </button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-10 right-10 pointer-events-none z-0 opacity-5">
         <Monitor size={400} />
      </div>
    </div>
  )
}
