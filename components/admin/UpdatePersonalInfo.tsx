"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, Lock, Save, Camera, ArrowLeft } from 'lucide-react'

export default function UpdatePersonalInfo({ onBack }: { onBack: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: -20 }}
      className="max-w-4xl mx-auto"
    >
      {/* HEADER WITH BACK BUTTON */}
      <div className="flex items-center justify-between mb-10">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[10px] font-black tracking-widest uppercase text-black/40 hover:text-black transition-colors"
        >
          <ArrowLeft size={14} strokeWidth={3} /> Back to Profile
        </button>
        <div className="text-right">
          <h2 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Update <span className="text-[#D32F2F]">Profile</span></h2>
          <p className="text-[10px] font-black tracking-[0.2em] text-black/30 mt-1 uppercase">Personnel ID: EUT-2026-ADMIN</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* LEFT: AVATAR UPDATE */}
        <div className="md:col-span-1 space-y-6">
          <div className="relative group">
            <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 z-0" />
            <div className="relative aspect-square bg-slate-100 border-2 border-black flex items-center justify-center overflow-hidden">
               <User size={100} strokeWidth={1} className="text-black/10" />
               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                  <div className="flex flex-col items-center text-white">
                    <Camera size={32} strokeWidth={2.5} />
                    <span className="text-[10px] font-black tracking-widest uppercase mt-2">Replace Photo</span>
                  </div>
               </div>
            </div>
          </div>
          <p className="text-[9px] font-bold text-black/40 uppercase text-center leading-relaxed px-4">
            Upload a professional headshot for the official EUT CaterEase directory.
          </p>
        </div>

        {/* RIGHT: DATA FORM */}
        <div className="md:col-span-2">
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            
            {/* NAME FIELD */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">First Name</label>
                <input 
                  type="text" 
                  defaultValue="ADMIN"
                  className="w-full bg-white border-2 border-black p-4 text-xs font-black tracking-widest focus:bg-[#FFD54F]/10 focus:outline-none transition-colors uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Last Name</label>
                <input 
                  type="text" 
                  defaultValue="NAME"
                  className="w-full bg-white border-2 border-black p-4 text-xs font-black tracking-widest focus:bg-[#FFD54F]/10 focus:outline-none transition-colors uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)]"
                />
              </div>
            </div>

            {/* EMAIL & PHONE */}
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Contact Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" size={16} strokeWidth={3} />
                  <input 
                    type="email" 
                    defaultValue="admin@eutcaterease.com"
                    className="w-full bg-white border-2 border-black p-4 pl-12 text-xs font-black tracking-widest focus:bg-[#FFD54F]/10 focus:outline-none transition-colors uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Mobile Access Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" size={16} strokeWidth={3} />
                  <input 
                    type="text" 
                    defaultValue="+63 9XX XXX XXXX"
                    className="w-full bg-white border-2 border-black p-4 pl-12 text-xs font-black tracking-widest focus:bg-[#FFD54F]/10 focus:outline-none transition-colors uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)]"
                  />
                </div>
              </div>
            </div>

            {/* SECURITY SECTION */}
            <div className="pt-6 border-t-2 border-dashed border-black/10">
               <h4 className="text-[10px] font-black tracking-[0.3em] text-[#D32F2F] uppercase mb-6 flex items-center gap-2">
                 <Lock size={12} strokeWidth={3} /> Security Credential Change
               </h4>
               <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Current Password</label>
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="w-full bg-[#F9F9F9] border-2 border-black/5 p-4 text-xs font-black tracking-widest focus:border-black focus:outline-none transition-colors"
                  />
                  <p className="text-[8px] font-bold text-black/30 mt-1 uppercase italic tracking-tighter">Enter current key to authorize changes.</p>
               </div>
            </div>

            {/* ACTIONS */}
            <div className="pt-10 flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-[#D32F2F] text-white py-5 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all shadow-[6px_6px_0px_0px_#FFD54F] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
                <Save size={16} strokeWidth={3} /> Commit Changes
              </button>
              <button 
                type="button"
                onClick={onBack}
                className="px-10 py-5 bg-white border-2 border-black text-black font-black tracking-[0.3em] text-xs uppercase hover:bg-black hover:text-white transition-all"
              >
                Abort
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  )
}
