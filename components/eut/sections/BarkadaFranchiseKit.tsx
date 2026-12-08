"use client"

import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CheckCircle2, ArrowRight, Zap } from 'lucide-react'
import Link from 'next/link'

const steps = [
  {
    number: '01',
    title: 'Browse Packages',
    description: 'Explore our curated catering packages — from intimate gatherings to grand celebrations.',
  },
  {
    number: '02',
    title: 'Book Online',
    description: 'Fill in your event details, choose your preferred date and menu, then submit in minutes.',
  },
  {
    number: '03',
    title: 'Get Confirmed',
    description: 'Our team reviews your booking and sends a confirmation within 24 hours.',
  },
  {
    number: '04',
    title: 'Pay & Celebrate',
    description: 'Complete your payment to lock in your slot. On the day, we handle everything.',
  },
]

export default function BarkadaFranchiseKit() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const lineH = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%'])

  return (
    <section
      id="franchise-kit"
      ref={sectionRef}
      className="relative w-full bg-[#F9F9F9] overflow-hidden py-24 md:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#00000008_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

      <div className="relative z-10 container mx-auto px-6 md:px-12">

        {/* ── HEADER ── */}
        <div className="mb-16 space-y-4 overflow-hidden">
          <motion.span
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-[#D32F2F] px-3 py-1 text-[10px] font-black tracking-[0.35em] uppercase text-white"
          >
            THE PROCESS
          </motion.span>

          {['FROM INQUIRY TO', 'CELEBRATION'].map((line, i) => (
            <motion.h2
              key={line}
              initial={{ y: 70, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className={`block text-5xl md:text-7xl font-[1000] uppercase tracking-tighter leading-none ${i === 1 ? 'text-[#D32F2F]' : 'text-black'}`}
            >
              {line}
            </motion.h2>
          ))}
        </div>

        {/* ── TWO-COLUMN LAYOUT ── */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

          {/* LEFT — animated step list with progress line */}
          <div className="w-full lg:w-[60%] relative">

            {/* Animated red progress line */}
            <div className="absolute left-[2.3rem] top-8 bottom-8 w-[3px] bg-black/5 hidden md:block">
              <motion.div
                className="absolute top-0 left-0 w-full bg-[#D32F2F] origin-top"
                style={{ height: lineH }}
              />
            </div>

            <ol className="space-y-0">
              {steps.map((step, index) => (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, margin: '-60px' }}
                  transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Big watermark number */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-2 top-1/2 -translate-y-1/2 text-[8rem] font-[1000] leading-none select-none text-[#D32F2F] opacity-[0.07]"
                  >
                    {step.number}
                  </div>

                  <div className="relative pl-28 pr-4 py-8 flex items-start gap-5">
                    {/* Step dot */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: false }}
                      transition={{ type: 'spring', stiffness: 200, delay: index * 0.1 + 0.2 }}
                      className="hidden md:flex w-5 h-5 bg-[#D32F2F] border-4 border-[#F9F9F9] rounded-full shrink-0 mt-1 z-10 relative"
                    />
                    <div>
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
                  </div>

                  {index < steps.length - 1 && (
                    <div className="border-t border-black/10 mx-4" />
                  )}
                </motion.li>
              ))}
            </ol>
          </div>

          {/* RIGHT — sticky ticket card */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="w-full lg:w-[40%] lg:sticky lg:top-32"
          >
            <div className="bg-white border-2 border-black overflow-hidden shadow-[8px_8px_0px_0px_#000]">

              <div className="border-t-4 border-dashed border-[#FFD54F]" />

              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black tracking-[0.35em] uppercase text-black">
                    YOUR EVENT TICKET
                  </span>
                  <Zap size={18} className="text-[#FFD54F]" fill="currentColor" />
                </div>

                <div className="border-t border-dashed border-black/20" />

                <ul className="space-y-4">
                  {[
                    { label: 'EVENT TYPE', value: 'Your Choice' },
                    { label: 'DATE',       value: 'To Be Confirmed' },
                    { label: 'PACKAGE',    value: 'Select One' },
                    { label: 'STATUS',     value: 'Pending' },
                  ].map((field, i) => (
                    <motion.li
                      key={field.label}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="text-[10px] font-black tracking-[0.25em] uppercase text-black/40">
                        {field.label}
                      </span>
                      <span className="text-sm font-bold text-black">{field.value}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="border-t border-dashed border-black/20" />

                <ul className="space-y-2">
                  {[
                    'Setup & Teardown Included',
                    'Dedicated Event Coordinator',
                    'Full Menu Customization',
                  ].map((feat, i) => (
                    <motion.li
                      key={feat}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.4, delay: i * 0.08 + 0.3 }}
                      className="flex items-center gap-2 text-xs text-black/60"
                    >
                      <CheckCircle2 size={13} className="text-[#D32F2F] shrink-0" />
                      {feat}
                    </motion.li>
                  ))}
                </ul>

                <Link
                  href="/franchise"
                  className="flex items-center justify-center gap-3 w-full py-4 bg-[#D32F2F] text-white font-black tracking-[0.25em] text-sm uppercase hover:bg-black transition-colors duration-300 group"
                >
                  START BOOKING
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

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
