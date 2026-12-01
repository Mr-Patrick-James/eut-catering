"use client"

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import FloatingIngredients from './FloatingIngredients'

const communityImages = [
  { src: '/eut/assets/eut-event1.jpg', alt: 'Birthday Celebration', rotation: -3, y: 0 },
  { src: '/eut/assets/eut-event2.jpg', alt: 'Corporate Luncheon', rotation: 4, y: 40 },
  { src: '/eut/assets/eut-event3.jpg', alt: 'Wedding Reception', rotation: -2, y: -20 },
  { src: '/eut/assets/eut-event4.jpg', alt: 'Debut Celebration', rotation: 5, y: 20 },
]

export default function BarkadaCommunity() {
  return (
    <section id="our-events" className="relative w-full py-32 bg-white overflow-hidden">
      
      {/* 1. FILM GRAIN & TEXTURE */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.03] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="container mx-auto px-6 md:px-12 relative z-20">
        
        {/* HEADER AREA */}
        <div className="flex flex-col items-center text-center mb-24 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="text-[#D32F2F] font-black tracking-[0.4em] text-xs uppercase block mb-2">Event Gallery</span>
            <h2 className="text-6xl md:text-[9rem] font-[1000] text-black tracking-tighter uppercase leading-none">
              EVENTS WE&apos;VE <span className="text-[#D32F2F] italic">SERVED</span>
            </h2>
            
            {/* Hand-drawn underline effect */}
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-2 bg-[#FFD54F] rounded-full z-[-1]"
            />
          </motion.div>

          <p className="text-black/40 font-black text-[10px] md:text-xs tracking-[0.3em] uppercase max-w-md">
            Memories made at every table. See how we turn occasions into unforgettable experiences with <span className="text-black">#EUTCaterEase</span>
          </p>
        </div>

        {/* 2. SCATTERED POLAROID GALLERY */}
        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-12 min-h-[500px] items-center">
          {communityImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50, rotate: 0 }}
              whileInView={{ opacity: 1, y: img.y, rotate: img.rotation }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.8, type: 'spring' }}
              whileHover={{ 
                scale: 1.1, 
                rotate: 0, 
                zIndex: 50,
                transition: { duration: 0.2 } 
              }}
              className="relative group cursor-pointer"
            >
              {/* Polaroid Frame */}
              <div className="bg-white p-3 pb-12 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-black/5 transform transition-all duration-300 group-hover:shadow-[0_30px_60px_rgba(211,47,47,0.2)]">
                <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                  <Image 
                    src={img.src} 
                    alt={img.alt} 
                    fill 
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                  />
                  {/* Subtle gloss effect on the photo */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
                </div>
                
                {/* Handwritten-style Caption */}
                <div className="absolute bottom-3 left-0 w-full text-center">
                  <span className="font-serif italic text-black/40 text-[10px] md:text-xs tracking-tight">
                    {img.alt}
                  </span>
                </div>
              </div>

              {/* Decorative Tape on random images */}
              {idx % 2 === 0 && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-6 bg-[#FFD54F]/40 backdrop-blur-sm -rotate-3 z-10" />
              )}
            </motion.div>
          ))}
        </div>

        {/* 3. DYNAMIC CALL TO ACTION */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 relative group"
        >
          <div className="absolute inset-0 bg-[#D32F2F] translate-x-3 translate-y-3 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
          <div className="relative p-10 md:p-16 bg-black flex flex-col md:flex-row items-center justify-between gap-10 border-2 border-black">
            
            <div className="space-y-3 text-center md:text-left">
              <h3 className="text-4xl md:text-5xl font-[1000] text-white tracking-tighter uppercase leading-none">
                HOSTED AN EVENT <br/><span className="text-[#FFD54F]">WITH US?</span>
              </h3>
              <p className="text-white/40 font-black tracking-[0.3em] text-[10px] uppercase">
                Tag us to get featured in our event gallery
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <a 
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-[#D32F2F] text-white font-black tracking-[0.2em] text-xs uppercase hover:bg-white hover:text-black transition-all duration-300 text-center"
              >
                FOLLOW ON FACEBOOK
              </a>
              <a 
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-transparent border-2 border-white/20 text-white font-black tracking-[0.2em] text-xs uppercase hover:border-[#FFD54F] hover:text-[#FFD54F] transition-all duration-300 text-center"
              >
                VISIT OUR PAGE
              </a>
            </div>

            {/* Floating asset */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -right-10 w-24 h-24 opacity-20 hidden lg:block"
            >
               <img src="/eut/assets/leaf.svg" alt="" className="w-full h-full object-contain" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Background Decorative Large Text */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-[0.02]">
        <span className="text-[15rem] font-[1000] whitespace-nowrap uppercase italic">
          MEMORIES MEMORIES MEMORIES
        </span>
      </div>
      <FloatingIngredients intensity="medium" opacity={0.1} />
    </section>
  )
}
