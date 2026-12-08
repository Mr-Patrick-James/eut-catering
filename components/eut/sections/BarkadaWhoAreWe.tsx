"use client"

import React, { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Link from 'next/link'
import FloatingIngredients from './FloatingIngredients'

const stats = [
  { value: '100+', label: 'Happy Clients' },
  { value: '5+',   label: 'Years Serving' },
  { value: '4',    label: 'Event Packages' },
]

export default function BarkadaWhoAreWe() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })

  // Parallax layers
  const bgX    = useTransform(smoothProgress, [0, 1], [80, -80])
  const imgY   = useTransform(smoothProgress, [0, 1], [40, -40])
  const img2Y  = useTransform(smoothProgress, [0, 1], [-20, 20])
  const textY  = useTransform(smoothProgress, [0, 1], [20, -20])

  return (
    <section
      id="who-are-we"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-white overflow-hidden py-24 flex items-center"
    >

      {/* Scrolling watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.h2
          style={{ x: bgX }}
          className="text-[15rem] md:text-[25rem] font-black text-black/[0.025] leading-none whitespace-nowrap"
        >
          OUR STORY OUR STORY OUR STORY
        </motion.h2>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">

          {/* ── TEXT SIDE ── */}
          <motion.div
            style={{ y: textY }}
            className="w-full md:w-1/2 space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1 bg-[#D32F2F] text-white text-xs font-black tracking-[0.3em] uppercase transform -skew-x-12"
            >
              2024 — 2026
            </motion.div>

            {/* Headline — letters stagger in */}
            <div className="overflow-hidden">
              {['MORE THAN', 'JUST CATERING.'].map((line, li) => (
                <motion.h2
                  key={line}
                  initial={{ y: 80, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: li * 0.12 }}
                  className={`block text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] ${li === 1 ? 'text-[#D32F2F]' : 'text-black'}`}
                >
                  {line}
                </motion.h2>
              ))}
            </div>

            {/* Quote */}
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-lg md:text-xl text-black/80 leading-relaxed font-bold border-l-4 border-[#FFD54F] pl-6"
            >
              "EUT stands for Eat, Unwind, Tea — where every event becomes a memory worth savoring."
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-base md:text-lg text-black/60 leading-relaxed font-medium pl-7"
            >
              Whether it's an intimate gathering or a grand celebration, EUT Catering delivers personalized packages crafted with passion and precision.
            </motion.p>

            {/* Stats row */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              className="flex gap-8 pl-7"
            >
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                  }}
                  className="flex flex-col"
                >
                  <span className="text-3xl font-black text-black tracking-tighter">{s.value}</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-black/40">{s.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <Link href="/about">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative w-fit cursor-pointer group"
                >
                  <div className="absolute inset-0 bg-black rounded-none translate-x-2 translate-y-2 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
                  <div className="relative px-8 py-4 bg-[#FFD54F] text-black font-black tracking-widest text-sm border-2 border-black">
                    LEARN OUR STORY
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>

          {/* ── IMAGE SCRAPBOOK SIDE ── */}
          <div className="w-full md:w-1/2 relative h-[500px] md:h-[650px]">

            {/* Main image with parallax */}
            <motion.div
              style={{ y: imgY }}
              initial={{ opacity: 0, rotate: -5, scale: 0.95 }}
              whileInView={{ opacity: 1, rotate: 2, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-10 left-0 w-4/5 h-4/5 border-[12px] border-white shadow-2xl z-20 overflow-hidden"
            >
              <Image
                src="/eut/assets/eut-images/0.jpg"
                alt="EUT Catering Story"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>

            {/* Secondary image with counter-parallax */}
            <motion.div
              style={{ y: img2Y }}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="absolute bottom-0 right-0 w-3/5 h-1/2 border-[8px] border-white shadow-xl z-30 hidden md:block"
            >
              <Image
                src="/eut/assets/eut-images/7.jpg"
                alt="Inside EUT Catering"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -20 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.5, type: 'spring', stiffness: 160 }}
              className="absolute top-4 right-4 z-40 w-20 h-20 bg-[#D32F2F] flex flex-col items-center justify-center hidden md:flex"
            >
              <span className="text-white text-[8px] font-black uppercase tracking-widest">Est.</span>
              <span className="text-white text-xl font-black leading-none">2024</span>
            </motion.div>

            <FloatingIngredients intensity="medium" opacity={0.1} />
          </div>

        </div>
      </div>

      {/* Bottom rough edge */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden opacity-10 leading-none">
        <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="w-full h-12" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L0,16 Q30,24 60,14 Q90,4 120,18 Q150,28 180,12 Q210,0 240,20 Q270,28 300,10 Q330,2 360,18 Q390,26 420,8 Q450,0 480,16 Q510,26 540,12 Q570,2 600,20 Q630,28 660,10 Q690,0 720,18 Q750,26 780,8 Q810,2 840,20 Q870,28 900,12 Q930,0 960,18 Q990,26 1020,10 Q1050,2 1080,20 Q1110,28 1140,12 Q1170,2 1200,16 L1200,0 Z" fill="currentColor"/>
        </svg>
      </div>
    </section>
  )
}
