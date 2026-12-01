"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, TrendingUp, AlertTriangle, Calculator, DollarSign } from 'lucide-react'

export default function PriceBumpModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [percentage, setPercentage] = useState("5")
  const [isConfirmed, setIsConfirmed] = useState(false)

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
            className="fixed inset-0 m-auto w-full max-w-4xl h-fit max-h-[90vh] overflow-y-auto bg-white border-4 border-black p-10 z-[310] shadow-[20px_20px_0px_0px_#FFD54F]"
          >
            {/* Header / Title */}
            <div className="flex justify-between items-start mb-12 border-b-2 border-black pb-8 relative">
              <div>
                <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-2">Docket: GLOBAL_PRICE_BUMP</span>
                <h3 className="text-4xl md:text-5xl font-[1000] tracking-tighter uppercase italic leading-none">
                  Global <span className="text-[#D32F2F]">Economic</span> Adjustment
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
              
              {/* --- LEFT: Adjustment Input --- */}
              <div className="md:col-span-1 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Percent Change</label>
                  <div className="relative group overflow-hidden border-4 border-black bg-[#F9F9F9] p-8 flex flex-col items-center justify-center transition-all">
                      <div className="relative z-10 text-center">
                        <TrendingUp size={32} className="text-[#D32F2F] mb-4 mx-auto" strokeWidth={3} />
                        <div className="flex items-center justify-center">
                          <span className="text-4xl font-[1000] italic uppercase leading-none">+</span>
                          <input 
                            type="number" 
                            value={percentage}
                            onChange={(e) => setPercentage(e.target.value)}
                            className="w-24 bg-transparent text-5xl font-[1000] italic text-center outline-none border-b-4 border-black/10 focus:border-black transition-colors"
                          />
                          <span className="text-4xl font-[1000] italic uppercase leading-none">%</span>
                        </div>
                      </div>
                      {/* Abstract deco */}
                      <Calculator className="absolute top-[-10px] right-[-10px] text-black/[0.03] rotate-12" size={120} />
                  </div>
                </div>
              </div>

              {/* --- RIGHT: Warning & Projection --- */}
              <div className="md:col-span-2 space-y-8">
                <div className="bg-black text-white p-6 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 flex items-center justify-center -rotate-12 translate-x-4 -translate-y-4">
                      <AlertTriangle size={32} className="text-white/10" />
                   </div>
                   <h4 className="text-sm font-black tracking-widest uppercase mb-4 text-[#FFD54F]">Operational Warning</h4>
                   <p className="text-xs font-bold leading-relaxed opacity-60 uppercase tracking-tight">
                     This command will recalculate the base price for <span className="text-[#FFD54F] font-black underline">Every Single Item</span> in the brand menu. This includes Signature Pizzas, Sides, and Drinks across all branches.
                   </p>
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase">Revenue Sync Confirmation</span>
                  <div className="p-4 border-2 border-black bg-slate-50 flex items-center gap-4">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 accent-black cursor-pointer" 
                      id="confirm-burn" 
                      checked={isConfirmed}
                      onChange={(e) => setIsConfirmed(e.target.checked)}
                    />
                    <label htmlFor="confirm-burn" className="text-[10px] font-black uppercase cursor-pointer">I authorize this global pricing override.</label>
                  </div>
                </div>
              </div>
            </div>

            {/* ACTION FOOTER */}
            <div className="pt-10 flex flex-col sm:flex-row gap-6 border-t-2 border-black mt-12">
                <button 
                  disabled={!isConfirmed}
                  className={`flex-1 py-6 font-[1000] text-xs tracking-[0.3em] uppercase flex items-center justify-center gap-4 transition-all shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 disabled:opacity-20 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-x-0 disabled:translate-y-0 ${percentage.includes("-") ? 'bg-[#D32F2F]' : 'bg-[#FFD54F] text-black'}`}
                >
                  <DollarSign size={16} strokeWidth={4} /> Execute Mass Update
                </button>
                <button 
                  type="button" 
                  onClick={onClose}
                  className="px-12 py-6 bg-white border-2 border-black text-black font-[1000] text-xs tracking-[0.3em] uppercase hover:bg-slate-50 transition-all"
                >
                  Abort Operation
                </button>
            </div>

            {/* Decorative pattern at bottom */}
            <div className="absolute bottom-0 left-0 w-full h-2 bg-[repeating-linear-gradient(45deg,#FFD54F,#FFD54F_10px,#000_10px,#000_20px)]" />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
