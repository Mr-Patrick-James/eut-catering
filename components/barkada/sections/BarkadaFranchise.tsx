"use client"

import React from 'react'
import { motion, Variants } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import Link from 'next/link'

// ─── Package Data ─────────────────────────────────────────────────────────────
const packages = [
  {
    id: "intimate",
    name: "INTIMATE",
    tagline: "Small moments, big memories.",
    capacity: "Up to 50 pax",
    bg: "bg-[#FFFDF7]",
    bar: "bg-[#FFD54F]",
    barLabel: "text-black",
    shadow: "hover:shadow-[8px_8px_0px_0px_#000]",
  },
  {
    id: "social",
    name: "SOCIAL",
    tagline: "Gather your circle, we'll handle the rest.",
    capacity: "Up to 150 pax",
    bg: "bg-[#FFF5F5]",
    bar: "bg-[#D32F2F]",
    barLabel: "text-white",
    shadow: "hover:shadow-[8px_8px_0px_0px_#D32F2F]",
  },
  {
    id: "grand",
    name: "GRAND",
    tagline: "Full-scale catering for your biggest day.",
    capacity: "150 – 300 pax",
    bg: "bg-[#F9F9F9]",
    bar: "bg-black",
    barLabel: "text-white",
    shadow: "hover:shadow-[8px_8px_0px_0px_#D32F2F]",
  },
  {
    id: "corporate",
    name: "CORPORATE",
    tagline: "Professional service, flawless execution.",
    capacity: "300+ pax",
    bg: "bg-[#F5F5F5]",
    bar: "bg-black",
    barLabel: "text-white",
    shadow: "hover:shadow-[8px_8px_0px_0px_#FFD54F]",
  },
]

// ─── Booking Steps ─────────────────────────────────────────────────────────────
const steps = [
  {
    title: "Browse Packages",
    desc: "Explore our four tiers and choose the one that fits your event size and style.",
  },
  {
    title: "Submit Request",
    desc: "Fill in your event details, preferred date, and selected package online.",
  },
  {
    title: "Await Confirmation",
    desc: "Our team reviews your request and confirms availability within 24 hours.",
  },
  {
    title: "Pay & Secure",
    desc: "Pay the down payment at EUT Catering to lock in your slot.",
  },
]

