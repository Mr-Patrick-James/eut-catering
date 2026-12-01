"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, MapPin, Phone, Mail, CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import FloatingIngredients from '@/components/barkada/sections/FloatingIngredients'

export default function FranchiseInquiry() {
  const [formStep, setFormStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white border-4 border-black p-12 text-center shadow-[16px_16px_0px_0px_#000]"
        >
          <div className="w-20 h-20 bg-[#FFD54F] border-4 border-black rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={40} className="text-black" />
          </div>
          <h2 className="text-4xl font-[1000] text-black tracking-tighter uppercase mb-4 italic">APPLICATION SENT!</h2>
          <p className="text-black/80 font-bold mb-8">
            Thank you for your interest! Our franchise development team will review your application and contact you within 48 hours for a discovery call.
          </p>
          <Link href="/#franchise-now" className="inline-block px-10 py-5 bg-black text-white font-black tracking-[0.2em] text-xs uppercase hover:bg-[#D32F2F] transition-all">
            BACK TO HOME
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFDFD] pt-32 pb-24 px-6 relative overflow-hidden">
      <FloatingIngredients intensity="medium" opacity={0.08} />
      {/* BACKGROUND DECO */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:30px_30px]" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <Link href="/#what-we-offer" className="inline-flex items-center gap-2 text-black/60 hover:text-black font-black text-[10px] tracking-widest uppercase mb-12 transition-colors group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Franchise
        </Link>

        <div className="flex flex-col lg:flex-row gap-16">

          {/* LEFT SIDE: HEADER & INFO */}
          <div className="lg:w-1/3 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="inline-block px-3 py-1 bg-black text-white text-[10px] font-black tracking-[0.3em] uppercase mb-4">
                Step 01: Application
              </span>
              <h1 className="text-6xl md:text-7xl font-[1000] text-black tracking-tighter uppercase leading-[0.8] mb-6">
                START YOUR <br />
                <span className="text-[#D32F2F]">JOURNEY</span>
              </h1>
              <p className="text-black font-black leading-relaxed">
                Complete the form to receive our 2026 Franchise Information Kit and schedule a preliminary discovery call with our expansion team.
              </p>
            </motion.div>

            <div className="space-y-6 pt-8 border-t-2 border-black/5">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-[#FFD54F] border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000] group-hover:shadow-none transition-all">
                  <Mail size={18} className="text-black" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-black/40">Email Us</p>
                  <p className="font-bold text-black">franchise@barkadapizza.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-[#D32F2F] border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000] group-hover:shadow-none transition-all">
                  <Phone size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-black/40">Direct Line</p>
                  <p className="font-bold text-black">+63 917 123 4567</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: THE FORM */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:w-2/3 bg-white border-4 border-black shadow-[16px_16px_0px_0px_#000] p-8 md:p-12"
          >
            <form className="space-y-8" onSubmit={handleSubmit}>

              {/* SECTION 1: PERSONAL INFO */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="JUAN DELA CRUZ"
                    className="w-full border-b-2 border-black py-3 focus:outline-none focus:border-[#D32F2F] font-bold text-lg text-black placeholder:text-black/50 uppercase"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="JUAN@EXAMPLE.COM"
                    className="w-full border-b-2 border-black py-3 focus:outline-none focus:border-[#D32F2F] font-bold text-lg text-black placeholder:text-black/50 uppercase"
                  />
                </div>
              </div>

              {/* SECTION 2: BUSINESS INFO */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Target Location (City/Area)</label>
                  <div className="relative">
                    <MapPin className="absolute left-0 top-3.5 text-black/60" size={18} />
                    <input
                      type="text"
                      required
                      placeholder="E.G. MAKATI CITY"
                      className="w-full border-b-2 border-black py-3 pl-8 focus:outline-none focus:border-[#D32F2F] font-bold text-lg text-black placeholder:text-black/10 uppercase"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Preferred Model</label>
                  <select className="w-full border-b-2 border-black py-3 bg-transparent focus:outline-none focus:border-[#D32F2F] font-bold text-lg text-black uppercase appearance-none cursor-pointer">
                    <option>Select a Model</option>
                    <option>KIOSK (4-6 SQM)</option>
                    <option>IN-LINE (15-30 SQM)</option>
                    <option>FULL STORE (50+ SQM)</option>
                  </select>
                </div>
              </div>

              {/* SECTION 3: MESSAGE */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Why do you want to join the Barkada?</label>
                <textarea
                  rows={4}
                  required
                  placeholder="TELL US ABOUT YOUR BUSINESS EXPERIENCE..."
                  className="w-full border-2 border-black p-4 focus:outline-none focus:bg-gray-50 font-bold text-md text-black placeholder:text-black/10 uppercase"
                />
              </div>

              {/* DISCLAIMER */}
              <div className="p-4 bg-gray-50 border-l-4 border-[#FFD54F]">
                <p className="text-[10px] font-bold text-black/80 leading-tight uppercase">
                  By submitting this form, you agree to our privacy policy and consent to being contacted by our franchise development team regarding partnership opportunities.
                </p>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="group w-full md:w-auto px-12 py-6 bg-[#D32F2F] text-white font-black tracking-[0.3em] text-sm flex items-center justify-center gap-4 hover:bg-black transition-all duration-300 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
              >
                SUBMIT APPLICATION <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

            </form>
          </motion.div>
        </div>

        {/* TRUST SIGNALS */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Quick Response", val: "Within 48hrs" },
            { label: "On-Boarding", val: "Full Support" },
            { label: "Territory", val: "Protected" },
            { label: "Slots 2026", val: "Limited" },
          ].map((stat, i) => (
            <div key={i} className="text-center border-r-2 border-black last:border-0">
              <p className="text-[10px] font-black uppercase text-black/70 tracking-widest">{stat.label}</p>
              <p className="text-xl font-[1000] text-black uppercase italic">{stat.val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
