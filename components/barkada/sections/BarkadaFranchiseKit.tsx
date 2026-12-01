"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { FileText, ArrowRight, Lock, CheckCircle2, Zap } from 'lucide-react'
import FloatingIngredients from './FloatingIngredients'

export default function FranchiseKitUI() {
  return (
    <section id="franchise-kit" className="py-24 bg-[#FDFDFD] overflow-hidden">
      <FloatingIngredients intensity="low" opacity={0.05} />
      <div className="container mx-auto px-6 md:px-12">

        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* LEFT SIDE: THE TACTILE FOLDER */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div
              initial={{ rotate: -2, y: 20, opacity: 0 }}
              whileInView={{ rotate: -2, y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] max-w-md mx-auto bg-[#E5E5E5] border-2 border-black shadow-[20px_20px_0px_0px_#000] p-1 group"
            >
              {/* Folder Tab */}
              <div className="absolute -top-10 left-0 h-10 w-48 bg-black flex items-center justify-center font-black text-[12px] tracking-[0.3em] uppercase text-white shadow-[4px_0px_0px_0px_#D32F2F]">
                RESERVATION GUIDE
              </div>

              {/* Inner "Paper" Content */}
              <div className="w-full h-full bg-white border border-black/10 p-8 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-[0.05] -rotate-12 group-hover:rotate-0 transition-transform duration-500">
                  <FileText size={200} />
                </div>

                <div className="space-y-6 relative z-10">
                  <div className="flex justify-between items-start">
                    <div className="w-16 h-16 bg-[#D32F2F] flex items-center justify-center text-white">
                      <Zap fill="currentColor" />
                    </div>
                    <span className="text-[10px] font-black text-black/80 text-right">
                      FILE NO: EUT-2026<br />EDITION: Q1
                    </span>
                  </div>

                  <h3 className="text-4xl font-[1000] tracking-tighter uppercase leading-none border-b-4 border-black pb-4 text-black">
                    THE EUT <br /> <span className="text-[#D32F2F]">PROCESS</span>
                  </h3>

                  <ul className="space-y-3 pt-4">
                    {["Browse Catering Packages", "Select Event Date & Time", "Submit Reservation Request", "Await Confirmation"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs font-black text-black italic">
                        <CheckCircle2 size={14} className="text-[#D32F2F]" /> {item}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-12">
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "85%" }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="h-full bg-[#FFD54F]"
                      />
                    </div>
                    <p className="text-[10px] font-black mt-2 uppercase tracking-widest text-black/80">Bookings Fulfilled: 85% Success Rate</p>
                  </div>
                </div>

                {/* Aesthetic "Stamp" */}
                <div className="mt-auto self-end border-4 border-[#D32F2F] text-[#D32F2F] p-2 rotate-[-15deg] font-black text-xl uppercase opacity-40">
                  Approved
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: CONTENT & FORM PREVIEW */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <span className="text-[#D32F2F] font-black tracking-[0.3em] text-xs uppercase flex items-center gap-2">
                <Lock size={14} /> How It Works
              </span>
              <h2 className="text-5xl md:text-7xl font-[1000] text-black tracking-tighter uppercase leading-none">
                GET YOUR <br /> <span className="text-[#D32F2F]">EVENT STARTED</span>
              </h2>
              <p className="text-lg font-black text-black italic max-w-lg">
                "We don't just serve food. We craft memories — from the first booking to the last bite."
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 bg-black text-white space-y-2">
                <h4 className="font-black text-xl italic tracking-tighter">01. CHOOSE A PACKAGE</h4>
                <p className="text-[10px] text-white/70 leading-relaxed uppercase font-bold">Browse indoor and outdoor catering packages that fit your event.</p>
              </div>
              <div className="p-6 bg-[#FFD54F] text-black space-y-2">
                <h4 className="font-black text-xl italic tracking-tighter">02. BOOK ONLINE</h4>
                <p className="text-[10px] text-black leading-relaxed uppercase font-[1000]">Fill in your event details and submit your reservation request.</p>
              </div>
            </div>

            <button
              onClick={() => window.location.href = '/book'}
              className="flex items-center gap-6 px-12 py-6 bg-black text-white font-black tracking-[0.3em] text-sm hover:bg-[#D32F2F] transition-all duration-300 shadow-[10px_10px_0px_0px_#FFD54F] hover:shadow-none hover:translate-x-1 hover:translate-y-1 group"
            >
              BOOK A RESERVATION <ArrowRight size={18} className="group-hover:animate-bounce" />
            </button>
          </div>

        </div>

      </div>
    </section>
  )
}
