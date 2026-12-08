"use client"

import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { CheckCircle2, TrendingUp, Users, ShieldCheck } from 'lucide-react'
import FloatingIngredients from './FloatingIngredients'

const features = [
  { title: "ONLINE RESERVATION",   description: "Book your catering service conveniently online. Submit event details and get confirmation fast.", icon: TrendingUp,   color: "#D32F2F", rotation: -2 },
  { title: "CUSTOM PACKAGES",      description: "Choose from curated catering packages tailored to your event size and budget.",                   icon: CheckCircle2, color: "#000000", rotation: 3  },
  { title: "SCHEDULE MANAGEMENT",  description: "View available dates in real-time and book your preferred slot without conflicts.",               icon: Users,        color: "#D32F2F", rotation: -1 },
  { title: "STATUS MONITORING",    description: "Track your reservation status from pending to confirmed right from the system.",                  icon: ShieldCheck,  color: "#FFD54F", rotation: 2  },
]

export default function BarkadaWhatWeOffer() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 50, damping: 20 })
  const xTitle = useTransform(smooth, [0, 1], [-120, 120])

  return (
    <section id="what-we-offer" ref={sectionRef} className="relative w-full py-16 sm:py-24 md:py-32 bg-[#F9F9F9] overflow-hidden">

      {/* Scrolling bg text */}
      <div className="absolute top-10 sm:top-20 left-0 w-full overflow-hidden pointer-events-none select-none">
        <motion.h2 style={{ x: xTitle }}
          className="text-[6rem] sm:text-[10rem] md:text-[16rem] font-[1000] text-black/[0.03] whitespace-nowrap leading-none uppercase">
          CATERING SERVICES CATERING SERVICES
        </motion.h2>
      </div>

      <div className="container mx-auto px-5 sm:px-6 md:px-12 relative z-20">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 md:mb-20 gap-6 sm:gap-8">
          <div className="space-y-3 sm:space-y-4 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }} transition={{ duration: 0.5 }}
              className="inline-block px-3 py-1 bg-[#D32F2F] text-white text-[10px] sm:text-xs font-black tracking-[0.3em] uppercase -skew-x-12"
            >
              Services &amp; Offerings
            </motion.div>
            {['WHAT WE', 'SERVE'].map((line, i) => (
              <motion.h2 key={line}
                initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: false }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                className={`block text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-[1000] tracking-tighter uppercase leading-[0.85] ${i === 1 ? 'text-[#D32F2F]' : 'text-black'}`}
              >
                {line}
              </motion.h2>
            ))}
          </div>

          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 0.5, y: 0 }}
            viewport={{ once: false }} transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xs text-[10px] font-black tracking-[0.3em] uppercase text-black"
          >
            Providing unforgettable catering experiences for every occasion.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8 lg:gap-10">
          {features.map((feature, idx) => (
            <motion.div key={feature.title}
              initial={{ opacity: 0, y: 50, rotate: feature.rotation * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: feature.rotation }}
              viewport={{ once: false, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: idx * 0.1 }}
              whileHover={{ scale: 1.04, rotate: 0, zIndex: 30, transition: { duration: 0.2 } }}
              className="group relative bg-[#FFFDF7] p-6 sm:p-8 md:p-10 shadow-[12px_12px_0px_rgba(0,0,0,0.03)] border border-black/5 flex flex-col items-start"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-14 h-7 bg-black/5 -rotate-2 group-hover:bg-[#FFD54F]/30 transition-colors" />

              <motion.div
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-6 sm:mb-8"
                style={{ backgroundColor: `${feature.color}10` }}
                whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
              >
                <feature.icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: feature.color }} />
              </motion.div>

              <h3 className="text-base sm:text-xl font-[1000] text-black mb-3 sm:mb-4 tracking-tighter leading-tight">{feature.title}</h3>
              <p className="text-sm sm:text-base text-black font-semibold leading-relaxed">{feature.description}</p>

              <span className="absolute bottom-4 right-5 sm:bottom-6 sm:right-8 text-5xl sm:text-6xl font-black text-black/10 italic group-hover:text-[#D32F2F] transition-colors duration-300">
                0{idx + 1}
              </span>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-16 md:mt-24 p-8 sm:p-10 md:p-12 bg-[#0A0A1A] text-white relative overflow-hidden group flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8"
        >
          <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-white/[0.03] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-[1000] tracking-tighter italic">READY TO PLAN YOUR EVENT?</h3>
            <p className="text-[10px] font-black uppercase tracking-widest text-white/70">We handle the food — you enjoy every moment.</p>
          </div>
          <motion.a href="#the-packages" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            className="w-full md:w-auto text-center px-8 sm:px-10 py-4 sm:py-5 bg-[#D32F2F] text-white font-black tracking-[0.2em] text-xs sm:text-sm hover:bg-[#FFD54F] hover:text-black transition-all duration-300 shadow-[6px_6px_0px_rgba(255,255,255,0.1)]">
            VIEW PACKAGES
          </motion.a>
        </motion.div>

      </div>

      <FloatingIngredients intensity="medium" opacity={0.08} />
    </section>
  )
}
