"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Trash2, FolderTree, AlertCircle, CheckCircle2 } from 'lucide-react'

export default function CategoryManagerModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [categories, setCategories] = useState(["Catering Package", "Event Add-ons", "Special Packages"])
  const [newCategory, setNewCategory] = useState("")
  const [showConfirmDelete, setShowConfirmDelete] = useState<string | null>(null)

  const handleAddCategory = () => {
    const trimmed = newCategory.trim()
    if (!trimmed) return
    
    // Prevent duplicated keys/names (case-insensitive check)
    if (categories.some(cat => cat.toLowerCase() === trimmed.toLowerCase())) {
      alert("CATEGORY ALREADY EXISTS")
      return
    }

    setCategories([...categories, trimmed])
    setNewCategory("")
  }

  const handleDeleteCategory = (cat: string) => {
    setCategories(categories.filter(c => c !== cat))
    setShowConfirmDelete(null)
  }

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
            className="fixed inset-0 m-auto w-full max-w-4xl h-fit max-h-[90vh] overflow-y-auto bg-white border-4 border-black p-10 z-[310] shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]"
          >
            {/* Header / Title */}
            <div className="flex justify-between items-start mb-12 border-b-2 border-black pb-8 relative">
              <div>
                <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-2">Docket: TAXONOMY_ENGINE</span>
                <h3 className="text-4xl md:text-5xl font-[1000] tracking-tighter uppercase italic leading-none">
                  Category <span className="text-black/40">Manager</span>
                </h3>
              </div>
              <button 
                onClick={onClose}
                className="p-3 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none"
              >
                <X size={20} strokeWidth={3} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              
              {/* --- LEFT: List & Remove --- */}
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase">Active Catalogue</span>
                  <span className="text-[10px] font-black tracking-widest text-black/20 uppercase">{categories.length} TOTAL</span>
                </div>
                
                <div className="max-h-[450px] overflow-y-auto pr-2 custom-scrollbar space-y-3">
                  {categories.map((cat) => (
                    <motion.div 
                      layout
                      key={cat}
                      className="flex items-center justify-between p-4 bg-[#F9F9F9] border-2 border-black group hover:bg-black hover:text-white transition-all"
                    >
                      <span className="font-[1000] text-sm italic uppercase tracking-tight">{cat}</span>
                      
                      {showConfirmDelete === cat ? (
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleDeleteCategory(cat)}
                            className="px-3 py-1 bg-[#D32F2F] text-white text-[8px] font-black uppercase tracking-widest hover:bg-white hover:text-[#D32F2F] transition-all"
                          >
                            Confirm
                          </button>
                          <button 
                            onClick={() => setShowConfirmDelete(null)}
                            className="px-3 py-1 bg-white text-black text-[8px] font-black uppercase tracking-widest"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setShowConfirmDelete(cat)}
                          className="p-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#D32F2F] hover:text-white"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* --- RIGHT: Add New Category --- */}
              <div className="space-y-8">
                <div className="bg-black text-white p-8 border-2 border-black relative overflow-hidden group">
                  <div className="relative z-10">
                    <h4 className="text-xl font-[1000] tracking-tighter uppercase italic mb-6">Create Entry</h4>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black tracking-widest text-white/40 uppercase ml-1">Category Name</label>
                        <input 
                          type="text" 
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value)}
                          placeholder="E.G., SEASONAL_PACKAGE"
                          className="w-full bg-[#111] border-2 border-white/20 p-4 text-xs font-black tracking-widest uppercase focus:border-[#FFD54F] focus:outline-none transition-all"
                        />
                      </div>
                      <button 
                        onClick={handleAddCategory}
                        className="w-full bg-[#FFD54F] text-black py-4 font-black text-[10px] tracking-widest uppercase hover:bg-white transition-all flex items-center justify-center gap-3 active:scale-95"
                      >
                        <Plus size={14} strokeWidth={3} /> Record Category
                      </button>
                    </div>
                  </div>
                  {/* Abstract deco */}
                  <div className="absolute top-[-20px] left-[-20px] opacity-[0.05] -rotate-12 transition-transform group-hover:scale-110">
                     <FolderTree size={180} />
                  </div>
                </div>

                <div className="p-6 border-2 border-black bg-slate-50 flex items-start gap-4">
                   <AlertCircle size={20} className="text-[#D32F2F] shrink-0" />
                   <div>
                     <span className="text-[10px] font-black uppercase block mb-1">Warning</span>
                     <p className="text-[10px] font-bold text-black/60 leading-relaxed uppercase tracking-tight">
                        Removing a category does not delete items, but they will be marked as "Uncategorized" until reassigned.
                     </p>
                   </div>
                </div>
              </div>
            </div>

            {/* ACTION FOOTER */}
            <div className="pt-10 border-t-2 border-black mt-12 flex justify-end">
                <button 
                  onClick={onClose}
                  className="px-12 py-5 bg-black text-white font-[1000] text-xs tracking-[0.3em] uppercase hover:bg-[#D32F2F] transition-all flex items-center gap-4"
                >
                  <CheckCircle2 size={16} /> Finalize Changes
                </button>
            </div>

            {/* Decorative Tape pattern */}
            <div className="absolute bottom-0 left-0 w-full h-2 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#333_10px,#333_20px)]" />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
