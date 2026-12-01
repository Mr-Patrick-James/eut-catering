"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight, Zap } from 'lucide-react'
import Link from 'next/link'

const steps = [
  {
    number: '01',
    title: 'Browse Packages',
    description: 'Explore our curated catering packages — from intimate gatherings to grand celebrations. Find the spread that fits your event size and budget.',
  },
  {
    number: '02',
    title: 'Book Online',
    description: 'Fill in your event details, choose your preferred date and menu, then submit your reservation in minutes through our online form.',
  },
  {
    number: '03',
    title: 'Get Confirmed',
    description: 'Our team reviews your booking and sends a confirmation within 24 hours, along with a detailed event brief for your approval.',
  },
  {
    number: '04',
    title: 'Pay & Celebrate',
    description: 'Complete your payment to lock in your slot. On the day, we handle everything — you just show up and enjoy the feast.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const stepVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const ticketVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const, delay: 0.2 } },
}

export default function BarkadaFranchiseKit() {
  return (
    <section
      id="franchise-kit"
      className="relative w-full bg-[#F9F9F9] overflow-hidden py-24 md:py-32"
    >
      {/* Subtle dot grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(#00000008_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

      <div className="relative z-10 container mx-auto px-6 md:px-12">

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 space-y-4"
        >
          <span className="inline-block bg-[#D32F2F] px-3 py-1 text-[10px] font-black tracking-[0.35em] uppercase text-white">
            THE PROCESS
          </span>
          <h2 className="text-5xl md:text-7xl font-[1000] uppercase tracking-tighter leading-none text-black">
            FROM INQUIRY TO{' '}
            <span className="text-[#D32F2F]">CELEBRATION</span>
          </h2>
        </motion.div>

        {/* ── TWO-COLUMN LAYOUT ── */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

          {/* LEFT — step list */}
          <motion.ol
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="w-full lg:w-[60%] space-y-0"
          >
            {steps.map((step, index) => (
              <motion.li
                key={step.number}
                variants={stepVariants}
                className="relative"
              >
                {/* Huge number watermark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2 top-1/2 -translate-y-1/2 text-[8rem] font-[1000] leading-none select-none text-[#D32F2F] opacity-[0.07]"
                  style={{ lineHeight: 1 }}
                >
                  {step.number}
                </div>

                {/* Step content */}
                <div className="relative pl-28 pr-4 py-8">
                  <p className="mb-1 text-[10px] font-black tracking-[0.3em] uppercase text-[#D32F2F]">
                    STEP {step.number}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-[1000] uppercase tracking-tight text-black leading-tight mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-black/50 max-w-lg">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="border-t border-black/10 mx-4" />
                )}
              </motion.li>
            ))}
          </motion.ol>

          {/* RIGHT — ticket card */}
          <motion.div
            variants={ticketVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full lg:w-[40%] lg:sticky lg:top-32"
          >
            <div className="bg-white border-2 border-black overflow-hidden shadow-[8px_8px_0px_0px_#000]">

              {/* Yellow dashed top accent */}
              <div className="border-t-4 border-dashed border-[#FFD54F]" />

              <div className="p-8 space-y-6">

                {/* Label */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black tracking-[0.35em] uppercase text-black">
                    YOUR EVENT TICKET
                  </span>
                  <Zap size={18} className="text-[#FFD54F]" fill="currentColor" />
                </div>

                <div className="border-t border-dashed border-black/20" />

                {/* Ticket fields */}
                <ul className="space-y-4">
                  {[
                    { label: 'EVENT TYPE', value: 'Your Choice' },
                    { label: 'DATE', value: 'To Be Confirmed' },
                    { label: 'PACKAGE', value: 'Select One' },
                    { label: 'STATUS', value: 'Pending' },
                  ].map((field) => (
                    <li key={field.label} className="flex items-center justify-between gap-4">
                      <span className="text-[10px] font-black tracking-[0.25em] uppercase text-black/40">
                        {field.label}
                      </span>
                      <span className="text-sm font-bold text-black">
                        {field.value}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-dashed border-black/20" />

                {/* Features */}
                <ul className="space-y-2">
                  {[
                    'Setup & Teardown Included',
                    'Dedicated Event Coordinator',
                    'Full Menu Customization',
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs text-black/60">
                      <CheckCircle2 size={13} className="text-[#D32F2F] shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="/franchise"
                  className="flex items-center justify-center gap-3 w-full py-4 bg-[#D32F2F] text-white font-black tracking-[0.25em] text-sm uppercase hover:bg-black transition-colors duration-300 group"
                >
                  START BOOKING
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Perforation strip */}
              <div className="border-t border-dashed border-black/10 bg-[#FDFDFD] px-8 py-3">
                <span className="text-[9px] tracking-[0.3em] uppercase text-black/30 font-black">
                  EUT CATEREASE — CATERING RESERVATION SYSTEM
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
