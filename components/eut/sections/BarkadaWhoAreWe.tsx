"use client"

import React from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Landmark, TrendingUp, Store } from 'lucide-react'
import Link from 'next/link'
import FloatingIngredients from './FloatingIngredients'

export default function BarkadaWhoAreWe() {
  const { scrollYProgress } = useScroll();
  const yText = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section id="who-are-we" className="relative w-full min-h-screen bg-white overflow-hidden py-24 flex items-center">
      
      {/* 1. Background Large Outlined Text (Parallax) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.h2 
          style={{ x: useTransform(scrollYProgress, [0, 1], [100, -100]) }}
          className="text-[15rem] md:text-[25rem] font-black text-black/[0.03] leading-none whitespace-nowrap"
        >
          OUR STORY OUR STORY OUR STORY
        </motion.h2>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Text Content */}
          <motion.div 
            style={{ y: yText }}
            className="w-full md:w-1/2 space-y-6"
          >
            <div className="inline-block px-4 py-1 bg-[#D32F2F] text-white text-xs font-black tracking-[0.3em] uppercase transform -skew-x-12">
              2024 — 2026
            </div>
            
            <h2 className="text-6xl md:text-8xl font-black text-black tracking-tighter leading-[0.85]">
              MORE THAN <br />
              <span className="text-[#D32F2F]">JUST CATERING.</span>
            </h2>

            <div className="space-y-6 max-w-lg">
              <p className="text-lg md:text-xl text-black/80 leading-relaxed font-bold border-l-4 border-[#FFD54F] pl-6">
                "EUT stands for Eat, Unwind, Tea — where every event becomes a memory worth savoring. We bring flavor, care, and elegance to your most special moments."
              </p>
              
              <p className="text-base md:text-lg text-black/60 leading-relaxed font-medium pl-7">
                Whether it's an intimate gathering or a grand celebration, EUT Catering delivers personalized packages crafted with passion and precision.
              </p>
            </div>

            {/* Custom Interactive Element */}
            <Link href="/about">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="relative w-fit cursor-pointer group"
              >
                <div className="absolute inset-0 bg-black rounded-none translate-x-2 translate-y-2 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
                <div className="relative px-8 py-4 bg-[#FFD54F] text-black font-black tracking-widest text-sm border-2 border-black">
                  LEARN OUR STORY
                </div>
              </motion.div>
            </Link>
          </motion.div>

          {/* 2. Creative Image Composition (The "Scrapbook" look) */}
          <div className="w-full md:w-1/2 relative h-[500px] md:h-[650px]">
            {/* Main Image */}
            <motion.div 
              initial={{ opacity: 0, rotate: -5 }}
              whileInView={{ opacity: 1, rotate: 2 }}
              viewport={{ once: true }}
              className="absolute top-10 left-0 w-4/5 h-4/5 border-[12px] border-white shadow-2xl z-20 overflow-hidden"
            >
              <Image
                src="/eut/assets/eut-images/0.jpg"
                alt="EUT Catering Story"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>

            {/* Floating Detail Image */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute bottom-0 right-0 w-3/5 h-1/2 border-[8px] border-white shadow-xl z-30 hidden md:block"
            >
              <Image
                src="/eut/assets/eut-images/7.jpg"
                alt="Inside EUT Catering"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </motion.div>

            {/* 3. Floating Assets (Tying back to Hero) */}
            <FloatingIngredients intensity="medium" opacity={0.1} />
          </div>

        </div>
      </div>

      {/* Rough Edge Graphic (Bottom) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden opacity-10 leading-none">
        <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="w-full h-12" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L0,16 Q30,24 60,14 Q90,4 120,18 Q150,28 180,12 Q210,0 240,20 Q270,28 300,10 Q330,2 360,18 Q390,26 420,8 Q450,0 480,16 Q510,26 540,12 Q570,2 600,20 Q630,28 660,10 Q690,0 720,18 Q750,26 780,8 Q810,2 840,20 Q870,28 900,12 Q930,0 960,18 Q990,26 1020,10 Q1050,2 1080,20 Q1110,28 1140,12 Q1170,2 1200,16 L1200,0 Z" fill="currentColor"/>
        </svg>
      </div>
    </section>
  )
}
