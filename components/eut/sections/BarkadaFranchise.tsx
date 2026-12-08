"use client"

import React, { useEffect, useState } from 'react'
import { motion, Variants } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import type { Package } from '@/lib/supabase'

// Per-package accent styles keyed by name
const ACCENT: Record<string, { accentBg: string; capacityBg: string; btnBg: string; tierColor: string; shadow: string }> = {
  'Wedding Cater Package':   { accentBg: 'bg-[#D32F2F]', capacityBg: 'bg-[#D32F2F] text-white', btnBg: 'bg-[#D32F2F] hover:bg-black', tierColor: 'text-[#D32F2F]', shadow: 'hover:shadow-[8px_8px_0px_0px_#D32F2F]' },
  'Debut Cater Package':     { accentBg: 'bg-[#FFD54F]', capacityBg: 'bg-black text-white',       btnBg: 'bg-black hover:bg-[#D32F2F]', tierColor: 'text-[#D32F2F]', shadow: 'hover:shadow-[8px_8px_0px_0px_#FFD54F]' },
  'Birthday Cater Package':  { accentBg: 'bg-[#D32F2F]', capacityBg: 'bg-[#D32F2F] text-white', btnBg: 'bg-[#D32F2F] hover:bg-black', tierColor: 'text-[#D32F2F]', shadow: 'hover:shadow-[8px_8px_0px_0px_#D32F2F]' },
  'Corporate Cater Package': { accentBg: 'bg-black',      capacityBg: 'bg-black text-white',       btnBg: 'bg-black hover:bg-[#D32F2F]', tierColor: 'text-black/40',  shadow: 'hover:shadow-[8px_8px_0px_0px_#FFD54F]' },
}
const DEFAULT_ACCENT = { accentBg: 'bg-black', capacityBg: 'bg-black text-white', btnBg: 'bg-black hover:bg-[#D32F2F]', tierColor: 'text-black/40', shadow: 'hover:shadow-[8px_8px_0px_0px_#000]' }



const steps = [
  { title: "Browse Packages",     desc: "Explore our four tiers and choose the one that fits your event size and style." },
  { title: "Submit Request",      desc: "Fill in your event details, preferred date, and selected package online." },
  { title: "Await Confirmation",  desc: "Our team reviews your request and confirms availability within 24 hours." },
  { title: "Pay & Secure",        desc: "Pay the down payment at EUT Catering to lock in your slot." },
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: "easeOut", delay: i * 0.1 },
  }),
}

