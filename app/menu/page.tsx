"use client"

export const dynamic = 'force-dynamic'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Check } from 'lucide-react'
import Link from 'next/link'

const categories = ["All", "Intimate", "Social", "Grand", "Corporate"]

const categoryColors: Record<string, string> = {
  Intimate: "#FFD54F",
  Social: "#D32F2F",
  Grand: "#000000",
  Corporate: "#000000",
}

const packages = [
  {
    id: 1,
    category: "Intimate",
    name: "INTIMATE PACKAGE",
    capacity: "Up to 50 pax",
    tag: "POPULAR",
    highlight: "Perfect for birthdays, anniversaries, and small family gatherings.",
    includes: ["Basic table setup", "Food stations", "2 service staff", "3-hour event coverage"],
    image: "/eut/assets/eut-pkg-intimate.jpg",
  },
  {
    id: 2,
    category: "Social",
    name: "SOCIAL PACKAGE",
    capacity: "Up to 150 pax",
    tag: "BEST VALUE",
    highlight: "Ideal for debuts, reunions, and medium-scale celebrations.",
    includes: ["Full table setup", "Buffet stations", "5 service staff", "5-hour event coverage"],
    image: "/eut/assets/eut-pkg-social.jpg",
  },
  {
    id: 3,
    category: "Grand",
    name: "GRAND PACKAGE",
    capacity: "150+ pax",
    tag: "PREMIUM",
    highlight: "Full-scale catering for weddings, corporate events, and large gatherings.",
    includes: ["Premium setup", "Live cooking stations", "10 service staff", "Full-day coverage"],
    image: "/eut/assets/eut-pkg-grand.jpg",
  },
  {
    id: 4,
    category: "Corporate",
    name: "CORPORATE PACKAGE",
    capacity: "Custom pax",
    tag: "BUSINESS",
    highlight: "Tailored solutions for company events, meetings, and team celebrations.",
    includes: ["Custom setup", "Plated or buffet", "Dedicated coordinator", "Flexible duration"],
    image: "/eut/assets/eut-pkg-corporate.jpg",
  },
]

export default function PackagesPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredPackages =
    activeCategory === "All"
      ? packages
      : packages.filter((pkg) => pkg.category === activeCategory)

  return (
    <main className="min-h-screen bg-[#FAFAFA] pt-32 pb-0 relative overflow-hidden">

      {/* Background diagonal stripe deco */}
      <div
        className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute w-[200%] h-40 bg-[#D32F2F]/[0.03] -left-1/2 top-1/3"
          style={{ transform: "rotate(-6deg)" }}
        />
        <div
          className="absolute w-[200%] h-24 bg-[#D32F2F]/[0.03] -left-1/2 top-2/3"
          style={{ transform: "rotate(-6deg)" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">

        {/* BACK BUTTON */}
        <Link
          href="/#the-packages"
          className="inline-flex items-center gap-2 text-black/50 hover:text-[#D32F2F] font-black text-[10px] tracking-widest uppercase mb-14 transition-colors group"
        >
          <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
          Back to Sections
        </Link>

        {/* PAGE HEADER */}
        <div className="flex flex-col md:flex-row md:items-end gap-8 md:gap-16 mb-16">
          {/* Left: massive title */}
          <div className="shrink-0">
            <h1 className="text-7xl md:text-[9rem] font-[1000] tracking-tighter leading-none uppercase">
              <span className="block text-black">CATERING</span>
              <span className="block text-[#D32F2F]">PACKAGES</span>
            </h1>
          </div>

          {/* Right: description + divider */}
          <div className="flex flex-col gap-4 max-w-xs pb-2">
            {/* Yellow divider */}
            <div className="h-[3px] w-full bg-[#FFD54F]" />
            <p className="text-[13px] font-semibold text-black/60 leading-relaxed">
              From intimate family celebrations to grand corporate events — EUT CaterEase brings
              Eat, Unwind, and Tea to every table. Choose the package that fits your occasion.
            </p>
          </div>
        </div>

        {/* FILTER TABS */}
        <div className="flex flex-wrap gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-[11px] font-black tracking-widest uppercase border-2 border-black transition-all ${
                activeCategory === cat
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-black/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PACKAGE CARDS */}
        <div className="flex flex-col gap-10 mb-0">
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) => {
              const borderColor = categoryColors[pkg.category] ?? "#000000"

              return (
                <motion.div
                  layout
                  key={pkg.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="relative bg-white shadow-sm overflow-hidden flex flex-col md:flex-row"
                  style={{ borderLeft: `4px solid ${borderColor}` }}
                >
                  {/* IMAGE — left 40% on md+ */}
                  <div className="relative w-full md:w-[40%] h-64 md:h-auto shrink-0">
                    <Image
                      src={pkg.image}
                      alt={pkg.name}
                      fill
                      className="object-cover"
                    />
                    {/* Fallback color overlay when image is missing */}
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{ backgroundColor: borderColor }}
                    />
                  </div>

                  {/* CONTENT — right side */}
                  <div className="relative flex flex-col justify-between gap-6 p-8 flex-1">

                    {/* Tag badge */}
                    <div
                      className="absolute top-5 right-6"
                      style={{ transform: "rotate(-6deg)" }}
                    >
                      <span
                        className="inline-block px-3 py-1 text-[9px] font-[1000] tracking-widest uppercase text-white"
                        style={{ backgroundColor: borderColor === "#FFD54F" ? "#000" : borderColor }}
                      >
                        {pkg.tag}
                      </span>
                    </div>

                    <div>
                      {/* Package name */}
                      <h2 className="text-3xl md:text-4xl font-[1000] tracking-tighter uppercase leading-none mb-2 pr-20">
                        {pkg.name}
                      </h2>

                      {/* Capacity */}
                      <p className="text-[13px] font-black text-[#D32F2F] uppercase tracking-widest mb-4">
                        {pkg.capacity}
                      </p>

                      {/* Highlight */}
                      <p className="text-[14px] text-black/70 leading-relaxed mb-6 max-w-xl">
                        {pkg.highlight}
                      </p>

                      {/* Includes — 2-col grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                        {pkg.includes.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <Check size={13} className="text-[#D32F2F] shrink-0" strokeWidth={3} />
                            <span className="text-[12px] font-semibold text-black/80 uppercase tracking-wide">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex justify-end">
                      <Link
                        href="/franchise"
                        className="inline-block bg-black text-white text-[10px] font-[1000] tracking-widest uppercase px-7 py-3 hover:bg-[#D32F2F] transition-colors"
                      >
                        INQUIRE NOW
                      </Link>
                    </div>

                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

      </div>

      {/* CTA BOTTOM BAR */}
      <div className="relative z-10 mt-24 w-full bg-black px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <p className="text-[11px] font-black tracking-widest uppercase text-white/40 mb-2">
            Can&apos;t find what you need?
          </p>
          <h3 className="text-3xl md:text-5xl font-[1000] tracking-tighter text-white uppercase leading-none">
            NEED A CUSTOM PACKAGE?
          </h3>
        </div>
        <Link
          href="/franchise"
          className="shrink-0 inline-block bg-[#D32F2F] text-white text-[11px] font-[1000] tracking-widest uppercase px-10 py-4 hover:bg-black transition-colors"
        >
          CONTACT US
        </Link>
      </div>

    </main>
  )
}
