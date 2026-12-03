"use client"

export const dynamic = 'force-dynamic'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Check, X, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import type { Package, PackageChecklistItem } from '@/lib/supabase'

const BORDER_COLORS: Record<string, string> = {
  'Wedding Cater Package':   '#D32F2F',
  'Debut Cater Package':     '#FFD54F',
  'Birthday Cater Package':  '#D32F2F',
  'Corporate Cater Package': '#000000',
}

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80'

function ChecklistModal({ pkg, onClose }: { pkg: Package; onClose: () => void }) {
  const checklist: PackageChecklistItem[] = pkg.checklist ?? []
  const borderColor = BORDER_COLORS[pkg.name] ?? '#000'

  return (
    <div className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm flex items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_#000] border-4 border-black"
      >
        {/* Modal header */}
        <div className="sticky top-0 bg-white z-10 flex items-start justify-between p-6 border-b-2 border-black">
          <div>
            <span className="text-[9px] font-black tracking-[0.3em] uppercase text-[#D32F2F] block mb-1">
              EUT CATEREASE — PACKAGE CHECKLIST
            </span>
            <h2 className="text-2xl font-[1000] uppercase tracking-tighter leading-none">{pkg.name}</h2>
            <p className="text-xs font-black text-black/40 uppercase tracking-widest mt-1">{pkg.capacity}</p>
          </div>
          <button onClick={onClose}
            className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shrink-0 ml-4">
            <X size={16} strokeWidth={3} />
          </button>
        </div>

        {/* Checklist table */}
        <div className="p-6">
          {/* Accent bar */}
          <div className="h-2 w-full mb-6" style={{ backgroundColor: borderColor }} />

          <table className="w-full text-left border-collapse">
            <thead>
              <tr style={{ backgroundColor: borderColor }}>
                <th className="px-3 py-2 text-[10px] font-black uppercase tracking-widest"
                  style={{ color: borderColor === '#FFD54F' ? '#000' : '#fff', width: '60px' }}>
                  QTY
                </th>
                <th className="px-3 py-2 text-[10px] font-black uppercase tracking-widest"
                  style={{ color: borderColor === '#FFD54F' ? '#000' : '#fff' }}>
                  ITEM
                </th>
                <th className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-right"
                  style={{ color: borderColor === '#FFD54F' ? '#000' : '#fff' }}>
                  CHARGE IF LOST / DAMAGE
                </th>
              </tr>
            </thead>
            <tbody>
              {checklist.map((row, i) => (
                <tr key={i} className={`border-b border-black/10 ${i % 2 === 0 ? 'bg-white' : 'bg-black/[0.02]'}`}>
                  <td className="px-3 py-2 text-xs font-black text-black/50">{row.qty}</td>
                  <td className="px-3 py-2 text-xs font-semibold text-black uppercase">{row.item}</td>
                  <td className="px-3 py-2 text-xs font-black text-right text-black/70">
                    {row.charge ? (row.charge === 'N/A' ? 'N/A' : `₱${row.charge}`) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Motif */}
          {pkg.motif && (
            <div className="mt-4 px-3 py-2 bg-[#FFD54F] border-2 border-black">
              <span className="text-[10px] font-black uppercase tracking-widest">MOTIF: {pkg.motif}</span>
            </div>
          )}

          {/* Received by footer */}
          <div className="mt-6 pt-4 border-t-2 border-black grid grid-cols-2 gap-8">
            <div>
              <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mb-6">Received by:</p>
              <div className="border-b border-black" />
              <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mt-1">Name / Signature / Date</p>
            </div>
            <div>
              <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mb-6">E.U.T. Staff:</p>
              <div className="border-b border-black" />
              <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mt-1">Name / Signature / Date</p>
            </div>
          </div>

          {/* CTA */}
          <Link href="/franchise"
            className="mt-6 flex items-center justify-center gap-2 w-full py-4 bg-[#D32F2F] text-white font-black tracking-widest uppercase text-[11px] hover:bg-black transition-colors">
            INQUIRE ABOUT THIS PACKAGE <ChevronRight size={14} />
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default function PackagesPage() {
  const [packages, setPackages]         = useState<Package[]>([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading]           = useState(true)
  const [viewPkg, setViewPkg]           = useState<Package | null>(null)

  useEffect(() => {
    supabase
      .from('packages')
      .select('*')
      .eq('status', 'Available')
      .order('sort_order')
      .then(({ data }) => {
        if (data) setPackages(data)
        setLoading(false)
      })
  }, [])

  const categories = ['All', ...packages.map(p => p.name)]
  const filtered = activeCategory === 'All'
    ? packages
    : packages.filter(p => p.name === activeCategory)

  return (
    <main className="min-h-screen bg-[#FAFAFA] pt-32 pb-0 relative overflow-hidden">

      {/* Background deco */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute w-[200%] h-40 bg-[#D32F2F]/[0.03] -left-1/2 top-1/3" style={{ transform: "rotate(-6deg)" }} />
        <div className="absolute w-[200%] h-24 bg-[#D32F2F]/[0.03] -left-1/2 top-2/3" style={{ transform: "rotate(-6deg)" }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">

        {/* BACK */}
        <Link href="/#the-packages"
          className="inline-flex items-center gap-2 text-black/50 hover:text-[#D32F2F] font-black text-[10px] tracking-widest uppercase mb-14 transition-colors group">
          <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
          Back to Sections
        </Link>

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end gap-8 md:gap-16 mb-16">
          <div className="shrink-0">
            <h1 className="text-7xl md:text-[9rem] font-[1000] tracking-tighter leading-none uppercase">
              <span className="block text-black">CATERING</span>
              <span className="block text-[#D32F2F]">PACKAGES</span>
            </h1>
          </div>
          <div className="flex flex-col gap-4 max-w-xs pb-2">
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
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-[11px] font-black tracking-widest uppercase border-2 border-black transition-all ${
                activeCategory === cat ? 'bg-black text-white' : 'bg-white text-black hover:bg-black/5'
              }`}>
              {cat === 'All' ? 'All' : cat.replace(' Package', '')}
            </button>
          ))}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex justify-center py-24">
            <div className="w-10 h-10 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
          </div>
        )}

        {/* PACKAGE CARDS */}
        {!loading && (
          <div className="flex flex-col gap-10 mb-0">
            <AnimatePresence mode="popLayout">
              {filtered.map((pkg) => {
                const borderColor = BORDER_COLORS[pkg.name] ?? '#000000'
                const imgSrc = pkg.image_url || FALLBACK_IMAGE
                const includes = pkg.includes ?? []
                const checklist = pkg.checklist ?? []

                return (
                  <motion.div layout key={pkg.id}
                    initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3, ease: "easeOut" }}
                    className="relative bg-white shadow-sm overflow-hidden flex flex-col md:flex-row"
                    style={{ borderLeft: `4px solid ${borderColor}` }}
                  >
                    {/* IMAGE */}
                    <div className="relative w-full md:w-[36%] h-64 md:h-auto shrink-0">
                      <Image src={imgSrc} alt={pkg.name} fill className="object-cover" />
                      <div className="absolute inset-0 opacity-20" style={{ backgroundColor: borderColor }} />
                    </div>

                    {/* CONTENT */}
                    <div className="relative flex flex-col justify-between gap-5 p-8 flex-1">

                      {/* Tier badge */}
                      {pkg.tier && (
                        <div className="absolute top-5 right-6" style={{ transform: "rotate(-6deg)" }}>
                          <span className="inline-block px-3 py-1 text-[9px] font-[1000] tracking-widest uppercase text-white"
                            style={{ backgroundColor: borderColor === '#FFD54F' ? '#000' : borderColor }}>
                            {pkg.tier}
                          </span>
                        </div>
                      )}

                      <div>
                        <h2 className="text-3xl md:text-4xl font-[1000] tracking-tighter uppercase leading-none mb-1 pr-20">
                          {pkg.name}
                        </h2>
                        <p className="text-[13px] font-black text-[#D32F2F] uppercase tracking-widest mb-1">{pkg.capacity}</p>
                        {pkg.ideal_for && (
                          <p className="text-[11px] font-black text-black/40 uppercase tracking-widest mb-3">{pkg.ideal_for}</p>
                        )}
                        <p className="text-[13px] text-black/60 leading-relaxed mb-5 max-w-xl">{pkg.description}</p>

                        {/* Short inclusions list — first 4 only */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 mb-2">
                          {includes.slice(0, 4).map((item, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <Check size={12} className="text-[#D32F2F] shrink-0" strokeWidth={3} />
                              <span className="text-[11px] font-semibold text-black/70 uppercase tracking-wide">{item}</span>
                            </div>
                          ))}
                        </div>

                        {/* Show checklist count teaser */}
                        {checklist.length > 0 && (
                          <p className="text-[10px] font-black text-black/30 uppercase tracking-widest mt-2">
                            + {checklist.length} items in full checklist
                          </p>
                        )}
                      </div>

                      {/* ACTIONS */}
                      <div className="flex flex-wrap items-center gap-3">
                        {checklist.length > 0 && (
                          <button onClick={() => setViewPkg(pkg)}
                            className="flex items-center gap-2 border-2 border-black px-5 py-2.5 text-[10px] font-[1000] tracking-widest uppercase hover:bg-black hover:text-white transition-colors">
                            VIEW FULL CHECKLIST <ChevronRight size={12} />
                          </button>
                        )}
                        <Link href="/franchise"
                          className="inline-block bg-black text-white text-[10px] font-[1000] tracking-widest uppercase px-5 py-2.5 hover:bg-[#D32F2F] transition-colors">
                          INQUIRE NOW
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* CTA BOTTOM BAR */}
      <div className="relative z-10 mt-24 w-full bg-black px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <p className="text-[11px] font-black tracking-widest uppercase text-white/40 mb-2">Can&apos;t find what you need?</p>
          <h3 className="text-3xl md:text-5xl font-[1000] tracking-tighter text-white uppercase leading-none">NEED A CUSTOM PACKAGE?</h3>
        </div>
        <Link href="/franchise"
          className="shrink-0 inline-block bg-[#D32F2F] text-white text-[11px] font-[1000] tracking-widest uppercase px-10 py-4 hover:bg-black transition-colors">
          CONTACT US
        </Link>
      </div>

      {/* CHECKLIST MODAL */}
      <AnimatePresence>
        {viewPkg && <ChecklistModal pkg={viewPkg} onClose={() => setViewPkg(null)} />}
      </AnimatePresence>

    </main>
  )
}