export default function BarkadaFranchise() {
  const [packages, setPackages] = useState<Package[]>([])

  useEffect(() => {
    supabase
      .from('packages')
      .select('*')
      .eq('status', 'Available')
      .order('sort_order')
      .then(({ data }) => { if (data) setPackages(data) })
  }, [])

  return (
    <section id="the-packages" className="relative w-full bg-white overflow-hidden py-24">
      <div className="container mx-auto px-6 md:px-12">

        {/* ── HEADER ── */}
        <motion.div className="flex flex-col items-center text-center mb-16"
          initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-80px" }}>
          <motion.span variants={fadeUp} custom={0}
            className="inline-block px-5 py-1.5 bg-black text-white text-[11px] font-black tracking-[0.3em] uppercase mb-6">
            OUR PACKAGES
          </motion.span>
          <motion.h2 variants={fadeUp} custom={1}
            className="text-6xl md:text-[8rem] font-[1000] tracking-tighter leading-[0.85] uppercase">
            <span className="text-black">PICK YOUR</span><br />
            <span className="text-[#D32F2F]">CELEBRATION</span>
          </motion.h2>
        </motion.div>

        {/* ── COLLAGE GRID ── */}
        <motion.div
          className="hidden lg:grid grid-cols-12 gap-3 mb-24 max-w-5xl mx-auto"
          style={{ gridTemplateRows: '280px 280px 180px' }}
          initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-60px" }}>
          {packages.slice(0, 5).map((pkg, i) => {
            const a = ACCENT[pkg.name] ?? DEFAULT_ACCENT
            const inclusions = pkg.includes ?? []
            const imgSrc = pkg.image_url ?? '/eut/assets/eut-pkg-intimate.jpg'

            // Layout:
            // i=0 → big hero left   (col 1–8,  row 1–2)
            // i=1 → small top-right (col 9–13, row 1)
            // i=2 → small bot-right (col 9–13, row 2)
            // i=3 → narrow bottom   (col 1–5,  row 3)
            // i=4 → wide bottom     (col 5–13, row 3)
            const gridStyle: React.CSSProperties =
              i === 0 ? { gridColumn: '1 / 9',  gridRow: '1 / 3' } :
              i === 1 ? { gridColumn: '9 / 13', gridRow: '1 / 2' } :
              i === 2 ? { gridColumn: '9 / 13', gridRow: '2 / 3' } :
              i === 3 ? { gridColumn: '1 / 6',  gridRow: '3 / 4' } :
                        { gridColumn: '6 / 13', gridRow: '3 / 4' }

            const isHero   = i === 0
            const isBanner = i === 4
            const imgH     = isHero ? 200 : isBanner ? 80 : 140

            return (
              <motion.div key={pkg.id} variants={fadeUp} custom={i}
                style={gridStyle}
                className="flex flex-col border-2 border-black bg-white overflow-hidden shadow-[6px_6px_0px_0px_#000] hover:shadow-[8px_8px_0px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-300 group">

                {/* ── Image strip ── */}
                <div className="relative shrink-0 overflow-hidden" style={{ height: imgH }}>
                  <img src={imgSrc} alt={pkg.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {/* Accent bar at bottom of image */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 ${a.accentBg}`} />
                  {/* Tier badge */}
                  {pkg.tier && (
                    <span className={`absolute top-2 left-2 px-2 py-0.5 text-[8px] font-black tracking-[0.3em] uppercase ${a.accentBg} ${a.capacityBg.includes('text-white') ? 'text-white' : 'text-black'}`}>
                      {pkg.tier}
                    </span>
                  )}
                </div>

                {/* ── Text content ── */}
                {isBanner ? (
                  // Wide banner: horizontal layout
                  <div className="flex flex-row items-center justify-between flex-1 px-6 py-4 gap-6">
                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="text-2xl font-[1000] italic tracking-tighter text-black leading-none">
                        {pkg.name.replace(' Cater Package', '')}
                        <span className="text-black/30"> Cater</span>
                      </h3>
                      <span className={`inline-block self-start px-2 py-0.5 text-[8px] font-black tracking-widest uppercase ${a.capacityBg}`}>
                        {pkg.capacity}
                      </span>
                      {pkg.ideal_for && (
                        <p className="text-[10px] font-semibold text-black/40 uppercase tracking-widest mt-0.5">{pkg.ideal_for}</p>
                      )}
                    </div>
                    <ul className="hidden md:flex flex-col gap-1 flex-1">
                      {inclusions.slice(0, 3).map(item => (
                        <li key={item} className="flex items-center gap-1.5 text-xs text-black/60">
                          <Check size={9} className="text-[#D32F2F] shrink-0" strokeWidth={3} />{item}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/franchise?packageId=${pkg.id}`}
                      className={`shrink-0 flex items-center gap-2 px-6 py-2.5 text-white text-[10px] font-black tracking-[0.2em] uppercase transition-colors duration-200 ${a.btnBg}`}>
                      BOOK NOW <ArrowRight size={11} />
                    </Link>
                  </div>
                ) : (
                  // Card: vertical layout
                  <div className="flex flex-col flex-1 p-4 gap-2 min-h-0">
                    <div>
                      <h3 className={`font-[1000] italic tracking-tighter text-black leading-none ${isHero ? 'text-3xl' : 'text-xl'}`}>
                        {pkg.name.replace(' Cater Package', '')}
                        <span className="text-black/30"> Cater</span>
                      </h3>
                      <span className={`inline-block mt-1 px-2 py-0.5 text-[8px] font-black tracking-widest uppercase ${a.capacityBg}`}>
                        {pkg.capacity}
                      </span>
                    </div>
                    {pkg.ideal_for && (
                      <p className="text-[9px] font-semibold text-black/40 uppercase tracking-widest">{pkg.ideal_for}</p>
                    )}
                    <ul className="space-y-1 flex-1 overflow-hidden">
                      {inclusions.slice(0, isHero ? 5 : 2).map(item => (
                        <li key={item} className="flex items-start gap-1.5 text-xs text-black/60 leading-snug">
                          <Check size={9} className="text-[#D32F2F] shrink-0 mt-0.5" strokeWidth={3} />{item}
                        </li>
                      ))}
                      {inclusions.length > (isHero ? 5 : 2) && (
                        <li className="text-[9px] font-black text-black/30 uppercase tracking-widest">
                          +{inclusions.length - (isHero ? 5 : 2)} more
                        </li>
                      )}
                    </ul>
                    <Link href={`/franchise?packageId=${pkg.id}`}
                      className={`mt-auto flex items-center justify-center gap-2 py-2 w-full text-white text-[9px] font-black tracking-[0.2em] uppercase transition-colors duration-200 ${a.btnBg}`}>
                      BOOK NOW <ArrowRight size={11} />
                    </Link>
                  </div>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* ── COLLAGE GRID — mobile single column ── */}
        <motion.div
          className="grid lg:hidden grid-cols-1 gap-4 mb-24"
          initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-60px" }}>
          {packages.slice(0, 5).map((pkg, i) => {
            const a = ACCENT[pkg.name] ?? DEFAULT_ACCENT
            const inclusions = pkg.includes ?? []
            const imgSrc = pkg.image_url ?? '/eut/assets/eut-pkg-intimate.jpg'
            return (
              <motion.div key={pkg.id} variants={fadeUp} custom={i}
                className="flex flex-col border-2 border-black bg-white overflow-hidden shadow-[6px_6px_0px_0px_#000] hover:shadow-[8px_8px_0px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-300 group">
                <div className="relative shrink-0 overflow-hidden" style={{ height: 160 }}>
                  <img src={imgSrc} alt={pkg.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className={`absolute bottom-0 left-0 right-0 h-1 ${a.accentBg}`} />
                  {pkg.tier && (
                    <span className={`absolute top-2 left-2 px-2 py-0.5 text-[8px] font-black tracking-[0.3em] uppercase ${a.accentBg} ${a.capacityBg.includes('text-white') ? 'text-white' : 'text-black'}`}>
                      {pkg.tier}
                    </span>
                  )}
                </div>
                <div className="flex flex-col flex-1 p-4 gap-2">
                  <div>
                    <h3 className="text-xl font-[1000] italic tracking-tighter text-black leading-none">
                      {pkg.name.replace(' Cater Package', '')}
                      <span className="text-black/30"> Cater</span>
                    </h3>
                    <span className={`inline-block mt-1 px-2 py-0.5 text-[8px] font-black tracking-widest uppercase ${a.capacityBg}`}>
                      {pkg.capacity}
                    </span>
                  </div>
                  {pkg.ideal_for && (
                    <p className="text-[9px] font-semibold text-black/40 uppercase tracking-widest">{pkg.ideal_for}</p>
                  )}
                  <ul className="space-y-1 flex-1">
                    {inclusions.slice(0, 3).map(item => (
                      <li key={item} className="flex items-start gap-1.5 text-xs text-black/60 leading-snug">
                        <Check size={9} className="text-[#D32F2F] shrink-0 mt-0.5" strokeWidth={3} />{item}
                      </li>
                    ))}
                    {inclusions.length > 3 && (
                      <li className="text-[9px] font-black text-black/30 uppercase tracking-widest">
                        +{inclusions.length - 3} more
                      </li>
                    )}
                  </ul>
                  <Link href={`/franchise?packageId=${pkg.id}`}
                    className={`mt-auto flex items-center justify-center gap-2 py-2 w-full text-white text-[9px] font-black tracking-[0.2em] uppercase transition-colors duration-200 ${a.btnBg}`}>
                    BOOK NOW <ArrowRight size={11} />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* ── STEPS TIMELINE ── */}
        <motion.div className="mb-24" initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-60px" }}>
          <motion.h3 variants={fadeUp} custom={0}
            className="text-4xl md:text-5xl font-[1000] tracking-tighter uppercase italic text-center mb-16 text-black">
            Simple <span className="text-[#D32F2F]">Steps</span> to Book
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
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-60px" }}
          variants={fadeUp} custom={0} className="relative group">
          <div className="absolute inset-0 bg-[#FFD54F] translate-x-3 translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
          <div className="relative bg-black text-white px-10 py-16 md:px-20 flex flex-col md:flex-row items-center justify-between gap-8 border-2 border-black">
            <div className="text-center md:text-left space-y-2">
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-white/40">Limited Slots Available</span>
              <h3 className="text-4xl md:text-6xl font-[1000] tracking-tighter uppercase italic leading-none">
                SECURE YOUR <span className="text-[#FFD54F]">DATE</span>
              </h3>
              <p className="text-xs font-black tracking-widest uppercase text-white/40">Book early — slots fill up fast.</p>
            </div>
            <Link href="/franchise"
              className="shrink-0 flex items-center gap-3 px-10 py-5 bg-[#D32F2F] text-white font-black tracking-[0.25em] text-sm uppercase hover:bg-white hover:text-black transition-all duration-300 shadow-[6px_6px_0px_0px_rgba(255,213,79,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
              BOOK YOUR EVENT NOW <ArrowRight size={15} />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
