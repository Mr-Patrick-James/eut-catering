"use client"

import React from 'react'
import { motion, Variants } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const packages = [
  {
    id: "intimate",
    name: "INTIMATE",
    tier: "STARTER TIER",
    tagline: "Small moments, big memories.",
    capacity: "Up to 50 pax",
    bg: "bg-white",
    accentBg: "bg-[#FFD54F]",
    accentText: "text-black",
    capacityBg: "bg-black text-white",
    btnBg: "bg-black hover:bg-[#D32F2F]",
    tierColor: "text-[#D32F2F]",
    shadow: "hover:shadow-[8px_8px_0px_0px_#000]",
    col: "md:col-span-1",
  },
  {
    id: "social",
    name: "SOCIAL",
    tier: "MID TIER",
    tagline: "Gather your circle, we'll handle the rest.",
    capacity: "Up to 150 pax",
    bg: "bg-[#FFF5F5]",
    accentBg: "bg-[#D32F2F]",
    accentText: "text-white",
    capacityBg: "bg-[#D32F2F] text-white",
    btnBg: "bg-[#D32F2F] hover:bg-black",
    tierColor: "text-[#D32F2F]",
    shadow: "hover:shadow-[8px_8px_0px_0px_#D32F2F]",
    col: "md:col-span-2",
  },
  {
    id: "grand",
    name: "GRAND",
    tier: "PREMIUM TIER",
    tagline: "Full-scale catering for your biggest day.",
    capacity: "150 – 300 pax",
    bg: "bg-[#F9F9F9]",
    accentBg: "bg-black",
    accentText: "text-white",
    capacityBg: "bg-black text-white",
    btnBg: "bg-black hover:bg-[#D32F2F]",
    tierColor: "text-black/40",
    shadow: "hover:shadow-[8px_8px_0px_0px_#D32F2F]",
    col: "md:col-span-2",
  },
  {
    id: "corporate",
    name: "CORPORATE",
    tier: "ENTERPRISE TIER",
    tagline: "Professional service, flawless execution.",
    capacity: "300+ pax",
    bg: "bg-[#F5F5F5]",
    accentBg: "bg-black",
    accentText: "text-white",
    capacityBg: "bg-black text-white",
    btnBg: "bg-black hover:bg-[#D32F2F]",
    tierColor: "text-black/40",
    shadow: "hover:shadow-[8px_8px_0px_0px_#FFD54F]",
    col: "md:col-span-1",
  },
]

const steps = [
  { title: "Browse Packages", desc: "Explore our four tiers and choose the one that fits your event size and style." },
  { title: "Submit Request", desc: "Fill in your event details, preferred date, and selected package online." },
  { title: "Await Confirmation", desc: "Our team reviews your request and confirms availability within 24 hours." },
  { title: "Pay & Secure", desc: "Pay the down payment at EUT Catering to lock in your slot." },
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: "easeOut", delay: i * 0.1 },
  }),
}

