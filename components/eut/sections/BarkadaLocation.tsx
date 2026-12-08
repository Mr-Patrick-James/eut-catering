"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import Link from 'next/link'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: 'easeOut' as const, delay: i * 0.1 },
  }),
}

export default function BarkadaLocation() {
  return (
    <section id="location" className="relative w-full bg-[#F9F9F9] py-24 md:py-32 overflow-hidden">

      {/* Dot grid bg */}
      <div className="absolute inset-0 bg-[radial-gradient(#00000008_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">

        {/* ── HEADER ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-80px" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div className="space-y-3">
            <motion.span
              variants={fadeUp}
              custom={0}
              className="inline-block px-3 py-1 bg-[#D32F2F] text-white text-[10px] font-black tracking-[0.35em] uppercase"
            >
              Find Us
            </motion.span>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-6xl md:text-[8rem] font-[1000] tracking-tighter leading-none uppercase"
            >
              <span className="text-black">OUR</span>{' '}
              <span className="text-[#D32F2F]">LOCATION</span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="max-w-xs text-sm font-semibold text-black/50 leading-relaxed"
          >
            Come visit us or book online — we're ready to serve your next celebration.
          </motion.p>
        </motion.div>

        {/* ── MAIN CONTENT ── */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* MAP — left 65% */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, ease: 'easeOut' as const }}
            className="w-full lg:w-[65%]"
          >
            <div className="border-2 border-black overflow-hidden shadow-[6px_6px_0px_0px_#FFD54F]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d965.7652627498!2d121.30193730000001!3d13.321707700000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bcc1aee4d46ba9%3A0xa7041e92dff79eb!2sEUT%20SNACK%20HOUSE!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph"
                width="100%"
                height="480"
                className="block md:hidden"
                style={{ border: 0, height: '260px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="EUT CaterEase Location"
              />
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d965.7652627498!2d121.30193730000001!3d13.321707700000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bcc1aee4d46ba9%3A0xa7041e92dff79eb!2sEUT%20SNACK%20HOUSE!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph"
                width="100%"
                height="480"
                className="hidden md:block"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="EUT CaterEase Location"
              />
            </div>
          </motion.div>

          {/* INFO PANEL — right 35% */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, ease: 'easeOut' as const, delay: 0.15 }}
            className="w-full lg:w-[35%] flex flex-col gap-5"
          >

            {/* Address card */}
            <div className="bg-white border-2 border-black p-7 space-y-5 shadow-[6px_6px_0px_0px_#000]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#D32F2F] flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-1">Address</p>
                  <p className="text-sm font-bold text-black leading-relaxed">
                    EUT Snack House<br />
                    Basa St, Naujan<br />
                    5204 Oriental Mindoro
                  </p>
                </div>
              </div>

              <div className="border-t border-black/10" />

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-black flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-1">Hours</p>
                  <p className="text-sm font-bold text-black leading-relaxed">
                    Mon – Sat: 8:00 AM – 8:00 PM<br />
                    Sunday: 9:00 AM – 6:00 PM
                  </p>
                </div>
              </div>

              <div className="border-t border-black/10" />

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#FFD54F] flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-black" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-1">Phone</p>
                  <p className="text-sm font-bold text-black">+63 960 606 7079</p>
                </div>
              </div>

              <div className="border-t border-black/10" />

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-black flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-1">Email</p>
                  <p className="text-sm font-bold text-black">eutsnackhouse@gmail.com</p>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <a
              href="https://www.google.com/maps/dir//EUT+SNACK+HOUSE,+Basa+St,+Naujan,+5204+Oriental+Mindoro"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-black text-white font-black tracking-[0.25em] text-sm uppercase hover:bg-[#D32F2F] transition-colors duration-300 border-2 border-black"
            >
              <MapPin size={15} />
              GET DIRECTIONS
            </a>

            <Link
              href="/franchise"
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#D32F2F] text-white font-black tracking-[0.25em] text-sm uppercase hover:bg-black transition-colors duration-300 border-2 border-[#D32F2F]"
            >
              BOOK AN EVENT
            </Link>

          </motion.div>
        </div>
      </div>
    </section>
  )
}
