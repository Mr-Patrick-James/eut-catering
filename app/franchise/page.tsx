"use client"

export const dynamic = 'force-dynamic'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, MapPin, Phone, Mail, CheckCircle2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function CateringReservationInquiry() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  /* ─────────────────── SUCCESS STATE ─────────────────── */
  if (submitted) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' as const }}
          className="max-w-lg w-full bg-black border border-white/10 p-14 text-center rounded-sm"
        >
          {/* Checkmark circle */}
          <div className="w-24 h-24 rounded-full border-4 border-[#D32F2F] flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} className="text-[#D32F2F]" />
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase leading-tight mb-4">
            RESERVATION<br />SUBMITTED!
          </h2>

          <p className="text-white/60 text-sm font-medium leading-relaxed mb-10">
            Thank you for reaching out to <span className="text-white font-bold">EUT CaterEase</span>. Our team will review your inquiry and get back to you within 24 hours to confirm the details of your event.
          </p>

          <Link
            href="/#the-packages"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#FFD54F] text-black font-black tracking-widest text-xs uppercase hover:bg-yellow-300 transition-colors"
          >
            <ArrowLeft size={14} /> BACK TO PACKAGES
          </Link>
        </motion.div>
      </div>
    )
  }

  /* ─────────────────── MAIN PAGE ─────────────────── */
  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-hidden">

      {/* ══════════════ LEFT PANEL ══════════════ */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' as const }}
        className="relative lg:w-1/2 bg-black flex flex-col justify-center px-10 md:px-16 py-20 lg:py-0 overflow-hidden"
      >
        {/* Diagonal red accent stripe */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="absolute bg-[#D32F2F]/20"
            style={{
              width: '160%',
              height: '55%',
              top: '-10%',
              left: '-30%',
              transform: 'rotate(-18deg)',
              transformOrigin: 'left center',
            }}
          />
        </div>

        {/* Watermark vertical text */}
        <span
          className="absolute select-none pointer-events-none font-black text-white/[0.03] tracking-widest uppercase whitespace-nowrap"
          style={{
            fontSize: 'clamp(60px, 10vw, 100px)',
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            right: '-20px',
            top: '50%',
            translate: '0 -50%',
          }}
          aria-hidden="true"
        >
          EUT CATEREASE
        </span>

        {/* Back link */}
        <Link
          href="/#the-packages"
          className="relative z-10 inline-flex items-center gap-2 text-white/40 hover:text-white font-bold text-[10px] tracking-widest uppercase mb-12 transition-colors group self-start"
        >
          <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
          Back to Packages
        </Link>

        {/* Main heading */}
        <div className="relative z-10 space-y-6 mb-14">
          <p className="text-[#D32F2F] font-black text-xs tracking-[0.4em] uppercase">
            EUT CaterEase — Eat, Unwind, Tea
          </p>
          <h1
            className="font-black text-white uppercase leading-none tracking-tighter"
            style={{ fontSize: 'clamp(52px, 7vw, 88px)' }}
          >
            BOOK YOUR<br />
            <span className="text-[#D32F2F]">EVENT</span>
          </h1>
          <p className="text-white/50 text-sm font-medium max-w-xs leading-relaxed">
            Fill in the form and our events team will craft a catering experience tailored to your celebration.
          </p>
        </div>

        {/* Contact info rows */}
        <div className="relative z-10 space-y-5">
          {[
            {
              icon: <Mail size={16} className="text-white" />,
              label: 'Email',
              value: 'eutsnackhouse@gmail.com',
            },
            {
              icon: <Phone size={16} className="text-white" />,
              label: 'Phone',
              value: '+63 960 606 7079',
            },
            {
              icon: <MapPin size={16} className="text-white" />,
              label: 'Address',
              value: 'Basa St, Naujan, 5204 Oriental Mindoro',
            },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-9 h-9 bg-[#D32F2F] flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="text-white/30 text-[9px] font-black uppercase tracking-widest">
                  {item.label}
                </p>
                <p className="text-white text-sm font-semibold">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ══════════════ RIGHT PANEL (FORM) ══════════════ */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' as const, delay: 0.1 }}
        className="lg:w-1/2 bg-white flex items-center justify-center px-8 md:px-14 py-16"
      >
        <div className="w-full max-w-xl">
          <h2 className="text-2xl font-black text-black uppercase tracking-tight mb-8">
            Reservation Inquiry
          </h2>

          <form onSubmit={handleSubmit} className="space-y-10">

            {/* ── SECTION 01: Contact Details ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="border-l-4 border-[#D32F2F] pl-5 space-y-6"
            >
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">
                01 — Contact Details
              </p>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-black/40">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Juan dela Cruz"
                  className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold text-black placeholder:text-black/20 bg-transparent transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="juan@example.com"
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold text-black placeholder:text-black/20 bg-transparent transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+63 9XX XXX XXXX"
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold text-black placeholder:text-black/20 bg-transparent transition-colors"
                  />
                </div>
              </div>
            </motion.div>

            {/* ── SECTION 02: Event Details ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="border-l-4 border-[#D32F2F] pl-5 space-y-6"
            >
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">
                02 — Event Details
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">
                    Event Type
                  </label>
                  <select
                    required
                    defaultValue=""
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold text-black bg-transparent appearance-none cursor-pointer transition-colors"
                  >
                    <option value="" disabled>Select type</option>
                    <option value="birthday">Birthday</option>
                    <option value="debut">Debut</option>
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">
                    Event Date
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold text-black bg-transparent transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    placeholder="e.g. 80"
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold text-black placeholder:text-black/20 bg-transparent transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">
                    Preferred Package
                  </label>
                  <select
                    required
                    defaultValue=""
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold text-black bg-transparent appearance-none cursor-pointer transition-colors"
                  >
                    <option value="" disabled>Select package</option>
                    <option value="intimate">Intimate — up to 50 pax</option>
                    <option value="social">Social — up to 150 pax</option>
                    <option value="grand">Grand — 150+ pax</option>
                    <option value="corporate">Corporate Custom</option>
                  </select>
                </div>
              </div>
            </motion.div>

            {/* ── SECTION 03: Message ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="border-l-4 border-[#D32F2F] pl-5 space-y-4"
            >
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">
                03 — Special Requests
              </p>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-black/40">
                  Message / Special Requests
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about dietary restrictions, theme, venue, or anything we should know…"
                  className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold text-black placeholder:text-black/20 bg-transparent resize-none transition-colors"
                />
              </div>
            </motion.div>

            {/* Submit */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <button
                type="submit"
                className="w-full py-5 bg-[#D32F2F] text-white font-black tracking-[0.25em] text-sm uppercase flex items-center justify-center gap-3 hover:bg-black transition-colors shadow-[6px_6px_0px_0px_#FFD54F] hover:shadow-[3px_3px_0px_0px_#FFD54F] active:shadow-none"
              >
                SEND RESERVATION INQUIRY <Send size={16} />
              </button>
            </motion.div>

          </form>
        </div>
      </motion.div>

    </div>
  )
}
