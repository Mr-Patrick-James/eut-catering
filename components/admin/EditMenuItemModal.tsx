"use client"

import React from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function EditMenuItemModal({ isOpen, onClose, item }: { isOpen: boolean, onClose: () => void, item: any }) {
  if (!item) return null;
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[250] cursor-pointer" />
          <motion.div 
            initial={{ scale: 0.9, rotate: 2 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.9, rotate: -2 }}
            className="fixed inset-0 m-auto w-full max-w-4xl h-fit bg-white border-4 border-black p-10 z-[260] shadow-[20px_20px_0px_0px_#FFD54F]"
          >
            <div className="flex justify-between mb-8 border-b-4 border-black pb-6">
              <h3 className="text-4xl font-[1000] uppercase italic">EDIT <span className="text-[#D32F2F]">PACKAGE</span></h3>
              <button onClick={onClose} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="col-span-1">
                <div className="aspect-square border-2 border-black bg-slate-50 relative p-4 group overflow-hidden">
                  <Image src={item.image} alt={item.name} fill className="object-contain" />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white font-black text-[10px] tracking-widest uppercase">
                    Change Image
                  </div>
                </div>
              </div>
              <div className="col-span-2 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Package Name</label>
                  <input defaultValue={item.name} className="w-full border-2 border-black p-4 font-black uppercase text-sm focus:bg-[#FFD54F]/10 outline-none transition-colors" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Price (₱)</label>
                    <input defaultValue={item.price} className="w-full border-2 border-black p-4 font-black text-sm outline-none focus:bg-[#FFD54F]/10 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Category</label>
                    <select className="w-full border-2 border-black p-4 font-black uppercase text-[10px] outline-none focus:bg-[#FFD54F]/10 transition-colors">
                      <option>{item.category}</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button className="flex-1 py-4 bg-black text-white font-[1000] uppercase tracking-widest hover:bg-[#D32F2F] transition-colors shadow-[6px_6px_0px_0px_#FFD54F]">
                Update Record
              </button>
              <button onClick={onClose} className="px-8 py-4 border-2 border-black font-black uppercase tracking-widest hover:bg-slate-50 transition-colors">
                Cancel
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
