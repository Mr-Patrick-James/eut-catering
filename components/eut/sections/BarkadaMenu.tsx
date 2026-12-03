"use client"

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

const packages = [
  {
    name: "INTIMATE",
    capacity: "Up to 50 pax",
    desc: "Birthdays, anniversaries & small family celebrations.",
    tag: "INTIMATE",
    tagColor: "#FFD54F",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",
    includes: [
      "50 monobloc chairs with cover & sash",
      "Round tables with floor-length cloth",
      "Buffet table with food warmers",
      "Cake table with cloth & skirt",
      "Disposable utensils & table napkins",
      "Water jag with service",
      "1 food server (up to 4 hrs)",
      "Venue set-up & clean-up",
    ],
  },
  {
    name: "SOCIAL",
    capacity: "Up to 150 pax",
    desc: "Debuts, reunions, graduations & small weddings.",
    tag: "SOCIAL",
    tagColor: "#D32F2F",
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80",
    includes: [
      "150 Tiffany chairs with cushions",
      "Round tables with centerpieces",
      "Presidential table with premium styling",
      "Full buffet set-up with sentra board",
      "Food warmers & chafing dishes",
      "Disposable utensils & table napkins",
      "2 food servers (up to 4 hrs)",
      "Full venue set-up & clean-up",
    ],
  },
  {
    name: "GRAND",
    capacity: "150 – 300 pax",
    desc: "Weddings, corporate galas & grand celebrations.",
    tag: "GRAND",
    tagColor: "#000000",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    includes: [
      "Up to 300 Tiffany chairs with covers",
      "Round tables with floral centerpieces",
      "Presidential table — premium styling",
      "Multiple buffet stations with warmers",
      "Tent & marquee set-up (outdoor venues)",
      "Full venue draping & styling",
      "4 food servers + 1 supervisor (5 hrs)",
      "On-the-day coordination & clean-up",
    ],
  },
  {
    name: "CORPORATE",
    capacity: "300+ pax",
    desc: "Company events, conventions & product launches.",
    tag: "CORPORATE",
    tagColor: "#D32F2F",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80",
    includes: [
      "Tables & chairs per venue layout",
      "VIP / presidential table for executives",
      "Multiple high-volume buffet stations",
      "Registration table with cloth & signage",
      "1 server per 50 guests + supervisor",
      "Tent for outdoor / overflow areas",
      "On-the-day event coordination",
      "Full venue set-up, break-down & clean-up",
    ],
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

export default function EUTPackages() {
  return (
    <section id="the-packages" className="relative w-full bg-[#FDFDFD] overflow-hidden py-24 md:py-32">
      <div className="mx-6 md:mx-12 lg:mx-20 relative bg-black overflow-hidden">

        {/* Watermark */}
        <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden">
          <span className="text-[18vw] font-[1000] uppercase whitespace-nowrap leading-none tracking-tighter"
            style={{ color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.04)" }}>
            PACKAGES
          </span>
        </div>

        <div className="relative z-10 px-8 md:px-12 py-16 md:py-20">

          {/* ── HEADER ── */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="flex items-start gap-4"
            >
              <div className="w-1 h-16 bg-[#FFD54F] flex-shrink-0 mt-2" />
              <div className="leading-none">
                <h2 className="text-5xl md:text-7xl font-[1000] text-white uppercase tracking-tighter">CATERING</h2>
                <h2 className="text-5xl md:text-7xl font-[1000] text-[#D32F2F] uppercase tracking-tighter">PACKAGES</h2>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="max-w-xs flex flex-col gap-4"
            >
              <p className="text-white/40 text-sm font-medium leading-relaxed">
                Crafted for every occasion — from intimate birthdays to grand corporate gatherings.
              </p>
              <Link href="/menu"
                className="self-start text-xs font-[900] tracking-[0.3em] uppercase text-white/60 border-b border-white/20 pb-0.5 hover:text-white hover:border-white transition-colors duration-200">
                VIEW ALL →
              </Link>
            </motion.div>
          </div>

          {/* ── PACKAGE CARDS ── */}
          <motion.div
            variants={containerVariants} initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex gap-4 overflow-x-auto pb-4 md:overflow-visible md:grid md:grid-cols-4 md:gap-5 scrollbar-none"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {packages.map((pkg) => (
              <motion.div
                key={pkg.name}
                variants={cardVariants}
                className="group relative flex-shrink-0 w-72 md:w-auto flex flex-col
                           bg-white/[0.04] border border-white/10
                           hover:bg-white/[0.08] hover:border-white/20
                           transition-colors duration-300 overflow-hidden"
                style={{ scrollSnapAlign: "start" }}
              >
                {/* Cover image */}
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={pkg.image} alt={pkg.name} fill
                    className="object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute bottom-0 left-0 px-4 py-1.5" style={{ backgroundColor: pkg.tagColor }}>
                    <span className="text-[10px] font-[900] tracking-[0.35em] uppercase"
                      style={{ color: pkg.tagColor === "#FFD54F" ? "#000" : "#fff" }}>
                      {pkg.tag}
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="flex flex-col flex-1 p-6 gap-4">
                  <div>
                    <h3 className="text-2xl font-[1000] text-white uppercase tracking-tight leading-none mb-1">{pkg.name}</h3>
                    <span className="text-[#FFD54F] text-xs font-bold">{pkg.capacity}</span>
                  </div>
                  <p className="text-white/50 text-xs leading-relaxed">{pkg.desc}</p>
                  <ul className="space-y-1.5">
                    {pkg.includes.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-white/60 text-xs">
                        <span className="text-[#FFD54F] font-bold mt-px">✓</span>{item}
                      </li>
                    ))}
                    {pkg.includes.length > 4 && (
                      <li className="text-white/30 text-[10px] font-black tracking-widest uppercase">
                        +{pkg.includes.length - 4} more inclusions
                      </li>
                    )}
                  </ul>
                  <div className="flex-1" />
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-white/30 text-[10px] font-[900] tracking-[0.3em] uppercase">FROM</span>
                    <Link href="/franchise"
                      className="px-5 py-2 bg-[#D32F2F] text-white text-[10px] font-[900] tracking-[0.25em] uppercase hover:bg-black transition-colors duration-200">
                      INQUIRE
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* ── BOTTOM CTA BAR ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12"
          >
            <Link href="/franchise"
              className="block w-full bg-[#D32F2F] hover:bg-black transition-colors duration-200 py-5 px-8 text-center">
              <span className="text-white font-[900] tracking-[0.25em] text-sm uppercase">
                READY TO CELEBRATE? BOOK YOUR EVENT NOW →
              </span>
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