// ─── Variants ─────────────────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut", delay: i * 0.08 },
  }),
}

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function BarkadaFranchise() {
  return (
    <section
      id="the-packages"
      className="relative w-full bg-white overflow-hidden py-24
                 bg-[radial-gradient(#00000008_1px,transparent_1px)]
                 [background-size:32px_32px]"
    >
      <div className="container mx-auto px-6 md:px-12">

        {/* ── SECTION HEADER ─────────────────────────────────────────────── */}
        <motion.div
          className="flex flex-col items-center text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.span
            variants={fadeUp}
            custom={0}
            className="inline-block px-5 py-1.5 bg-black text-white text-[11px]
                       font-black tracking-[0.3em] uppercase rounded-full mb-8"
          >
            OUR PACKAGES
          </motion.span>

          <motion.h2
            variants={fadeUp}
            custom={1}
            className="text-7xl md:text-[8rem] font-[1000] tracking-tighter
                       leading-[0.85] uppercase"
          >
            <span className="text-black">PICK YOUR</span>
            <br />
            <span className="text-[#D32F2F]">CELEBRATION</span>
          </motion.h2>
        </motion.div>

        {/* ── BENTO GRID ─────────────────────────────────────────────────── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {/* Row 1 — Intimate (left) + Social (right) */}
          <motion.div
            variants={fadeUp}
            custom={0}
            className={`relative flex flex-col border-2 border-black rounded-none
                        ${packages[0].bg} ${packages[0].shadow}
                        transition-shadow duration-300 cursor-pointer overflow-hidden
                        md:col-span-1`}
          >
            <div className={`h-3 w-full ${packages[0].bar}`} />
            <div className="flex flex-col flex-1 p-8 gap-4">
              <span className={`text-[10px] font-black tracking-[0.3em] uppercase ${packages[0].barLabel === "text-white" ? "text-[#D32F2F]" : "text-[#A07800]"}`}>
                Starter Tier
              </span>
              <h3 className="text-5xl font-black italic tracking-tighter text-black leading-none">
                {packages[0].name}
              </h3>
              <span className="inline-block self-start px-3 py-1 bg-black text-white
                               text-[10px] font-black tracking-widest uppercase">
                {packages[0].capacity}
              </span>
              <p className="text-sm font-semibold text-black/50 leading-relaxed flex-1">
                {packages[0].tagline}
              </p>
              <Link
                href="/book"
                className="flex items-center justify-center gap-2 h-11 w-full
                           bg-black text-white text-[10px] font-black tracking-[0.25em]
                           uppercase hover:bg-[#D32F2F] transition-colors duration-200"
              >
                BOOK NOW <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={1}
            className={`relative flex flex-col border-2 border-black rounded-none
                        ${packages[1].bg} ${packages[1].shadow}
                        transition-shadow duration-300 cursor-pointer overflow-hidden
                        md:col-span-2`}
          >
            <div className={`h-3 w-full ${packages[1].bar}`} />
            <div className="flex flex-col flex-1 p-8 gap-4">
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-[#D32F2F]">
                Mid Tier
              </span>
              <h3 className="text-5xl font-black italic tracking-tighter text-black leading-none">
                {packages[1].name}
              </h3>
              <span className="inline-block self-start px-3 py-1 bg-[#D32F2F] text-white
                               text-[10px] font-black tracking-widest uppercase">
                {packages[1].capacity}
              </span>
              <p className="text-sm font-semibold text-black/50 leading-relaxed flex-1">
                {packages[1].tagline}
              </p>
              <Link
                href="/book"
                className="flex items-center justify-center gap-2 h-11 w-full
                           bg-[#D32F2F] text-white text-[10px] font-black tracking-[0.25em]
                           uppercase hover:bg-black transition-colors duration-200"
              >
                BOOK NOW <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>

          {/* Row 2 — Grand (2/3) + Corporate (1/3) */}
          <motion.div
            variants={fadeUp}
            custom={2}
            className={`relative flex flex-col border-2 border-black rounded-none
                        ${packages[2].bg} ${packages[2].shadow}
                        transition-shadow duration-300 cursor-pointer overflow-hidden
                        md:col-span-2`}
          >
            <div className={`h-3 w-full ${packages[2].bar}`} />
            <div className="flex flex-col flex-1 p-8 gap-4">
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-black/40">
                Premium Tier
              </span>
              <h3 className="text-6xl md:text-7xl font-black italic tracking-tighter text-black leading-none">
                {packages[2].name}
              </h3>
              <span className="inline-block self-start px-3 py-1 bg-black text-white
                               text-[10px] font-black tracking-widest uppercase">
                {packages[2].capacity}
              </span>
              <p className="text-sm font-semibold text-black/50 leading-relaxed flex-1">
                {packages[2].tagline}
              </p>
              <Link
                href="/book"
                className="flex items-center justify-center gap-2 h-11 w-full
                           bg-black text-white text-[10px] font-black tracking-[0.25em]
                           uppercase hover:bg-[#D32F2F] transition-colors duration-200"
              >
                BOOK NOW <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={3}
            className={`relative flex flex-col border-2 border-black rounded-none
                        ${packages[3].bg} ${packages[3].shadow}
                        transition-shadow duration-300 cursor-pointer overflow-hidden
                        md:col-span-1`}
          >
            <div className={`h-3 w-full ${packages[3].bar}`} />
            <div className="flex flex-col flex-1 p-8 gap-4">
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-black/40">
                Enterprise Tier
              </span>
              <h3 className="text-5xl font-black italic tracking-tighter text-black leading-none">
                {packages[3].name}
              </h3>
              <span className="inline-block self-start px-3 py-1 bg-black text-white
                               text-[10px] font-black tracking-widest uppercase">
                {packages[3].capacity}
              </span>
              <p className="text-sm font-semibold text-black/50 leading-relaxed flex-1">
                {packages[3].tagline}
              </p>
              <Link
                href="/book"
                className="flex items-center justify-center gap-2 h-11 w-full
                           bg-black text-white text-[10px] font-black tracking-[0.25em]
                           uppercase hover:bg-[#D32F2F] transition-colors duration-200"
              >
                BOOK NOW <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* ── RED BANNER ─────────────────────────────────────────────────── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeIn}
          className="w-full bg-[#D32F2F] flex flex-col items-center justify-center
                     py-16 px-6 mb-24 gap-4"
        >
          <p className="text-white text-3xl md:text-5xl font-black italic tracking-tighter text-center">
            EVERY EVENT DESERVES THE BEST
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="mt-2 flex flex-col items-center gap-1 opacity-60"
          >
            <span className="text-white text-[10px] font-black tracking-[0.25em] uppercase">
              scroll down
            </span>
            <ChevronDown size={16} className="text-white" />
          </motion.div>
        </motion.div>

        {/* ── BOOKING TIMELINE ───────────────────────────────────────────── */}
        <motion.div
          className="mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.h3
            variants={fadeUp}
            custom={0}
            className="text-4xl md:text-5xl font-[1000] tracking-tighter uppercase
                       italic text-center mb-16"
          >
            Simple <span className="text-[#D32F2F]">Steps</span> to Book
          </motion.h3>

          {/* Desktop timeline */}
          <div className="hidden md:block relative">
            {/* Full-width red connector line */}
            <div className="absolute top-[22px] left-0 right-0 h-[3px] bg-[#D32F2F] z-0" />

            <div className="relative z-10 grid grid-cols-4 gap-6">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  custom={i + 1}
                  className="flex flex-col items-center text-center"
                >
                  {/* Diamond node */}
                  <div
                    className="w-11 h-11 bg-[#D32F2F] flex items-center justify-center
                               text-white font-black text-sm mb-5
                               rotate-45 shadow-[3px_3px_0px_0px_#000] flex-shrink-0"
                  >
                    <span className="-rotate-45">{i + 1}</span>
                  </div>

                  <h4 className="text-sm font-black uppercase tracking-tight text-black mb-2">
                    {step.title}
                  </h4>
                  <p className="text-xs font-semibold text-black/50 leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile stacked timeline */}
          <div className="flex flex-col gap-0 md:hidden">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i + 1}
                className="flex gap-5 items-start"
              >
                {/* Left spine */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-10 h-10 bg-[#D32F2F] flex items-center justify-center
                               text-white font-black text-sm rotate-45
                               shadow-[2px_2px_0px_0px_#000] flex-shrink-0"
                  >
                    <span className="-rotate-45">{i + 1}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-[3px] flex-1 bg-[#D32F2F] min-h-[48px] my-1" />
                  )}
                </div>

                <div className="pb-10">
                  <h4 className="text-sm font-black uppercase tracking-tight text-black mb-1">
                    {step.title}
                  </h4>
                  <p className="text-xs font-semibold text-black/50 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── FINAL CTA ──────────────────────────────────────────────────── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          className="mx-0 md:-mx-12 mt-0"
        >
          <div className="bg-black text-white px-10 py-20 md:px-20
                     flex flex-col items-center text-center relative overflow-hidden
                     shadow-[10px_10px_0px_0px_#FFD54F]"
          >
          {/* Decorative rotating ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full
                       border-2 border-dashed border-white/10 pointer-events-none"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full
                       border-2 border-dashed border-white/10 pointer-events-none"
          />

          <span className="inline-block px-5 py-1.5 bg-[#D32F2F] text-white
                           text-[11px] font-black tracking-[0.3em] uppercase
                           rounded-full mb-8">
            Limited Slots
          </span>

          <h3 className="text-4xl md:text-7xl font-[1000] tracking-tighter uppercase
                         italic leading-none mb-6">
            SECURE YOUR <br />
            <span className="text-[#FFD54F]">DATE TODAY</span>
          </h3>

          <p className="max-w-md text-xs md:text-sm font-black tracking-[0.3em]
                        uppercase text-white/40 mb-12">
            Slots fill up fast — book early to guarantee your preferred date.
          </p>

          <Link
            href="/franchise"
            className="flex items-center gap-4 px-14 py-5 bg-[#D32F2F] text-white
                       font-black tracking-[0.25em] text-[11px] uppercase
                       hover:bg-white hover:text-black transition-all duration-300
                       shadow-[6px_6px_0px_0px_rgba(255,213,79,1)]
                       hover:shadow-none hover:translate-x-1 hover:translate-y-1"
          >
            BOOK YOUR EVENT NOW <ArrowRight size={15} />
          </Link>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
