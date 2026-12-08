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
    <section id="location" className="relative w-full bg-[#F9F9F9] py-16 sm:py-24 md:py-32 overflow-hidden">

      <div className="absolute inset-0 bg-[radial-gradient(#00000008_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

      <div className="container mx-auto px-5 sm:px-6 md:px-12 relative z-10">

        {/* Header */}
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: false, margin: '-80px' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14 md:mb-16"
        >
          <div className="space-y-2 sm:space-y-3">
            <motion.span variants={fadeUp} custom={0}
              className="inline-block px-3 py-1 bg-[#D32F2F] text-white text-[10px] font-black tracking-[0.35em] uppercase"
            >
              Find Us
            </motion.span>
            <motion.h2 variants={fadeUp} custom={1}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-[8rem] font-[1000] tracking-tighter leading-none uppercase"
            >
              <span className="text-black">OUR</span>{' '}
              <span className="text-[#D32F2F]">LOCATION</span>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} custom={2}
            className="max-w-xs text-sm font-semibold text-black/50 leading-relaxed"
          >
            Come visit us or book online — we're ready to serve your next celebration.
          </motion.p>
        </motion.div>

        {/* Main content */}
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }} transition={{ duration: 0.7, ease: 'easeOut' as const }}
            className="w-full lg:w-[65%]"
          >
            <div className="border-2 border-black overflow-hidden shadow-[4px_4px_0px_0px_#FFD54F] sm:shadow-[6px_6px_0px_0px_#FFD54F]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d965.7652627498!2d121.30193730000001!3d13.321707700000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bcc1aee4d46ba9%3A0xa7041e92dff79eb!2sEUT%20SNACK%20HOUSE!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph"
                width="100%"
                style={{ border: 0, display: 'block', height: 'clamp(220px, 40vw, 480px)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="EUT CaterEase Location"
              />
            </div>
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }} transition={{ duration: 0.7, ease: 'easeOut' as const, delay: 0.15 }}
            className="w-full lg:w-[35%] flex flex-col gap-4 sm:gap-5"
          >
            <div className="bg-white border-2 border-black p-5 sm:p-7 space-y-4 sm:space-y-5 shadow-[4px_4px_0px_0px_#000] sm:shadow-[6px_6px_0px_0px_#000]">

              {[
                {
                  bg: 'bg-[#D32F2F]', Icon: MapPin, iconClass: 'text-white',
                  label: 'Address',
                  content: <p className="text-xs sm:text-sm font-bold text-black leading-relaxed">EUT Snack House<br />Basa St, Naujan<br />5204 Oriental Mindoro</p>
                },
                {
                  bg: 'bg-black', Icon: Clock, iconClass: 'text-white',
                  label: 'Hours',
                  content: <p className="text-xs sm:text-sm font-bold text-black leading-relaxed">Mon – Sat: 8:00 AM – 8:00 PM<br />Sunday: 9:00 AM – 6:00 PM</p>
                },
                {
                  bg: 'bg-[#FFD54F]', Icon: Phone, iconClass: 'text-black',
                  label: 'Phone',
                  content: <p className="text-xs sm:text-sm font-bold text-black">+63 960 606 7079</p>
                },
                {
                  bg: 'bg-black', Icon: Mail, iconClass: 'text-white',
                  label: 'Email',
                  content: <p className="text-xs sm:text-sm font-bold text-black break-all">eutsnackhouse@gmail.com</p>
                },
              ].map(({ bg, Icon, iconClass, label, content }, i) => (
                <React.Fragment key={label}>
                  {i > 0 && <div className="border-t border-black/10" />}
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className={`w-9 h-9 sm:w-10 sm:h-10 ${bg} flex items-center justify-center shrink-0`}>
                      <Icon size={16} className={iconClass} />
                    </div>
                    <div>
                      <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-black/40 mb-1">{label}</p>
                      {content}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>

            <a
              href="https://www.google.com/maps/dir//EUT+SNACK+HOUSE,+Basa+St,+Naujan,+5204+Oriental+Mindoro"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 sm:gap-3 w-full py-3 sm:py-4 bg-black text-white font-black tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-sm uppercase hover:bg-[#D32F2F] transition-colors duration-300 border-2 border-black"
            >
              <MapPin size={14} />
              GET DIRECTIONS
            </a>

            <Link href="/franchise"
              className="flex items-center justify-center gap-2 sm:gap-3 w-full py-3 sm:py-4 bg-[#D32F2F] text-white font-black tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-sm uppercase hover:bg-black transition-colors duration-300 border-2 border-[#D32F2F]"
            >
              BOOK AN EVENT
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
