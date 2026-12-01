"use client"

import React from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Utensils, Flame, Users2, Quote, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import FloatingIngredients from '@/components/barkada/sections/FloatingIngredients'

const traditionSteps = [
  {
    title: "THE 48-HOUR RISE",
    subtitle: "Patience is our Secret",
    desc: "Our dough isn't rushed. We use a cold-fermentation process that takes 48 hours, resulting in a crust that is light, airy, and carries a distinct sourdough-like complexity.",
    icon: Utensils,
    img: "/barkada/assets/dough-process.png",
    color: "#FFD54F"
  },
  {
    title: "THE BLISTERED CRUST",
    subtitle: "Respect the Flame",
    desc: "We bake at extreme temperatures. This creates 'leopard spotting'—those beautiful dark blisters that signal a perfectly charred, gourmet crust that stays crisp under our heavy toppings.",
    icon: Flame,
    img: "/barkada/assets/oven-fire.png",
    color: "#D32F2F"
  },
  {
    title: "THE SHARING SPIRIT",
    subtitle: "Friends into Family",
    desc: "In the Philippines, a meal is a meeting. Our pizzas are sized and sliced specifically for the 'Barkada'—designed to be the center of the table and the center of the conversation.",
    icon: Users2,
    img: "/barkada/assets/barkada.png",
    color: "#000000"
  }
]

export default function BarkadaTradition() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="bg-[#FDFDFD] min-h-screen relative overflow-hidden">
      <FloatingIngredients intensity="medium" opacity={0.05} />
      {/* HERO SECTION: TRADITION */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-black">
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <Image
            src="/barkada/assets/tradition-hero.png"
            alt="Flour being tossed"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        <div className="absolute top-10 left-10 z-20">
          <Link href="/#who-are-we" className="inline-flex items-center gap-2 text-white/60 hover:text-white font-black text-[10px] tracking-widest uppercase transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back home
          </Link>
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-block px-4 py-1 bg-[#FFD54F] text-black text-xs font-black tracking-[0.5em] uppercase mb-6"
          >
            Rooted in Flavor
          </motion.span>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-9xl font-[1000] text-white tracking-tighter uppercase leading-none"
          >
            THE <span className="text-[#D32F2F]">TRADITION</span>
          </motion.h1>
        </div>
      </section>

      {/* TACTILE STORY SECTIONS */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="max-w-5xl mx-auto space-y-32">
          {traditionSteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
            >
              {/* Image Side with "Sticky" feel */}
              <div className="w-full md:w-1/2 relative group">
                <div
                  className="absolute inset-0 border-2 border-black translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"
                  style={{ backgroundColor: step.color + '20' }}
                />
                <div className="relative aspect-square border-2 border-black overflow-hidden bg-gray-100">
                  <Image src={step.img} alt={step.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-white border-2 border-black flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform">
                  <step.icon size={32} className="text-black" />
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2 space-y-6">
                <span className="text-sm font-black tracking-[0.3em] text-[#D32F2F] uppercase">
                  Part 0{idx + 1}
                </span>
                <h2 className="text-4xl md:text-6xl font-[1000] text-black tracking-tighter uppercase leading-none">
                  {step.title}
                </h2>
                <h3 className="text-xl font-bold italic text-black/40">
                  {step.subtitle}
                </h3>
                <p className="text-lg text-black/70 leading-relaxed font-medium">
                  {step.desc}
                </p>
                <div className="w-20 h-1 bg-black" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MANIFESTO QUOTE */}
      <section className="bg-white py-32 border-y-4 border-black relative overflow-hidden">
        <div className="absolute top-10 left-10 opacity-5">
          <Quote size={200} fill="currentColor" />
        </div>
        <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
          <h2 className="text-3xl md:text-5xl font-black italic text-black leading-tight">
            "We believe that the best pizza is the one shared with the people who know your stories best. Our tradition isn't just about recipes; it's about preserving the art of hanging out."
          </h2>
          <p className="mt-8 font-black uppercase tracking-[0.4em] text-[#D32F2F]">
            — The Barkada Founders
          </p>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-24 text-center">
        <h3 className="text-3xl md:text-4xl font-[1000] italic uppercase tracking-tighter text-black mb-8">
          Ready to taste the tradition?
        </h3>
        <Link
          href="/#the-menu"
          className="inline-block px-12 py-5 bg-black text-white font-black tracking-widest text-sm shadow-[8px_8px_0px_0px_#D32F2F] hover:shadow-none transition-all"
        >
          VIEW OUR MENU
        </Link>
      </section>
    </div>
  )
}
