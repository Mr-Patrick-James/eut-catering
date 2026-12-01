"use client"

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Ban, CheckCircle, AlertTriangle } from 'lucide-react'

export default function StatusChangeModal({ isOpen, onClose, itemName, currentStatus }: { isOpen: boolean, onClose: () => void, itemName: string, currentStatus: string }) {
  const isCurrentlyActive = currentStatus === "Active"

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 1. LAYOUT LAYER: Backdrop blur */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[300] cursor-pointer"
          />

          {/* 2. LAYOUT LAYER: The Form Docket */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30, rotate: 2 }}
            transition={{ type: "spring", damping: 18, stiffness: 180 }}
            className="fixed inset-0 m-auto w-full max-w-4xl h-fit max-h-[90vh] overflow-y-auto bg-white border-4 border-black p-10 z-[310] shadow-[20px_20px_0px_0px_#000]"
          >
            {/* Header / Title */}
            <div className="flex justify-between items-start mb-12 border-b-2 border-black pb-8 relative">
              <div>
                <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-2">Docket: STATUS_UPDATE</span>
                <h3 className="text-4xl md:text-5xl font-[1000] tracking-tighter uppercase italic leading-none">
                  Modify <span className={isCurrentlyActive ? 'text-[#D32F2F]' : 'text-green-600'}>Availability</span>
                </h3>
              </div>
              <button 
                onClick={onClose}
                className="p-3 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none"
              >
                <X size={20} strokeWidth={3} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* --- LEFT: Status Visual --- */}
              <div className="md:col-span-1">
                <div className={`aspect-square border-4 border-black flex flex-col items-center justify-center p-8 rotate-3 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)] ${isCurrentlyActive ? 'bg-[#D32F2F] text-white' : 'bg-green-500 text-white'}`}>
                  {isCurrentlyActive ? <Ban size={64} strokeWidth={3} /> : <CheckCircle size={64} strokeWidth={3} />}
                  <span className="mt-4 font-[1000] text-xl tracking-tighter uppercase italic">{currentStatus}</span>
                </div>
              </div>

              {/* --- RIGHT: Details & Warning --- */}
              <div className="md:col-span-2 space-y-8">
                <div className="bg-[#F9F9F9] border-2 border-black p-6 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-16 h-16 bg-black/5 flex items-center justify-center -rotate-12 translate-x-4 -translate-y-4">
                      <AlertTriangle size={32} className="text-black/10" />
                   </div>
                   <h4 className="text-sm font-black tracking-widest uppercase mb-4">Command Impact</h4>
                   <p className="text-xs font-bold leading-relaxed opacity-60 uppercase tracking-tight">
                     Changing the status of <span className="text-black font-black underline">"{itemName}"</span> will trigger a global sync across all franchise branches and digital platforms.
                   </p>
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase">Verification Required</span>
                  <div className="p-4 border-2 border-black bg-slate-50 flex items-center gap-4">
                    <input type="checkbox" className="w-5 h-5 accent-black cursor-pointer" id="confirm-sync" />
                    <label htmlFor="confirm-sync" className="text-[10px] font-black uppercase cursor-pointer">I confirm this change affects global operations.</label>
                  </div>
                </div>
              </div>
            </div>

            {/* ACTION FOOTER */}
            <div className="pt-10 flex flex-col sm:flex-row gap-6 border-t-2 border-black mt-12">
                <button className={`flex-1 text-white py-6 font-[1000] text-xs tracking-[0.3em] uppercase flex items-center justify-center gap-4 transition-all shadow-[10px_10px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 ${isCurrentlyActive ? 'bg-[#D32F2F] hover:bg-black' : 'bg-green-600 hover:bg-black'}`}>
                  {isCurrentlyActive ? <Ban size={16} strokeWidth={4} /> : <CheckCircle size={16} strokeWidth={4} />} 
                  {isCurrentlyActive ? "Mark Unavailable" : "Restore to Menu"}
                </button>
                <button 
                  type="button" 
                  onClick={onClose}
                  className="px-12 py-6 bg-white border-2 border-black text-black font-[1000] text-xs tracking-[0.3em] uppercase hover:bg-slate-50 transition-all font-sans"
                >
                  Cancel Operation
                </button>
            </div>

            {/* Decorative "Caution" Tape pattern at bottom */}
            <div className={`absolute bottom-0 left-0 w-full h-2 ${isCurrentlyActive ? 'bg-[repeating-linear-gradient(45deg,#FFD54F,#FFD54F_10px,#000_10px,#000_20px)]' : 'bg-[repeating-linear-gradient(45deg,#22c55e,#22c55e_10px,#000_10px,#000_20px)]'}`} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
