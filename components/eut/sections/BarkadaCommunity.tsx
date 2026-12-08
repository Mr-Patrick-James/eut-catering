"use client"

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const carouselImages = [
  { src: '/eut/assets/eut-images/1.jpg',  alt: 'EUT Catering Event' },
  { src: '/eut/assets/eut-images/2.jpg',  alt: 'EUT Catering Setup' },
  { src: '/eut/assets/eut-images/3.jpg',  alt: 'EUT Food Spread' },
  { src: '/eut/assets/eut-images/4.jpg',  alt: 'EUT Table Setup' },
  { src: '/eut/assets/eut-images/5.jpg',  alt: 'EUT Buffet' },
  { src: '/eut/assets/eut-images/6.jpg',  alt: 'EUT Event Coverage' },
  { src: '/eut/assets/eut-images/7.jpg',  alt: 'EUT Celebration' },
  { src: '/eut/assets/eut-images/8.jpg',  alt: 'EUT Catering Team' },
  { src: '/eut/assets/eut-images/9.jpg',  alt: 'EUT Birthday Event' },
  { src: '/eut/assets/eut-images/10.jpg', alt: 'EUT Wedding Catering' },
  { src: '/eut/assets/eut-images/11.jpg', alt: 'EUT Corporate Event' },
  { src: '/eut/assets/eut-images/13.jpg', alt: 'EUT Debut Catering' },
  { src: '/eut/assets/eut-images/14.jpg', alt: 'EUT Food Presentation' },
  { src: '/eut/assets/eut-images/15.jpg', alt: 'EUT Event Styling' },
  { src: '/eut/assets/eut-images/17.jpg', alt: 'EUT Catering Spread' },
  { src: '/eut/assets/eut-images/18.jpg', alt: 'EUT Special Event' },
  { src: '/eut/assets/eut-images/19.jpg', alt: 'EUT Grand Setup' },
]

const tickerWords = ['EUT CATERING', 'EAT · UNWIND · TEA', 'BOOK YOUR EVENT', 'NAUJAN ORIENTAL MINDORO', 'EST. 2024']

