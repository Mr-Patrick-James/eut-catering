"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react'
import Link from 'next/link'
import EUTLogo from '@/components/eut/EUTLogo'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const, delay: i * 0.08 },
  }),
}

const navLinks = [
  { label: 'Home',      href: '/#hero' },
  { label: 'About',     href: '/#about' },
  { label: 'Menu',      href: '/menu' },
  { label: 'Franchise', href: '/franchise' },
  { label: 'Location',  href: '/#location' },
]

export default function BarkadaFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative w-full bg-black text-white overflow-hidden">

      {/* Top accent bar */}
      <div className="h-1.5 w-full bg-[#D32F2F]" />

      <div className="container mx-auto px-6 md:px-12 py-16 md:py-20">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8"
        >

          {/* ── BRAND COLUMN ── */}
          <motion.div variants={fadeUp} custom={0} className="flex flex-col gap-5">
            <EUTLogo size="md" dark />
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Eat, Unwind, Tea — bringing joy to every celebration through honest food and heartfelt service.
            </p>
            {/* Social icons */}
            <div className="flex gap-3 mt-1">
              <a
                href="https://www.facebook.com/eutsnackhouse"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 border-2 border-white/20 flex items-center justify-center hover:bg-[#D32F2F] hover:border-[#D32F2F] transition-colors duration-200"
              >
                <Facebook size={15} />
              </a>
              <a
                href="https://www.instagram.com/eutsnackhouse"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 border-2 border-white/20 flex items-center justify-center hover:bg-[#D32F2F] hover:border-[#D32F2F] transition-colors duration-200"
              >
                <Instagram size={15} />
              </a>
            </div>
          </motion.div>

          {/* ── NAVIGATION COLUMN ── */}
          <motion.div variants={fadeUp} custom={1} className="flex flex-col gap-5">
            <h3 className="text-[10px] font-black uppercase tracking-[0.35em] text-[#FFD54F]">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-white/60 hover:text-white transition-colors duration-200 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* ── CONTACT COLUMN ── */}
          <motion.div variants={fadeUp} custom={2} className="flex flex-col gap-5">
            <h3 className="text-[10px] font-black uppercase tracking-[0.35em] text-[#FFD54F]">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[#D32F2F] mt-0.5 shrink-0" />
                <span className="text-sm text-white/60 leading-relaxed">
                  Basa St, Naujan<br />5204 Oriental Mindoro
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-[#D32F2F] shrink-0" />
                <a
                  href="tel:+639606067079"
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  +63 960 606 7079
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-[#D32F2F] shrink-0" />
                <a
                  href="mailto:eutsnackhouse@gmail.com"
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  eutsnackhouse@gmail.com
                </a>
              </li>
            </ul>
          </motion.div>

        </motion.div>

        {/* ── BOTTOM BAR ── */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30 font-semibold tracking-wide text-center sm:text-left">
            © {year} EUT CaterEase. All rights reserved.
          </p>
          <p className="text-xs text-white/20 font-semibold tracking-wide text-center sm:text-right">
            Eat · Unwind · Tea
          </p>
        </div>

      </div>
    </footer>
  )
}