export default function BarkadaFranchise() {
  return (
    <section
      id="the-packages"
      className="relative w-full bg-white overflow-hidden py-24"
    >
      <div className="container mx-auto px-6 md:px-12">

        {/* ── HEADER ── */}
        <motion.div
          className="flex flex-col items-center text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.span
            variants={fadeUp}
            custom={0}
            className="inline-block px-5 py-1.5 bg-black text-white text-[11px] font-black tracking-[0.3em] uppercase mb-6"
          >
            OUR PACKAGES
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="text-6xl md:text-[8rem] font-[1000] tracking-tighter leading-[0.85] uppercase"
          >
            <span className="text-black">PICK YOUR</span><br />
            <span className="text-[#D32F2F]">CELEBRATION</span>
          </motion.h2>
        </motion.div>

        {/* ── BENTO GRID ── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {/* Intimate — col 1 */}
          <motion.div
            variants={fadeUp}
            custom={0}
            className={`relative flex flex-col border-2 border-black ${packages[0].bg} ${packages[0].shadow} transition-all duration-300 cursor-pointer overflow-hidden ${packages[0].col}`}
          >
            <div className={`h-3 w-full ${packages[0].accentBg}`} />
            <div className="flex flex-col flex-1 p-8 gap-4">
              <span className={`text-[10px] font-black tracking-[0.3em] uppercase ${packages[0].tierColor}`}>{packages[0].tier}</span>
              <h3 className="text-5xl font-black italic tracking-tighter text-black leading-none">{packages[0].name}</h3>
              <span className={`inline-block self-start px-3 py-1 text-[10px] font-black tracking-widest uppercase ${packages[0].capacityBg}`}>{packages[0].capacity}</span>
              <p className="text-sm font-semibold text-black/50 leading-relaxed flex-1">{packages[0].tagline}</p>
              <Link href="/franchise" className={`flex items-center justify-center gap-2 h-11 w-full text-white text-[10px] font-black tracking-[0.25em] uppercase transition-colors duration-200 ${packages[0].btnBg}`}>
                BOOK NOW <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>

          {/* Social — col 2 */}
          <motion.div
            variants={fadeUp}
            custom={1}
            className={`relative flex flex-col border-2 border-black ${packages[1].bg} ${packages[1].shadow} transition-all duration-300 cursor-pointer overflow-hidden ${packages[1].col}`}
          >
            <div className={`h-3 w-full ${packages[1].accentBg}`} />
            <div className="flex flex-col flex-1 p-8 gap-4">
              <span className={`text-[10px] font-black tracking-[0.3em] uppercase ${packages[1].tierColor}`}>{packages[1].tier}</span>
              <h3 className="text-5xl font-black italic tracking-tighter text-black leading-none">{packages[1].name}</h3>
              <span className={`inline-block self-start px-3 py-1 text-[10px] font-black tracking-widest uppercase ${packages[1].capacityBg}`}>{packages[1].capacity}</span>
              <p className="text-sm font-semibold text-black/50 leading-relaxed flex-1">{packages[1].tagline}</p>
              <Link href="/franchise" className={`flex items-center justify-center gap-2 h-11 w-full text-white text-[10px] font-black tracking-[0.25em] uppercase transition-colors duration-200 ${packages[1].btnBg}`}>
                BOOK NOW <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>

          {/* Grand — col span 2 */}
          <motion.div
            variants={fadeUp}
            custom={2}
            className={`relative flex flex-col border-2 border-black ${packages[2].bg} ${packages[2].shadow} transition-all duration-300 cursor-pointer overflow-hidden ${packages[2].col}`}
          >
            <div className={`h-3 w-full ${packages[2].accentBg}`} />
            <div className="flex flex-col flex-1 p-8 gap-4">
              <span className={`text-[10px] font-black tracking-[0.3em] uppercase ${packages[2].tierColor}`}>{packages[2].tier}</span>
              <h3 className="text-6xl md:text-7xl font-black italic tracking-tighter text-black leading-none">{packages[2].name}</h3>
              <span className={`inline-block self-start px-3 py-1 text-[10px] font-black tracking-widest uppercase ${packages[2].capacityBg}`}>{packages[2].capacity}</span>
              <p className="text-sm font-semibold text-black/50 leading-relaxed flex-1">{packages[2].tagline}</p>
              <Link href="/franchise" className={`flex items-center justify-center gap-2 h-11 w-full text-white text-[10px] font-black tracking-[0.25em] uppercase transition-colors duration-200 ${packages[2].btnBg}`}>
                BOOK NOW <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>

          {/* Corporate — col 1 */}
          <motion.div
            variants={fadeUp}
            custom={3}
            className={`relative flex flex-col border-2 border-black ${packages[3].bg} ${packages[3].shadow} transition-all duration-300 cursor-pointer overflow-hidden ${packages[3].col}`}
          >
            <div className={`h-3 w-full ${packages[3].accentBg}`} />
            <div className="flex flex-col flex-1 p-8 gap-4">
              <span className={`text-[10px] font-black tracking-[0.3em] uppercase ${packages[3].tierColor}`}>{packages[3].tier}</span>
              <h3 className="text-5xl font-black italic tracking-tighter text-black leading-none">{packages[3].name}</h3>
              <span className={`inline-block self-start px-3 py-1 text-[10px] font-black tracking-widest uppercase ${packages[3].capacityBg}`}>{packages[3].capacity}</span>
              <p className="text-sm font-semibold text-black/50 leading-relaxed flex-1">{packages[3].tagline}</p>
              <Link href="/franchise" className={`flex items-center justify-center gap-2 h-11 w-full text-white text-[10px] font-black tracking-[0.25em] uppercase transition-colors duration-200 ${packages[3].btnBg}`}>
                BOOK NOW <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* ── STEPS TIMELINE ── */}
        <motion.div
          className="mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.h3
            variants={fadeUp}
            custom={0}
            className="text-4xl md:text-5xl font-[1000] tracking-tighter uppercase italic text-center mb-16"
            style={{ color: '#000000' }}
          >
            Simple <span style={{ color: '#D32F2F' }}>Steps</span> to Book
          </motion.h3>

          {/* Desktop */}
          <div className="hidden md:block relative">
            <div className="absolute top-[22px] left-0 right-0 h-[3px] bg-[#D32F2F] z-0" />
            <div className="relative z-10 grid grid-cols-4 gap-6">
              {steps.map((step, i) => (
                <motion.div key={i} variants={fadeUp} custom={i + 1} className="flex flex-col items-center text-center">
                  <div className="w-11 h-11 bg-[#D32F2F] flex items-center justify-center text-white font-black text-sm mb-5 rotate-45 shadow-[3px_3px_0px_0px_#000] flex-shrink-0">
                    <span className="-rotate-45">{i + 1}</span>
                  </div>
                  <h4 className="text-sm font-black uppercase tracking-tight text-black mb-2">{step.title}</h4>
                  <p className="text-xs font-semibold text-black/50 leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile */}
          <div className="flex flex-col gap-0 md:hidden">
            {steps.map((step, i) => (
              <motion.div key={i} variants={fadeUp} custom={i + 1} className="flex gap-5 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#D32F2F] flex items-center justify-center text-white font-black text-sm rotate-45 shadow-[2px_2px_0px_0px_#000] flex-shrink-0">
                    <span className="-rotate-45">{i + 1}</span>
                  </div>
                  {i < steps.length - 1 && <div className="w-[3px] flex-1 bg-[#D32F2F] min-h-[48px] my-1" />}
                </div>
                <div className="pb-10">
                  <h4 className="text-sm font-black uppercase tracking-tight text-black mb-1">{step.title}</h4>
                  <p className="text-xs font-semibold text-black/50 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── CTA ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          custom={0}
          className="relative group"
        >
          <div className="absolute inset-0 bg-[#FFD54F] translate-x-3 translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
          <div className="relative bg-black text-white px-10 py-16 md:px-20 flex flex-col md:flex-row items-center justify-between gap-8 border-2 border-black">
            <div className="text-center md:text-left space-y-2">
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-white/40">Limited Slots Available</span>
              <h3 className="text-4xl md:text-6xl font-[1000] tracking-tighter uppercase italic leading-none">
                SECURE YOUR <span className="text-[#FFD54F]">DATE</span>
              </h3>
              <p className="text-xs font-black tracking-widest uppercase text-white/40">Book early — slots fill up fast.</p>
            </div>
            <Link
              href="/franchise"
              className="shrink-0 flex items-center gap-3 px-10 py-5 bg-[#D32F2F] text-white font-black tracking-[0.25em] text-sm uppercase hover:bg-white hover:text-black transition-all duration-300 shadow-[6px_6px_0px_0px_rgba(255,213,79,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
            >
              BOOK YOUR EVENT NOW <ArrowRight size={15} />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
