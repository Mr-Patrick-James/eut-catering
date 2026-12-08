"use client"

import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { CheckCircle2, TrendingUp, Users, ShieldCheck } from 'lucide-react'
import FloatingIngredients from './FloatingIngredients'

const features = [
  {
    title: "ONLINE RESERVATION",
    description: "Book your catering service conveniently online. Submit event details and get confirmation fast.",
    icon: TrendingUp,
    color: "#D32F2F",
    rotation: -2,
  },
  {
    title: "CUSTOM PACKAGES",
    description: "Choose from curated catering packages tailored to your event size and budget.",
    icon: CheckCircle2,
    color: "#000000",
    rotation: 3,
  },
  {
    title: "SCHEDULE MANAGEMENT",
    description: "View available dates in real-time and book your preferred slot without conflicts.",
    icon: Users,
    color: "#D32F2F",
    rotation: -1,
  },
  {
    title: "STATUS MONITORING",
    description: "Track your reservation status from pending to confirmed right from the system.",
    icon: ShieldCheck,
    color: "#FFD54F",
    rotation: 2,
  },
]

export default function BarkadaWhatWeOffer() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, { stiffness: 50, damping: 20 })
  const xTitle = useTransform(smooth, [0, 1], [-160, 160])

  return (
    <section
      id="what-we-offer"
      ref={sectionRef}
      className="relative w-full py-32 bg-[#F9F9F9] overflow-hidden"
    >
      {/* Scrolling background text */}
      <div className="absolute top-20 left-0 w-full overflow-hidden pointer-events-none select-none">
        <motion.h2
          style={{ x: xTitle }}
          className="text-[12rem] md:text-[20rem] font-[1000] text-black/[0.03] whitespace-nowrap leading-none uppercase"
        >
          CATERING SERVICES CATERING SERVICES CATERING
        </motion.h2>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20">

        {/* ── HEADER ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1 bg-[#D32F2F] text-white text-xs font-black tracking-[0.3em] uppercase transform -skew-x-12"
            >
              Services &amp; Offerings
            </motion.div>

            {['WHAT WE', 'SERVE'].map((line, i) => (
              <motion.h2
                key={line}
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                className={`block text-6xl md:text-8xl font-[1000] tracking-tighter uppercase leading-[0.85] ${i === 1 ? 'text-[#D32F2F]' : 'text-black'}`}
              >
                {line}
              </motion.h2>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.5, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xs text-[10px] font-black tracking-[0.3em] uppercase text-black"
          >
            Providing unforgettable catering experiences for every occasion.
          </motion.p>
        </div>

        {/* ── CARDS ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50, rotate: feature.rotation * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: feature.rotation }}
              viewport={{ once: false, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: idx * 0.1 }}
              whileHover={{ scale: 1.06, rotate: 0, zIndex: 30, transition: { duration: 0.2 } }}
              className="group relative bg-[#FFFDF7] p-10 shadow-[20px_20px_0px_rgba(0,0,0,0.03)] border border-black/5 flex flex-col items-start transition-shadow duration-300"
            >
              {/* Tape */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 bg-black/5 backdrop-blur-sm -rotate-2 group-hover:bg-[#FFD54F]/30 transition-colors" />

              {/* Icon */}
              <motion.div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-8"
                style={{ backgroundColor: `${feature.color}10` }}
                whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
              >
                <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
              </motion.div>

              <h3 className="text-xl font-[1000] text-black mb-4 tracking-tighter leading-tight">
                {feature.title}
              </h3>

              <p className="text-black font-black leading-relaxed">
                {feature.description}
              </p>

              <span className="absolute bottom-6 right-8 text-6xl font-black text-black/10 italic group-hover:text-[#D32F2F] transition-colors duration-300">
                0{idx + 1}
              </span>
            </motion.div>
          ))}
        </div>

        {/* ── CTA BANNER ── */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 p-12 bg-[#0A0A1A] text-white relative overflow-hidden group flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.03] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-[1000] tracking-tighter italic">READY TO PLAN YOUR EVENT?</h3>
            <p className="text-[10px] font-black uppercase tracking-widest text-white/70">We handle the food — you enjoy every moment.</p>
          </div>

          <motion.a
            href="#the-packages"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-5 bg-[#D32F2F] text-white font-black tracking-[0.2em] text-sm hover:bg-[#FFD54F] hover:text-black transition-all duration-300 shadow-[8px_8px_0px_rgba(255,255,255,0.1)] inline-block"
          >
            VIEW PACKAGES
          </motion.a>
        </motion.div>

      </div>

      <FloatingIngredients intensity="medium" opacity={0.08} />
    </section>
  )
}