export default function BarkadaCommunity() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [visibleCount, setVisibleCount] = useState(4)
  const total = carouselImages.length

  // Responsive visible count
  useEffect(() => {
    const update = () => setVisibleCount(window.innerWidth < 640 ? 2 : 4)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const next = useCallback(() => { setDirection(1);  setCurrent((p) => (p + 1) % total) }, [total])
  const prev = useCallback(() => { setDirection(-1); setCurrent((p) => (p - 1 + total) % total) }, [total])

  useEffect(() => {
    const t = setInterval(next, 3000)
    return () => clearInterval(t)
  }, [next])

  const getVisible = () => Array.from({ length: visibleCount }, (_, i) => (current + i) % total)

  return (
    <section id="our-events" className="relative w-full py-16 sm:py-24 md:py-32 bg-white overflow-hidden">

      <div className="container mx-auto px-5 sm:px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14 md:mb-16 space-y-3 sm:space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }} transition={{ duration: 0.5 }}
            className="text-[#D32F2F] font-black tracking-[0.4em] text-[10px] sm:text-xs uppercase block"
          >
            Event Gallery
          </motion.span>

          <div className="relative overflow-hidden">
            {["EVENTS WE'VE", 'SERVED'].map((line, i) => (
              <motion.h2 key={line}
                initial={{ y: 80, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: false }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
                className={`block text-4xl sm:text-6xl md:text-[8rem] font-[1000] text-black tracking-tighter uppercase leading-none ${i === 1 ? 'text-[#D32F2F] italic' : ''}`}
              >
                {line}
              </motion.h2>
            ))}
            <motion.div
              initial={{ width: 0 }} whileInView={{ width: '100%' }}
              viewport={{ once: false }} transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1.5 sm:h-2 bg-[#FFD54F] rounded-full z-[-1]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: false }} transition={{ delay: 0.4 }}
            className="text-black/40 font-black text-[10px] sm:text-xs tracking-[0.3em] uppercase max-w-xs sm:max-w-md"
          >
            Memories made at every table.{' '}
            <span className="text-black">#EUTCatering</span>
          </motion.p>
        </div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }} transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className={`grid gap-3 sm:gap-4 overflow-hidden ${visibleCount === 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
            {getVisible().map((imgIdx, pos) => (
              <AnimatePresence key={`${imgIdx}-${pos}`} mode="popLayout">
                <motion.div key={imgIdx}
                  initial={{ opacity: 0, x: direction * 60, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -60, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="group relative overflow-hidden border-2 border-black cursor-pointer"
                  style={{ aspectRatio: '4/5' }}
                >
                  <Image src={carouselImages[imgIdx].src} alt={carouselImages[imgIdx].alt}
                    fill sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end p-2 sm:p-4">
                    <span className="text-white text-[9px] sm:text-[10px] font-black tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {carouselImages[imgIdx].alt}
                    </span>
                  </div>
                  {pos % 2 === 0 && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-5 bg-[#FFD54F]/60 -rotate-2 z-10" />
                  )}
                </motion.div>
              </AnimatePresence>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mt-5 sm:mt-6">
            <button onClick={prev} className="w-9 h-9 sm:w-10 sm:h-10 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all shrink-0">
              <ChevronLeft size={15} />
            </button>
            <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap justify-center max-w-[200px] sm:max-w-none">
              {Array.from({ length: total }).map((_, i) => (
                <button key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                  className={`h-[3px] rounded-full transition-all duration-300 ${i === current ? 'w-5 sm:w-6 bg-[#D32F2F]' : 'w-1.5 sm:w-2 bg-black/20'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-9 h-9 sm:w-10 sm:h-10 bg-black text-white flex items-center justify-center hover:bg-[#D32F2F] transition-all shrink-0">
              <ChevronRight size={15} />
            </button>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-16 md:mt-20 relative group"
        >
          <div className="absolute inset-0 bg-[#D32F2F] translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
          <div className="relative p-7 sm:p-10 md:p-16 bg-black flex flex-col md:flex-row items-center justify-between gap-7 sm:gap-10 border-2 border-black">
            <div className="space-y-2 sm:space-y-3 text-center md:text-left">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-[1000] text-white tracking-tighter uppercase leading-none">
                HOSTED AN EVENT <br /><span className="text-[#FFD54F]">WITH US?</span>
              </h3>
              <p className="text-white/40 font-black tracking-[0.3em] text-[9px] sm:text-[10px] uppercase">
                Tag us to get featured in our event gallery
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full md:w-auto">
              <a href="https://www.facebook.com/profile.php?id=61553902061250" target="_blank" rel="noopener noreferrer"
                className="px-6 sm:px-10 py-4 sm:py-5 bg-[#D32F2F] text-white font-black tracking-[0.2em] text-xs uppercase hover:bg-white hover:text-black transition-all duration-300 text-center">
                FOLLOW ON FACEBOOK
              </a>
              <a href="https://www.facebook.com/profile.php?id=61553902061250" target="_blank" rel="noopener noreferrer"
                className="px-6 sm:px-10 py-4 sm:py-5 bg-transparent border-2 border-white/20 text-white font-black tracking-[0.2em] text-xs uppercase hover:border-[#FFD54F] hover:text-[#FFD54F] transition-all duration-300 text-center">
                VISIT OUR PAGE
              </a>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Ticker */}
      <div className="mt-12 sm:mt-16 md:mt-20 overflow-hidden border-y-2 border-black bg-[#D32F2F] py-2.5 sm:py-3 select-none">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap"
        >
          {[...tickerWords, ...tickerWords, ...tickerWords, ...tickerWords].map((word, i) => (
            <span key={i} className="text-white font-black text-xs sm:text-sm tracking-[0.3em] uppercase mx-5 sm:mx-8">
              {word} <span className="text-white/40 mx-1 sm:mx-2">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

    </section>
  )
}
