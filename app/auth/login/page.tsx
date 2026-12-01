"use client"

export const dynamic = 'force-dynamic'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Mail, ArrowRight } from 'lucide-react'

export default function BarkadaLogin() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section className="relative w-full min-h-screen bg-[#F9F9F9] flex items-center justify-center overflow-hidden py-20">
      
      {/* 1. LAYER: FILM GRAIN & TEXTURE */}
      <div className="absolute inset-0 pointer-events-none z-[100] opacity-[0.04] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* 2. BACKGROUND DECORATION (Large Parallax Text) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.h2 
          animate={{ x: [-200, 200] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="text-[20rem] font-[1000] text-black/[0.02] whitespace-nowrap leading-none uppercase italic"
        >
          MEMBER ACCESS MEMBER ACCESS
        </motion.h2>
      </div>

      <div className="container relative z-20 flex justify-center items-center">
        
        {/* 3. THE LOGIN "ID CARD" */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 15 }}
          className="relative w-full max-w-md group"
        >
          {/* Offset Shadow (Brutalist Style) */}
          <div className="absolute inset-0 bg-black translate-x-3 translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />

          <div className="relative bg-white border-2 border-black p-8 md:p-12">
            
            {/* Logo & Header */}
            <div className="flex flex-col items-center mb-10 text-center">
              <div className="relative w-20 h-20 mb-4 transform -rotate-6 group-hover:rotate-0 transition-transform duration-500">
                <Image src="/shared/logos/barkadalogo.svg" alt="Barkada Logo" fill className="object-contain" />
              </div>
              <h2 className="text-3xl font-[1000] text-black tracking-tighter uppercase italic leading-none">
                THE CREW <br/> <span className="text-[#D32F2F]">LOGIN</span>
              </h2>
              <div className="h-1 w-12 bg-[#FFD54F] mt-4" />
            </div>

            {/* Form Fields */}
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Email Address</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]">
                    <Mail size={16} strokeWidth={3} />
                  </div>
                  <input 
                    type="email" 
                    placeholder="CHIEF@BARKADA.PIZZA"
                    className="w-full bg-[#F9F9F9] border-2 border-black/5 p-4 pl-12 text-xs font-black tracking-widest placeholder:text-black/20 focus:border-[#D32F2F] focus:outline-none transition-colors uppercase"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase">Secret Key</label>
                  <a href="#" className="text-[8px] font-black tracking-widest text-[#D32F2F] uppercase hover:underline">Forgot?</a>
                </div>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]">
                    <Lock size={16} strokeWidth={3} />
                  </div>
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="w-full bg-[#F9F9F9] border-2 border-black/5 p-4 pl-12 text-xs font-black tracking-widest focus:border-[#D32F2F] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Login Button */}
              <button 
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="w-full bg-[#D32F2F] text-white py-5 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all group-button"
              >
                <span>ENTER THE KITCHEN</span>
                <motion.div
                  animate={{ x: isHovered ? 5 : 0 }}
                >
                  <ArrowRight size={16} strokeWidth={3} />
                </motion.div>
              </button>
            </form>

            <div className="mt-10 pt-8 border-t-2 border-dashed border-black/5 text-center">
              <p className="text-[10px] font-black text-black/30 tracking-[0.2em] uppercase">
                Not part of the crew yet? 
                <br/>
                <a href="#" className="text-[#D32F2F] hover:underline mt-2 inline-block">Join the barkada</a>
              </p>
            </div>

            {/* Fake "Stamp" Decoration */}
            <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-[#FFD54F] border-2 border-black rounded-full flex items-center justify-center rotate-12 shadow-lg hidden md:flex">
                <span className="text-[8px] font-black text-black text-center leading-none uppercase">Verified<br/>Crew<br/>Member</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. FLOATING ASSETS (Consistency with Hero) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        <motion.div 
          animate={{ 
            y: [0, -30, 0], 
            rotate: [0, 45, 0],
            x: [0, 20, 0]
          }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute top-[10%] left-[15%] w-24 h-24 md:w-32 md:h-32 drop-shadow-2xl opacity-80"
        >
          <Image src="/barkada/assets/pepperoni.svg" alt="Pepperoni" fill className="object-contain" />
        </motion.div>

        <motion.div 
          animate={{ 
            y: [0, 40, 0], 
            rotate: [0, -20, 0]
          }}
          transition={{ duration: 9, repeat: Infinity }}
          className="absolute bottom-[10%] right-[15%] w-20 h-20 md:w-40 md:h-40 drop-shadow-2xl opacity-60"
        >
          <Image src="/barkada/assets/tomato.svg" alt="Tomato" fill className="object-contain" />
        </motion.div>

        {/* Cilantro floating in corners */}
        <div className="absolute -top-10 -right-10 w-48 h-48 opacity-10 rotate-45 blur-sm">
           <Image src="/barkada/assets/cilantro.svg" alt="Cilantro" fill className="object-contain" />
        </div>
      </div>

    </section>
  )
}
