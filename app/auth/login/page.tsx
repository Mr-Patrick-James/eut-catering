"use client"

export const dynamic = 'force-dynamic'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Lock, Mail, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function EUTLogin() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section className="relative w-full min-h-screen bg-[#F9F9F9] flex items-center justify-center overflow-hidden py-20">

      {/* Background scrolling watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.h2
          animate={{ x: [-300, 300] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="text-[18rem] font-[1000] text-black/[0.025] whitespace-nowrap leading-none uppercase italic"
        >
          EUT CATEREASE EUT CATEREASE
        </motion.h2>
      </div>

      {/* ── FLOATING ASSETS — same as hero ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {/* Fork — top left */}
        <motion.div
          animate={{ y: [0, -28, 0], rotate: [0, 20, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[8%] left-[8%] w-20 h-20 md:w-28 md:h-28 opacity-70 drop-shadow-xl"
        >
          <Image src="/eut/assets/fork.svg" alt="" fill className="object-contain" />
        </motion.div>

        {/* Spoon — bottom right */}
        <motion.div
          animate={{ y: [0, 32, 0], rotate: [0, -25, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[10%] right-[8%] w-20 h-20 md:w-32 md:h-32 opacity-60 drop-shadow-xl"
        >
          <Image src="/eut/assets/spoon.svg" alt="" fill className="object-contain" />
        </motion.div>

        {/* Leaf — top right */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 360, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[12%] right-[12%] w-16 h-16 md:w-24 md:h-24 opacity-50 drop-shadow-lg"
        >
          <Image src="/eut/assets/leaf.svg" alt="" fill className="object-contain" />
        </motion.div>

        {/* Cloche — bottom left */}
        <motion.div
          animate={{ y: [0, 24, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[12%] left-[10%] w-16 h-16 md:w-24 md:h-24 opacity-40 drop-shadow-lg"
        >
          <Image src="/eut/assets/cloche.svg" alt="" fill className="object-contain" />
        </motion.div>
      </div>

      {/* ── LOGIN CARD ── */}
      <div className="container relative z-20 flex justify-center items-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' as const }}
          className="relative w-full max-w-md group"
        >
          {/* Brutalist offset shadow */}
          <div className="absolute inset-0 bg-[#FFD54F] translate-x-3 translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300" />

          <div className="relative bg-white border-2 border-black p-8 md:p-12">

            {/* Logo & Header */}
            <div className="flex flex-col items-center mb-10 text-center">
              {/* EUT text logo */}
              <div className="mb-4 leading-none">
                <span className="text-5xl font-black tracking-tight uppercase">
                  <span className="text-[#FFD54F]">E</span>
                  <span className="text-black mx-1">U</span>
                  <span className="text-[#D32F2F]">T</span>
                </span>
              </div>
              <h2 className="text-2xl font-[1000] text-black tracking-tighter uppercase leading-tight">
                WELCOME BACK
              </h2>
              <p className="text-[11px] font-black tracking-[0.2em] uppercase text-black/40 mt-1">
                Sign in to your account
              </p>
              <div className="h-1 w-12 bg-[#D32F2F] mt-4" />
            </div>

            {/* Form */}
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]">
                    <Mail size={16} strokeWidth={3} />
                  </div>
                  <input
                    type="email"
                    placeholder="juan@example.com"
                    className="w-full bg-[#F9F9F9] border-2 border-black/10 p-4 pl-12 text-xs font-semibold tracking-wide placeholder:text-black/20 focus:border-[#D32F2F] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase">Password</label>
                  <a href="#" className="text-[9px] font-black tracking-widest text-[#D32F2F] uppercase hover:underline">Forgot?</a>
                </div>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]">
                    <Lock size={16} strokeWidth={3} />
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-[#F9F9F9] border-2 border-black/10 p-4 pl-12 text-xs font-semibold focus:border-[#D32F2F] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
              >
                <span>LOG IN</span>
                <motion.div animate={{ x: isHovered ? 5 : 0 }}>
                  <ArrowRight size={16} strokeWidth={3} />
                </motion.div>
              </button>
            </form>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t-2 border-dashed border-black/10 text-center">
              <p className="text-[10px] font-black text-black/30 tracking-[0.15em] uppercase">
                Don't have an account?{' '}
                <Link href="#" className="text-[#D32F2F] hover:underline">
                  Sign Up
                </Link>
              </p>
            </div>

            {/* Back to home */}
            <div className="mt-4 text-center">
              <Link
                href="/"
                className="text-[9px] font-black tracking-widest uppercase text-black/30 hover:text-black transition-colors"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  )
}
