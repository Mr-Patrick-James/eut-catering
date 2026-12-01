"use client"

export const dynamic = 'force-dynamic'

import React, { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CalendarCheck, HeartHandshake, Users2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const craftSteps = [
  {
    title: "THE PERFECT SETUP",
    subtitle: "Every Venue, Every Detail",
    desc: "Before the first guest arrives, our team is already there — arranging tables, dressing linens, placing centerpieces, and walking the floor so nothing is out of place. We treat every venue like it's our own stage, because your event deserves a flawless opening act.",
    icon: CalendarCheck,
    img: "/eut/assets/eut-about1.jpg",
    accentColor: "#FFD54F",
  },
  {
    title: "MADE WITH HEART",
    subtitle: "Handcrafted Food, Every Time",
    desc: "Our kitchen team prepares each dish with intention — sourcing fresh ingredients, following time-tested recipes, and finishing every plate with care. We don't cut corners when it comes to flavor, because we know that the food is what your guests will remember long after the event ends.",
    icon: HeartHandshake,
    img: "/eut/assets/eut-about2.jpg",
    accentColor: "#D32F2F",
  },
  {
    title: "EVERY GUEST MATTERS",
    subtitle: "Warm, Personalized Service",
    desc: "We see every guest as an individual, not a seat number. Our service staff is trained to be attentive, friendly, and proactive — anticipating needs before they are voiced. From dietary accommodations to a warm smile at the buffet line, we make each person feel genuinely welcome.",
    icon: Users2,
    img: "/eut/assets/eut-process1.jpg",
    accentColor: "#000000",
  },
]

export default function OurCraftPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })
  const watermarkY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  return (
    <div ref={containerRef} className="bg-[#FDFDFD] min-h-screen relative overflow-hidden">

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-black">

        {/* Parallax watermark */}
        <motion.div
          style={{ y: watermarkY }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
        >
          <span
            className="text-[22vw] font-black tracking-tighter leading-none uppercase"
            style={{
              color: "transparent",
              WebkitTextStroke: "2px rgba(255,255,255,0.08)",
            }}
          >
            EUT
          </span>
        </motion.div>

        {/* Back link */}
        <div className="absolute top-10 left-10 z-20">
          <Link
            href="/#who-are-we"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white font-black text-[10px] tracking-widest uppercase transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back home
          </Link>
        </div>

        {/* Hero text */}
        <div className="relative z-10 text-center px-6">
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1 bg-[#FFD54F] text-black text-xs font-black tracking-[0.5em] uppercase mb-6"
          >
            EST. 2024
          </motion.span>

          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-6xl md:text-[9rem] font-black text-white tracking-tighter uppercase leading-none"
          >
            OUR <span className="text-[#D32F2F]">EXPERIENCE</span>
            <br />
            <span className="text-5xl md:text-7xl text-white/90">CRAFT</span>
          </motion.h1>
        </div>
      </section>

      {/* ── STORY SECTIONS ──────────────────────────────────────── */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="max-w-5xl mx-auto space-y-32">
          {craftSteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={`flex flex-col ${
                idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } gap-12 items-center`}
            >
              {/* Image with offset-shadow treatment */}
              <div className="w-full md:w-1/2 relative group">
                {/* Coloured shadow layer */}
                <div
                  className="absolute inset-0 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"
                  style={{ backgroundColor: step.accentColor + "33", border: "2px solid black" }}
                />
                {/* Main image frame */}
                <div className="relative aspect-square border-2 border-black overflow-hidden bg-gray-100">
                  <Image
                    src={step.img}
                    alt={step.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                {/* Icon badge */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-white border-2 border-black flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-300">
                  <step.icon size={32} className="text-black" />
                </div>
              </div>

              {/* Text */}
              <div className="w-full md:w-1/2 space-y-6">
                {/* Accent number tag */}
                <span
                  className="text-sm font-black tracking-[0.3em] uppercase"
                  style={{ color: step.accentColor === "#000000" ? "#000" : step.accentColor }}
                >
                  Part 0{idx + 1}
                </span>

                <h2 className="text-4xl md:text-6xl font-black text-black tracking-tighter uppercase leading-none">
                  {step.title}
                </h2>

                <h3 className="text-xl font-bold italic text-black/40">
                  {step.subtitle}
                </h3>

                <p className="text-lg text-black/70 leading-relaxed font-medium">
                  {step.desc}
                </p>

                <div
                  className="w-20 h-1"
                  style={{ backgroundColor: step.accentColor === "#000000" ? "#000" : step.accentColor }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── MANIFESTO QUOTE ─────────────────────────────────────── */}
      <section className="bg-[#D32F2F] py-32 relative overflow-hidden">
        {/* Decorative watermark */}
        <div
          className="absolute -bottom-8 right-0 text-[18vw] font-black tracking-tighter uppercase leading-none pointer-events-none select-none"
          style={{
            color: "transparent",
            WebkitTextStroke: "2px rgba(255,255,255,0.08)",
          }}
          aria-hidden="true"
        >
          EUT
        </div>

        <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-black italic text-white leading-tight"
          >
            "Every event is a story — we make sure yours is told beautifully."
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 font-black uppercase tracking-[0.4em] text-white/70"
          >
            — The EUT Team
          </motion.p>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="py-24 text-center">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-black mb-8"
        >
          Ready to taste the difference?
        </motion.h3>
        <Link
          href="/#the-packages"
          className="inline-block px-12 py-5 bg-[#FFD54F] text-black font-black tracking-widest text-sm shadow-[8px_8px_0px_0px_#000] hover:shadow-none transition-all duration-200"
        >
          VIEW OUR PACKAGES
        </Link>
      </section>

    </div>
  )
}
