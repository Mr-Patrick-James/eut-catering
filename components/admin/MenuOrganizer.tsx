"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  Plus, Edit2, Search, Filter, 
  MoreVertical, Eye, ArrowUpDown, ChevronRight,
  Pizza, X, Ban, CheckCircle, Calculator, DollarSign, FolderTree
} from 'lucide-react'

import AddMenuItemModal from '@/components/admin/AddMenuItemModal'
import EditMenuItemModal from '@/components/admin/EditMenuItemModal'
import StatusChangeModal from '@/components/admin/StatusChangeModal'
import PriceBumpModal from '@/components/admin/PriceBumpModal'
import CategoryManagerModal from '@/components/admin/CategoryManagerModal'

// Sample data structure from your fullMenu
const initialMenu = [
  { id: 1, category: "Signature Pizza", name: "TRUFFLE MUSHROOM", price: 649, status: "Active", image: "/barkada/assets/pizza4.svg" },
  { id: 2, category: "Signature Pizza", name: "GARDEN FRESH", price: 489, status: "Active", image: "/barkada/assets/pizza1.svg" },
  { id: 3, category: "Signature Pizza", name: "CLASSIC MARGHERITA", price: 499, status: "Active", image: "/barkada/assets/pizza1.svg" },
  { id: 4, category: "Signature Pizza", name: "PEPPERONI FEAST", price: 549, status: "Active", image: "/barkada/assets/pizza2.svg" },
]

export default function MenuOrganizer() {
  const [menu, setMenu] = useState(initialMenu)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false)
  const [isPriceModalOpen, setIsPriceModalOpen] = useState(false)
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)

  const handleEdit = (item: any) => {
    setSelectedItem(item)
    setIsEditModalOpen(true)
  }

  const handleStatusChangeClick = (item: any) => {
    setSelectedItem(item)
    setIsStatusModalOpen(true)
  }

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="space-y-8 pb-20"
      >
        {/* 1. TOP ACTIONS BAR */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white border-2 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-4 flex-1 w-full lg:w-auto">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/20" size={18} />
              <input 
                type="text"
                placeholder="SEARCH MENU ITEMS..."
                className="w-full bg-[#F9F9F9] border-2 border-black/5 p-3 pl-12 text-[10px] font-black tracking-widest focus:border-black focus:outline-none transition-all uppercase"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-3 border-2 border-black hover:bg-[#FFD54F] transition-colors">
              <Filter size={18} />
            </button>
          </div>

          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="w-full lg:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-[#D32F2F] text-white font-[1000] text-[10px] tracking-[0.2em] uppercase hover:bg-black transition-all shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none active:translate-x-1 active:translate-y-1"
          >
            <Plus size={16} strokeWidth={3} /> Add New Item
          </button>
        </div>


        {/* 2. THE DATA TABLE */}
        <div className="bg-white border-2 border-black overflow-hidden shadow-[10px_10px_0px_0px_rgba(0,0,0,0.03)]">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F9F9F9] border-b-2 border-black">
              <tr>
                <th className="p-6 text-[10px] font-black tracking-widest text-black/40 uppercase">Item</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-black/40 uppercase hidden md:table-cell">Category</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-black/40 uppercase">Price</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-black/40 uppercase hidden sm:table-cell">Status</th>
                <th className="p-6 text-[10px] font-black tracking-widest text-black/40 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/5">
              {menu.map((item) => (
                <tr key={item.id} className="hover:bg-[#FFD54F]/5 transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-12 border-2 border-black/10 bg-slate-50 group-hover:border-[#D32F2F] transition-colors p-1">
                        <Image src={item.image} alt={item.name} fill className="object-contain" />
                      </div>
                      <span className="font-[1000] text-sm tracking-tight italic uppercase">{item.name}</span>
                    </div>
                  </td>
                  <td className="p-6 hidden md:table-cell">
                    <span className="text-[10px] font-black tracking-widest text-black/60 uppercase">{item.category}</span>
                  </td>
                  <td className="p-6">
                    <span className="font-[1000] text-sm">₱{item.price}</span>
                  </td>
                  <td className="p-6 hidden sm:table-cell">
                    <span className={`px-3 py-1 text-[8px] font-black tracking-widest uppercase border rounded-full ${item.status === 'Active' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(item)}
                        className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none active:translate-x-[1px] active:translate-y-[1px]"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        onClick={() => handleStatusChangeClick(item)}
                        className={`p-2 border-2 border-black transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none active:translate-x-[1px] active:translate-y-[1px] ${item.status === 'Active' ? 'hover:bg-[#D32F2F] hover:text-white' : 'hover:bg-green-600 hover:text-white'}`}
                      >
                        {item.status === 'Active' ? <Ban size={14} /> : <CheckCircle size={14} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>


        {/* 3. CATEGORY MANAGER (Side-Scroll or Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="bg-black text-white p-8 border-2 border-black relative overflow-hidden group">
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <h4 className="text-xl font-[1000] tracking-tighter uppercase italic mb-4">Category Controls</h4>
              <div className="max-h-[140px] overflow-y-auto pr-2 custom-scrollbar flex flex-wrap gap-2 mb-8">
                {["Signature Pizza", "Sides", "Drinks", "Desserts"].map(cat => (
                  <div key={cat} className="px-3 py-1 bg-white/10 border border-white/20 text-[10px] font-black uppercase">
                    {cat}
                  </div>
                ))}
              </div>
            </div>
            <button 
              onClick={() => setIsCategoryModalOpen(true)}
              className="w-full bg-white text-black py-4 font-black text-[10px] tracking-widest uppercase hover:bg-[#FFD54F] transition-all flex items-center justify-center gap-3"
            >
              <FolderTree size={14} /> Configure Categories
            </button>
          </div>
          {/* Abstract Crust background deco */}
          <div className="absolute bottom-[-20px] right-[-20px] opacity-[0.05] rotate-12 transition-transform group-hover:scale-110">
             <Pizza size={180} />
          </div>
        </div>

          <div className="bg-[#FFD54F] text-black p-8 border-2 border-black shadow-[8px_8px_0px_0px_#000] relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-xl font-[1000] tracking-tighter uppercase italic mb-2">Global Price Bump</h4>
              <p className="text-[10px] font-black uppercase opacity-60 mb-6">Instantly adjust all menu prices across the ecosystem</p>
              <button 
                onClick={() => setIsPriceModalOpen(true)}
                className="w-full bg-black text-white py-4 font-black text-[10px] tracking-widest uppercase hover:bg-[#D32F2F] transition-all flex items-center justify-center gap-3"
              >
                <Calculator size={14} /> Launch Price Engine
              </button>
            </div>
            {/* Abstract deco */}
            <div className="absolute top-[-20px] left-[-20px] opacity-[0.05] -rotate-12 transition-transform group-hover:scale-110">
               <DollarSign size={180} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* MODALS (Placed outside motion.div to fix 'fixed' positioning shifts) */}
      <AddMenuItemModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
      <EditMenuItemModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        item={selectedItem} 
      />
      <StatusChangeModal 
        isOpen={isStatusModalOpen} 
        onClose={() => setIsStatusModalOpen(false)} 
        itemName={selectedItem?.name || ""} 
        currentStatus={selectedItem?.status || "Active"}
      />
      <PriceBumpModal 
        isOpen={isPriceModalOpen} 
        onClose={() => setIsPriceModalOpen(false)} 
      />
      <CategoryManagerModal 
        isOpen={isCategoryModalOpen} 
        onClose={() => setIsCategoryModalOpen(false)} 
      />
    </>
  )
}
