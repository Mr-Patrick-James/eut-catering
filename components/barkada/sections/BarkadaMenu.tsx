"use client"

import React from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import FloatingIngredients from './FloatingIngredients'

const packages = [
  {
    name: "INTIMATE PACKAGE",
    description: "PERFECT FOR BIRTHDAYS, ANNIVERSARIES, AND SMALL GATHERINGS UP TO 50 GUESTS.",
    capacity: "Up to 50 pax",
    image: "/eut/assets/eut-pkg-intimate.jpg",
    tag: "POPULAR"
  },
  {
    name: "SOCIAL PACKAGE",
    description: "IDEAL FOR DEBUTS, REUNIONS, AND MEDIUM-SCALE CELEBRATIONS UP TO 150 GUESTS.",
    capacity: "Up to 150 pax",
    image: "/eut/assets/eut-pkg-social.jpg",
    tag: "BEST VALUE"
  },
  {
    name: "GRAND PACKAGE",
    description: "FULL-SCALE CATERING FOR WEDDINGS, CORPORATE EVENTS, AND LARGE GATHERINGS.",
    capacity: "150+ pax",
    image: "/eut/assets/eut-pkg-grand.jpg",
    tag: "PREMIUM"
  },
  {
    name: "CORPORATE PACKAGE",
    description: "TAILORED SOLUTIONS FOR COMPANY EVENTS, MEETINGS, AND TEAM CELEBRATIONS.",
    capacity: "Custom pax",
    image: "/eut/assets/eut-pkg-corporate.jpg",
    tag: "BUSINESS"
  }
]

export default function EUTPackages() {
  const { scrollYProgress } = useScroll()
  const rotatePlates = useTransform(scrollYProgress, [0, 1], [0, 45])

  return (
    <section id="the-packages" className="relative w-full py-32 bg-[#FDFDFD] overflow-hidden">

      {/* 1. GRAIN & BACKGROUND TEXT */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.03] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      <div className="absolute top-1/2 left-0 w-full overflow-hidden pointer-events-none select-none -translate-y-1/2">
        <span className="text-[20rem] font-[1000] text-black/[0.01] whitespace-nowrap leading-none uppercase italic">
          CATERING CATERING CATERING
        </span>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20">

        {/* HEADER AREA */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="text-[#D32F2F] font-black tracking-[0.4em] text-xs uppercase block mb-4">
              Our Packages
            </span>
            <h2 className="text-7xl md:text-[9rem] font-[1000] text-black tracking-tighter uppercase leading-[0.8]">
              THE <br />
              <span className="text-[#D32F2F]">PACKAGES</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-xs space-y-4"
          >
            <div className="h-1 w-20 bg-[#FFD54F]" />
            <p className="text-black/40 font-black text-[10px] md:text-xs tracking-[0.2em] uppercase leading-relaxed">
              Crafted for every occasion — from intimate birthdays to grand corporate gatherings.
            </p>
          </motion.div>
        </div>

        {/* 2. PACKAGES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-20">
          {packages.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group relative flex flex-col items-center"
            >
              {/* Package Image Container */}
              <div className="relative w-full aspect-square mb-10">
                <div className="absolute inset-0 bg-black/[0.03] rounded-full scale-90 blur-2xl group-hover:bg-[#D32F2F]/10 transition-colors duration-500" />

                <motion.div
                  style={{ rotate: rotatePlates }}
                  className="relative w-full h-full p-4 drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)] group-hover:drop-shadow-[0_45px_45px_rgba(211,47,47,0.25)] transition-all duration-500"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain"
                  />
                </motion.div>

                {/* TAG */}
                <div className="absolute top-0 right-0 bg-black text-white text-[8px] font-black px-3 py-1 tracking-widest uppercase -rotate-12 transform group-hover:bg-[#D32F2F] transition-colors">
                  {item.tag}
                </div>
              </div>

              {/* Text Info */}
              <div className="text-center space-y-3 px-4">
                <h3 className="text-xl md:text-2xl font-[1000] text-black tracking-tighter leading-none group-hover:text-[#D32F2F] transition-colors">
                  {item.name}
                </h3>
                <p className="text-[10px] font-bold text-black/40 leading-relaxed uppercase tracking-wider">
                  {item.description}
                </p>

                {/* Capacity Display */}
                <div className="inline-block mt-2 relative">
                  <span className="text-lg font-[1000] text-black relative z-10">
                    {item.capacity}
                  </span>
                  <div className="absolute bottom-0 left-0 w-full h-2 bg-[#FFD54F]/40 z-0 transform -skew-x-12" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3. FINAL CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 relative group cursor-pointer max-w-4xl mx-auto"
        >
          <div className="absolute inset-0 bg-[#FFD54F] translate-x-3 translate-y-3 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
          <div className="relative p-12 bg-black flex flex-col items-center justify-center text-center gap-8 border-2 border-black">
            <h3 className="text-4xl md:text-6xl font-[1000] text-white tracking-tighter uppercase italic leading-none">
              READY TO <span className="text-[#D32F2F]">CELEBRATE?</span>
            </h3>
            <p className="text-white/40 font-black tracking-[0.4em] text-xs uppercase">
              View full menus, inclusions, and pricing details
            </p>
            <Link
              href="/packages"
              className="px-14 py-6 bg-white text-black font-[1000] tracking-[0.3em] text-xs uppercase hover:bg-[#D32F2F] hover:text-white transition-all duration-300 text-center"
            >
              EXPLORE ALL PACKAGES
            </Link>
          </div>

          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-10 -right-10 w-24 h-24 hidden md:block"
          >
            <img src="/eut/assets/cloche.svg" alt="" className="w-full h-full object-contain opacity-20" />
          </motion.div>
        </motion.div>

      </div>
      <FloatingIngredients intensity="high" opacity={0.1} />
    </section>
  )
}
