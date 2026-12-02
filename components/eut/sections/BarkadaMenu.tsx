"use client"

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const packages = [
  {
    name: "INTIMATE",
    capacity: "Up to 50 pax",
    desc: "Birthdays, anniversaries & small gatherings.",
    tag: "INTIMATE",
    tagColor: "#FFD54F",
    includes: ["Basic table setup", "2 service staff"],
  },
  {
    name: "SOCIAL",
    capacity: "Up to 150 pax",
    desc: "Debuts, reunions & mid-scale events.",
    tag: "SOCIAL",
    tagColor: "#D32F2F",
    includes: ["Full buffet setup", "5 service staff"],
  },
  {
    name: "GRAND",
    capacity: "150+ pax",
    desc: "Weddings, corporate & large events.",
    tag: "GRAND",
    tagColor: "#000000",
    includes: ["Premium setup", "10 service staff"],
  },
  {
    name: "CORPORATE",
    capacity: "Custom pax",
    desc: "Company events & team celebrations.",
    tag: "CORPORATE",
    tagColor: "#D32F2F",
    includes: ["Custom setup", "Dedicated coordinator"],
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

export default function EUTPackages() {
  return (
    <section
      id="the-packages"
      className="relative w-full bg-[#FDFDFD] overflow-hidden py-24 md:py-32"
    >
      {/* Dark content block with side margins — matches other sections' breathing room */}
      <div className="mx-6 md:mx-12 lg:mx-20 relative bg-black overflow-hidden">

        {/* Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <span
            className="text-[18vw] font-[1000] uppercase whitespace-nowrap leading-none tracking-tighter"
            style={{
              color: "transparent",
              WebkitTextStroke: "1px rgba(255,255,255,0.04)",
            }}
          >
            PACKAGES
          </span>
        </div>

        <div className="relative z-10 px-8 md:px-12 py-16 md:py-20">

        {/* ── HEADER ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          {/* Left: title */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="flex items-start gap-4"
          >
            <div className="w-1 h-16 bg-[#FFD54F] flex-shrink-0 mt-2" />
            <div className="leading-none">
              <h2 className="text-5xl md:text-7xl font-[1000] text-white uppercase tracking-tighter">
                CATERING
              </h2>
              <h2 className="text-5xl md:text-7xl font-[1000] text-[#D32F2F] uppercase tracking-tighter">
                PACKAGES
              </h2>
            </div>
          </motion.div>

          {/* Right: description + link */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="max-w-xs flex flex-col gap-4"
          >
            <p className="text-white/40 text-sm font-medium leading-relaxed">
              Crafted for every occasion — from intimate birthdays to grand corporate gatherings.
            </p>
            <Link
              href="/menu"
              className="self-start text-xs font-[900] tracking-[0.3em] uppercase text-white/60 border-b border-white/20 pb-0.5 hover:text-white hover:border-white transition-colors duration-200"
            >
              VIEW ALL →
            </Link>
          </motion.div>
        </div>

        {/* ── PACKAGE CARDS ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex gap-4 overflow-x-auto pb-4 md:overflow-visible md:grid md:grid-cols-4 md:gap-5 scrollbar-none"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.name}
              variants={cardVariants}
              className="group relative flex-shrink-0 w-72 md:w-auto flex flex-col
                         bg-white/[0.04] border border-white/10 rounded-none
                         hover:bg-white/[0.08] hover:border-white/20
                         transition-colors duration-300 cursor-default"
              style={{ scrollSnapAlign: "start" }}
            >
              {/* Tag strip */}
              <div
                className="w-full py-2 px-4 flex items-center"
                style={{ backgroundColor: pkg.tagColor }}
              >
                <span
                  className="text-[10px] font-[900] tracking-[0.35em] uppercase"
                  style={{
                    color:
                      pkg.tagColor === "#FFD54F"
                        ? "#000000"
                        : "#FFFFFF",
                  }}
                >
                  {pkg.tag}
                </span>
              </div>

              {/* Card body */}
              <div className="flex flex-col flex-1 p-6 gap-4">
                {/* Package name */}
                <h3 className="text-2xl font-[1000] text-white uppercase tracking-tight leading-none">
                  {pkg.name}
                </h3>

                {/* Capacity */}
                <div className="flex items-center gap-2">
                  {/* Person icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 text-[#FFD54F] flex-shrink-0"
                  >
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                  <span className="text-[#FFD54F] text-sm font-bold tracking-wide">
                    {pkg.capacity}
                  </span>
                </div>

                {/* Description */}
                <p className="text-white/50 text-xs leading-relaxed">
                  {pkg.desc}
                </p>

                {/* Inclusions */}
                <ul className="space-y-1.5">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-white/60 text-xs">
                      <span className="text-[#FFD54F] font-bold">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Bottom: FROM + INQUIRE */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-white/30 text-[10px] font-[900] tracking-[0.3em] uppercase">
                    FROM
                  </span>
                  <Link
                    href="/franchise"
                    className="px-5 py-2 bg-[#D32F2F] text-white text-[10px] font-[900] tracking-[0.25em] uppercase
                               hover:bg-black transition-colors duration-200"
                  >
                    INQUIRE
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── BOTTOM CTA BAR ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12"
        >
          <Link
            href="/franchise"
            className="block w-full bg-[#D32F2F] hover:bg-black transition-colors duration-200
                       py-5 px-8 text-center"
          >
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
