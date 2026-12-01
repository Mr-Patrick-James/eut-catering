"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, UploadCloud, Plus, DollarSign } from 'lucide-react'

// Define categories to match fullMenu page
const categories = ["Signature Pizza", "Sides", "Drinks", "Desserts"]

export default function AddMenuItemModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Fake image upload handler
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      // Create a fake URL for preview. In real life, use a file reader or upload to S3.
      setSelectedImage(URL.createObjectURL(event.target.files[0]));
    }
  };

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
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[200] cursor-pointer"
          />

          {/* 2. LAYOUT LAYER: The Form Docket */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30, rotate: 2 }}
            transition={{ type: "spring", damping: 18, stiffness: 180 }}
            className="fixed inset-0 m-auto w-full max-w-4xl h-fit max-h-[90vh] overflow-y-auto bg-white border-4 border-black p-10 z-[210] shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]"
          >
            {/* Header / Title */}
            <div className="flex justify-between items-start mb-12 border-b-2 border-black pb-8 relative">
              <div>
                <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-2">Docket: NEW_ITEM</span>
                <h3 className="text-4xl md:text-5xl font-[1000] tracking-tighter uppercase italic leading-none">
                  Add <span className="text-[#D32F2F]">Pizza</span> SKU
                </h3>
              </div>
              <button 
                onClick={onClose}
                className="p-3 border-2 border-black hover:bg-[#D32F2F] hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none"
              >
                <X size={20} strokeWidth={3} />
              </button>
            </div>

            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                
                {/* --- LEFT: Image Upload & Preview --- */}
                <div className="md:col-span-1 space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Pizza Visual (SVG only)</label>
                    <div className="relative group aspect-square border-4 border-dashed border-black/10 bg-[#F9F9F9] hover:border-[#FFD54F] hover:bg-white flex flex-col items-center justify-center p-4 transition-all">
                        {selectedImage ? (
                          <div className="relative w-full h-full p-4">
                             <img src={selectedImage} alt="Preview" className="w-full h-full object-contain" />
                             {/* Remove Image Button */}
                             <button 
                               type="button"
                               onClick={(e) => {
                                 e.stopPropagation();
                                 setSelectedImage(null);
                               }} 
                               className="absolute -top-3 -right-3 w-8 h-8 bg-[#D32F2F] border-2 border-black flex items-center justify-center text-white z-[10] hover:bg-black transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
                             >
                               <X size={16} strokeWidth={3} />
                             </button>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center text-center">
                            <UploadCloud size={48} className="text-black/10 group-hover:text-[#FFD54F]" strokeWidth={1.5} />
                            <span className="text-[10px] font-black uppercase text-black/40 group-hover:text-black mt-3">Drag & Drop or Click</span>
                          </div>
                        )}
                        {/* Hidden Input File */}
                        <input 
                          type="file" 
                          accept=".svg" 
                          onChange={handleImageChange}
                          className="absolute inset-0 opacity-0 cursor-pointer" 
                        />
                    </div>
                  </div>
                </div>

                {/* --- RIGHT: Fields & Desc --- */}
                <div className="md:col-span-2 space-y-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Pizza Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g., GOURMET SHROOM FEAST"
                      className="w-full bg-[#F9F9F9] border-2 border-black/5 p-4 text-xs font-black tracking-widest placeholder:text-black/10 focus:border-black focus:outline-none transition-all uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,0.02)]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Menu Category</label>
                      <select className="w-full bg-[#F9F9F9] border-2 border-black/5 p-4 text-xs font-black tracking-widest focus:border-black focus:outline-none transition-all uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,0.02)]">
                        {categories.map(cat => (
                          <option key={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Base Price (₱)</label>
                      <div className="relative">
                         <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-black/20" />
                         <input 
                            type="number" 
                            placeholder="499"
                            className="w-full bg-[#F9F9F9] border-2 border-black/5 p-4 pl-12 text-xs font-black tracking-widest focus:border-black focus:outline-none transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.02)]"
                         />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Short Description</label>
                    <textarea 
                      placeholder="e.g., FRESH SHIITAKE, PORCINI OIL, MOZZARELLA..."
                      rows={3}
                      className="w-full bg-[#F9F9F9] border-2 border-black/5 p-4 text-xs font-black tracking-widest focus:border-black focus:outline-none transition-all uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,0.02)]"
                    />
                  </div>
                </div>
              </div>

              {/* ACTION FOOTER */}
              <div className="pt-10 flex flex-col sm:flex-row gap-6 border-t-2 border-black mt-12">
                  <button className="flex-1 bg-[#D32F2F] text-white py-6 font-[1000] text-xs tracking-[0.3em] uppercase flex items-center justify-center gap-4 hover:bg-black transition-all shadow-[10px_10px_0px_0px_#FFD54F] hover:shadow-none hover:translate-x-2 hover:translate-y-2">
                    <Plus size={16} strokeWidth={4} /> Publish to Brand Menu
                  </button>
                  <button 
                    type="button" 
                    onClick={onClose}
                    className="px-12 py-6 bg-white border-2 border-black text-black font-[1000] text-xs tracking-[0.3em] uppercase hover:bg-[#FDFDFD] transition-all"
                  >
                    Discard Draft
                  </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
