"use client"

import React from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Landmark, TrendingUp, Store, ArrowRight, MapPin } from 'lucide-react'
import Link from 'next/link'
import FloatingIngredients from './FloatingIngredients'

// Catering Packages: three tiers based on event scale
const tiers = [
  { 
    name: "INTIMATE", 
    desc: "Perfect for birthdays, anniversaries, and small family gatherings up to 50 guests.", 
    space: "Up to 50 pax", 
    icon: Landmark 
  },
  { 
    name: "SOCIAL", 
    desc: "Ideal for debuts, reunions, and medium-scale celebrations up to 150 guests.", 
    space: "Up to 150 pax", 
    icon: Store 
  },
  { 
    name: "GRAND", 
    desc: "Full-scale catering for weddings, corporate events, and large gatherings.", 
    space: "150+ pax", 
    icon: TrendingUp 
  },
]

export default function BarkadaFranchise() {
  const { scrollYProgress } = useScroll();
  const yBlueprint = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="the-packages" className="relative w-full min-h-screen bg-[#FDFDFD] overflow-hidden py-24">
      
      {/* 1. LAYER: BLUEPRINT BACKGROUND */}
      <motion.div 
        style={{ y: yBlueprint }}
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:40px_40px]" />
      </motion.div>

      {/* 2. FILM GRAIN OVERLAY */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.03] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="container mx-auto px-6 md:px-12 relative z-20">
        
        {/* HEADER AREA */}
        <div className="max-w-4xl mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-1 bg-[#D32F2F] text-white text-xs font-[1000] tracking-[0.3em] uppercase transform -skew-x-12">
              Catering Options
            </span>
            <h2 className="text-6xl md:text-[8rem] font-[1000] text-black tracking-tighter uppercase leading-[0.8] mb-8">
              PLAN YOUR <br/>
              <span className="text-[#D32F2F]">EVENT</span>
            </h2>
            <p className="max-w-xl text-lg font-bold text-black/60 leading-relaxed italic border-l-4 border-[#FFD54F] pl-6">
              "Whether it's an intimate birthday or a grand corporate gathering, we have the perfect package for you."
            </p>
          </motion.div>
        </div>

        {/* 3. CATERING PACKAGES (Price-free cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative bg-white p-10 border-2 border-black shadow-[12px_12px_0px_0px_#000] group flex flex-col"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <tier.icon size={48} />
              </div>
              
              <h3 className="text-3xl font-[1000] text-black mb-2 tracking-tighter italic">{tier.name}</h3>
              <p className="text-[10px] font-black tracking-widest text-[#D32F2F] uppercase mb-6">Package Type</p>
              
              <p className="text-sm font-bold text-black/60 mb-8 flex-grow">
                {tier.desc}
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex justify-between items-end border-b border-black/10 pb-2">
                  <span className="text-[10px] font-black text-black/40 uppercase tracking-widest">Capacity</span>
                  <span className="text-sm font-bold text-black">{tier.space}</span>
                </div>
              </div>

              <Link 
                href="/book"
                className="h-12 w-full bg-black flex items-center justify-center text-white text-[10px] font-black tracking-[0.3em] group-hover:bg-[#D32F2F] transition-colors uppercase"
              >
                BOOK THIS PACKAGE
              </Link>
            </motion.div>
          ))}
        </div>

        {/* 4. THE PROCESS */}
        <div className="flex flex-col md:flex-row items-center gap-20">
          <div className="w-full md:w-1/2 relative h-[400px] md:h-[600px]">
            <motion.div 
              initial={{ rotate: -5 }}
              whileInView={{ rotate: -10 }}
              className="absolute inset-0 bg-gray-200 border-8 border-white shadow-2xl z-10 overflow-hidden transform -translate-x-4"
            >
               <Image src="/eut/assets/eut-process1.jpg" alt="Opening" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </motion.div>
            <motion.div 
              initial={{ rotate: 5 }}
              whileInView={{ rotate: 8 }}
              className="absolute inset-10 bg-gray-300 border-8 border-white shadow-2xl z-20 overflow-hidden"
            >
               <Image src="/eut/assets/eut-process2.jpg" alt="Training" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
            </motion.div>
          </div>

          <div className="w-full md:w-1/2 space-y-12">
            <h3 className="text-4xl md:text-5xl font-[1000] text-black tracking-tighter uppercase italic">
              Simple <span className="text-[#D32F2F]">Steps</span> to Book
            </h3>

            <div className="space-y-8">
              {[
                { title: "Browse Packages", desc: "Explore our catering packages and pick what suits your event." },
                { title: "Submit Request", desc: "Fill in your event details, preferred date, and package online." },
                { title: "Await Confirmation", desc: "Our team reviews your request and confirms within 24 hours." },
                { title: "Pay & Secure", desc: "Visit EUT Catering to pay the down payment and lock in your slot." },
              ].map((step, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full border-2 border-black flex-shrink-0 flex items-center justify-center text-xl font-[1000] text-black">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="text-lg text-[#D32F2F] font-bold uppercase tracking-tight">{step.title}</h4>
                    <p className="text-sm font-bold text-black/50">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 5. MAIN CALL TO ACTION */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 p-12 md:p-20 bg-black text-white relative overflow-hidden text-center flex flex-col items-center"
        >
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -right-20 w-64 h-64 bg-white/[0.05] rounded-full border-2 border-dashed border-white/20"
          />

          <h3 className="text-4xl md:text-7xl font-[1000] tracking-tighter uppercase leading-none mb-6 italic">
            SECURE YOUR <br/> <span className="text-[#FFD54F]">DATE</span>
          </h3>
          <p className="max-w-md text-xs md:text-sm font-black tracking-[0.4em] uppercase text-white/40 mb-12">
            Limited slots available per day. Book early to avoid conflicts.
          </p>

          <Link 
            href="/book"
            className="flex items-center gap-4 px-16 py-6 bg-[#D32F2F] text-white font-black tracking-[0.3em] text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-[10px_10px_0px_0px_rgba(255,213,79,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
          >
            BOOK YOUR EVENT NOW <ArrowRight size={18} />
          </Link>
        </motion.div>

      </div>
      
      {/* 6. FLOATING ASSETS */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 45, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-[20%] right-[-5%] w-40 h-40 opacity-10 blur-sm pointer-events-none"
      >
        <Image src="/eut/assets/fork.svg" alt="" fill sizes="160px" className="object-contain" />
      </motion.div>
      <FloatingIngredients intensity="medium" opacity={0.05} />
    </section>
  )
}
