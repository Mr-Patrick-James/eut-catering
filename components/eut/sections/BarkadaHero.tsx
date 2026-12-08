"use client"

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import FloatingIngredients from './FloatingIngredients'
import AuthModal from '@/components/eut/AuthModal'

const navLinks = [
  { name: 'OUR STORY', href: '#who-are-we', desc: 'WHO ARE WE' },
  { name: 'OUR SERVICES', href: '#what-we-offer', desc: 'WHAT WE OFFER' },
  { name: 'EVENTS & GALLERY', href: '#our-events', desc: 'OUR EVENTS' },
  { name: 'CATERING PACKAGES', href: '#the-packages', desc: 'CATERING PACKAGES' },
]

// 🚨 PRANK COMPONENT — REMOVE BEFORE LAUNCH 🚨
function PrankGate() {
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 })
  const [runCount, setRunCount] = useState(0)
  const [shakeMsg, setShakeMsg] = useState('')
  const messages = [
    'NICE TRY 💀',
    'NOT TODAY 😭',
    'PAY FIRST BRO 🔒',
    'HAHAHAHA NOOO 💸',
    'STILL NO 😂',
    'BRO JUST PAY 😤',
    'THE BUTTON IS SHY 🏃',
    'CATCH ME IF U CAN 👻',
  ]

  // Block keyboard shortcuts — Escape, F12, Ctrl+U, Ctrl+S, Ctrl+Shift+I
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.key === 'Escape' ||
        e.key === 'F12' ||
        (e.ctrlKey && ['u', 's', 'i', 'j', 'c'].includes(e.key.toLowerCase())) ||
        (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(e.key.toLowerCase()))
      ) {
        e.preventDefault()
        e.stopPropagation()
        setShakeMsg('🔒 DevTools? Really bro?')
        setTimeout(() => setShakeMsg(''), 2000)
      }
    }
    window.addEventListener('keydown', handleKey, true)

    // Push fake history so back button doesn't escape
    window.history.pushState(null, '', window.location.href)
    const handlePop = () => {
      window.history.pushState(null, '', window.location.href)
      setShakeMsg('🔒 Back button? Nope.')
      setTimeout(() => setShakeMsg(''), 2000)
    }
    window.addEventListener('popstate', handlePop)

    return () => {
      window.removeEventListener('keydown', handleKey, true)
      window.removeEventListener('popstate', handlePop)
    }
  }, [])

  const runAway = () => {
    const margin = 80
    const maxX = Math.min(window.innerWidth * 0.35, 160)
    const maxY = Math.min(window.innerHeight * 0.25, 120)
    const newX = (Math.random() > 0.5 ? 1 : -1) * (margin + Math.random() * maxX)
    const newY = (Math.random() > 0.5 ? 1 : -1) * (margin * 0.3 + Math.random() * maxY)
    setBtnPos({ x: newX, y: newY })
    setRunCount(c => c + 1)
    setShakeMsg(messages[runCount % messages.length])
    setTimeout(() => setShakeMsg(''), 1500)
  }

  return (
    <>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none" />

      {/* Floating taunting message */}
      <AnimatePresence>
        {shakeMsg && (
          <motion.p
            key={shakeMsg + runCount}
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] bg-[#FFD54F] border-4 border-black px-6 py-3 font-black text-sm uppercase tracking-widest text-black shadow-[4px_4px_0px_0px_#000]"
          >
            {shakeMsg}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Lock icon */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="w-20 h-20 bg-[#FFD54F] border-4 border-black flex items-center justify-center mb-6 shadow-[6px_6px_0px_0px_#D32F2F]"
      >
        <span className="text-4xl">🔒</span>
      </motion.div>

      <motion.h1
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-white leading-none mb-2"
      >
        EUT <span className="text-[#FFD54F]">PRO</span>
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-[#D32F2F] font-black text-xs tracking-[0.4em] uppercase mb-8"
      >
        PREMIUM PLAN REQUIRED
      </motion.p>

      {/* Fake plan card */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-sm bg-white border-4 border-black shadow-[8px_8px_0px_0px_#FFD54F] mb-8"
      >
        <div className="bg-[#D32F2F] px-6 py-3 flex items-center justify-between">
          <span className="text-white font-black text-xs tracking-widest uppercase">EUT CaterEase Pro</span>
          <span className="text-[#FFD54F] font-black text-xs">★★★★★</span>
        </div>
        <div className="p-6 space-y-3">
          {[
            '✅ Unlimited Event Bookings',
            '✅ Access to All Packages',
            '✅ Priority Confirmation',
            '✅ Exclusive Menu Selection',
            '✅ VIP Customer Support',
          ].map((f) => (
            <p key={f} className="text-xs font-bold text-black/70 text-left">{f}</p>
          ))}
          <div className="border-t-2 border-dashed border-black/20 pt-3">
            <p className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-1">One-time payment</p>
            <p className="text-4xl font-black text-black tracking-tighter">
              ₱9,999<span className="text-sm text-black/30">/lifetime</span>
            </p>
          </div>
        </div>
      </motion.div>

      {/* THE BUTTON — runs away on hover/touch, impossible to click */}
      <motion.div
        animate={{ x: btnPos.x, y: btnPos.y }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        className="relative z-10 touch-none"
      >
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.65 }}
          onHoverStart={() => runAway()}
          onTouchStart={() => runAway()}
          onMouseEnter={() => runAway()}
          onMouseMove={() => runAway()}
          onClick={() => runAway()}
          onPointerDown={(e) => { e.preventDefault(); runAway() }}
          className="px-10 py-4 bg-[#D32F2F] text-white font-black tracking-[0.3em] text-sm uppercase border-4 border-black shadow-[6px_6px_0px_0px_#FFD54F] cursor-pointer select-none"
        >
          UPGRADE NOW — ₱9,999
        </motion.button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-8 text-white/20 text-[10px] font-black uppercase tracking-widest"
      >
        No free trial. No refunds. No mercy. 💀
      </motion.p>
    </>
  )
}
// 🚨 END PRANK COMPONENT 🚨

export default function BarkadaHero() {
  const [showIntro, setShowIntro] = useState(true)
  const [showPrank, setShowPrank] = useState(false)
  const [showIngredients, setShowIngredients] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [authModal, setAuthModal] = useState<'login' | 'signup' | null>(null)

  useEffect(() => {
    const introTimer = setTimeout(() => {
      setShowIntro(false)
      setShowPrank(true) // 👀 prank gate appears after splash
    }, 2600)

    const ingTimer = setTimeout(() => {
      setShowIngredients(true)
    }, 5100)

    return () => {
      clearTimeout(introTimer)
      clearTimeout(ingTimer)
    }
  }, [])

  // Animation variants for the "popping" letters
  const letterVariant = {
    initial: { y: 100, opacity: 0, rotate: 15, scale: 0.5 },
    animate: { y: 0, opacity: 1, rotate: 0, scale: 1 },
  }

  return (
    <section className="relative w-full min-h-screen bg-[#FFFFFF] overflow-hidden">
      
      {/* 1. KINETIC SPLASH INTRO OVERLAY */}
      <AnimatePresence mode="wait">
        {showIntro && (
          <motion.div 
            key="splash-screen"
            exit={{ 
              x: "100%",
              transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } 
            }}
            className="fixed inset-0 z-[999] bg-[#FDFDFD] flex flex-col items-center justify-center overflow-hidden pointer-events-none"
          >
            {/* GIANT KINETIC BACKGROUND WATERMARK */}
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 0.03 }}
              transition={{ duration: 2.5, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <h1 className="text-[20rem] md:text-[40rem] font-[1000] italic uppercase text-transparent whitespace-nowrap" style={{ WebkitTextStroke: '6px black' }}>
                CATER
              </h1>
            </motion.div>

            {/* KINETIC TYPOGRAPHY BURST */}
            <div className="relative z-10 flex flex-col items-center drop-shadow-[0_20px_20px_rgba(0,0,0,0.15)]">
              {/* "THE ULTIMATE CATERING EXPERIENCE" Row */}
              <div className="flex flex-wrap justify-center gap-2 mb-2 py-4 md:py-8">
                {"THE ULTIMATE CATERING EXPERIENCE".split(" ").map((word, wordIdx) => (
                  <div key={wordIdx} className="flex">
                    {word.split("").map((char, charIdx) => (
                      <motion.span
                        key={charIdx}
                        variants={letterVariant}
                        initial="initial"
                        animate="animate"
                        transition={{ 
                          delay: (wordIdx + charIdx) * 0.04, 
                          duration: 0.4, 
                          type: "spring", 
                          stiffness: 200,
                          damping: 12
                        }}
                        className="text-5xl md:text-8xl font-[1000] italic tracking-tighter text-black uppercase inline-block"
                      >
                        {char}
                      </motion.span>
                    ))}
                    <span className="w-4" />
                  </div>
                ))}
              </div>

              {/* "EUT CATEREASE" Row */}
              <div className="flex justify-center py-4 md:py-10">
                {"EUT CATEREASE".split("").map((char, i) => (
                  <motion.span
                    key={i}
                    variants={letterVariant}
                    initial="initial"
                    animate="animate"
                    transition={{ 
                      delay: 0.5 + (i * 0.04), 
                      duration: 0.4, 
                      type: "spring", 
                      stiffness: 200,
                      damping: 12
                    }}
                    className="text-6xl md:text-[10rem] font-[1000] italic tracking-tighter text-[#D32F2F] uppercase leading-[0.9] inline-block"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* 2. CHAOTIC FLOATING ASSET EXPLOSION */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, scale: 0.1, rotate: -30 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
                className="relative w-full h-full max-w-6xl"
              >
                {/* Fork */}
                <motion.div 
                  initial={{ x: 0, y: 0, rotate: 0 }}
                  animate={{ x: -250, y: -300, rotate: -180 }} 
                  transition={{ delay: 0.5, duration: 1.5, ease: "circOut" }}
                  className="absolute top-[40%] left-[45%] w-24 h-24 md:w-32 md:h-32"
                >
                  <Image src="/eut/assets/fork.svg" alt="" fill sizes="(max-width: 768px) 100vw, 33vw" priority className="object-contain drop-shadow-2xl" />
                </motion.div>

                {/* Spoon */}
                <motion.div 
                  initial={{ x: 0, y: 0, rotate: 0 }}
                  animate={{ x: 300, y: 250, rotate: 270 }} 
                  transition={{ delay: 0.55, duration: 1.5, ease: "circOut" }}
                  className="absolute top-[40%] left-[45%] w-28 h-28 md:w-40 md:h-40"
                >
                  <Image src="/eut/assets/spoon.svg" alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain drop-shadow-2xl" />
                </motion.div>

                {/* Leaf */}
                <motion.div 
                  initial={{ x: 0, y: 0, rotate: 0 }}
                  animate={{ x: 200, y: -250, rotate: 360 }} 
                  transition={{ delay: 0.6, duration: 1.5, ease: "circOut" }}
                  className="absolute top-[40%] left-[45%] w-20 h-20 md:w-28 md:h-28"
                >
                  <Image src="/eut/assets/leaf.svg" alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain drop-shadow-2xl" />
                </motion.div>
                
                {/* Cloche */}
                <motion.div 
                  initial={{ x: 0, y: 0, rotate: 0 }}
                  animate={{ x: -300, y: 200, rotate: -220 }} 
                  transition={{ delay: 0.52, duration: 1.5, ease: "circOut" }}
                  className="absolute top-[40%] left-[45%] w-24 h-24 md:w-36 md:h-36"
                >
                  <Image src="/eut/assets/cloche.svg" alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain drop-shadow-2xl" />
                </motion.div>

                {/* Blurred Spoon */}
                <motion.div 
                  initial={{ x: 0, y: 0, rotate: 0 }}
                  animate={{ x: 50, y: -450, rotate: -45 }} 
                  transition={{ delay: 0.65, duration: 1.8, ease: "circOut" }}
                  className="absolute top-[40%] left-[45%] w-32 h-32 md:w-48 md:h-48 opacity-80"
                >
                  <Image src="/eut/assets/spoon.svg" alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain blur-[2px] drop-shadow-xl" />
                </motion.div>
              </motion.div>
            </div>

            {/* BACKGROUND NOISE OVERLAY */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================
          🚨 PRANK GATE — REMOVE BEFORE LAUNCH 🚨
          ===================================================== */}
      <AnimatePresence>
        {showPrank && (
          <motion.div
            key="prank-gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[998] bg-black flex flex-col items-center justify-center px-6 text-center overflow-hidden py-10"
            // Block right-click
            onContextMenu={(e) => { e.preventDefault(); alert('🔒 Nice try! You need EUT Pro to right-click.') }}
            // Block touch scroll past the gate
            onTouchMove={(e) => e.preventDefault()}
          >
            <PrankGate />
          </motion.div>
        )}
      </AnimatePresence>
      {/* ===================================================
          END PRANK GATE — REMOVE BEFORE LAUNCH
          =================================================== */}

      {/* 2. MAIN HERO CONTENT (Always rendered, but initially hidden by Splash) */}
      <div className="relative w-full h-full min-h-screen">

        {/* ── FIXED TOP NAV BAR ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: showIntro ? 0 : 1, y: showIntro ? -20 : 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="fixed top-0 left-0 w-full z-[70] flex items-center justify-between px-6 md:px-12 py-4 pointer-events-none"
        >
          {/* EUT Logo */}
          <div className="pointer-events-auto cursor-pointer leading-none">
            <span className="block text-2xl md:text-3xl font-black tracking-tighter uppercase leading-none">
              <span className="text-[#FFD54F]">E</span>
              <span className="text-black mx-1">U</span>
              <span className="text-[#D32F2F]">T</span>
            </span>
            <span className="block text-[9px] font-black tracking-[0.2em] uppercase text-black/50 mt-0.5">CaterEase</span>
          </div>

          {/* Login / Sign Up */}
          <div className="flex items-center gap-3 pointer-events-auto">
            <button
              onClick={() => setAuthModal('login')}
              className="px-5 py-2 text-[11px] font-black tracking-[0.2em] uppercase text-black bg-white border-2 border-black hover:bg-black hover:text-white transition-all duration-200 shadow-sm"
            >
              LOG IN
            </button>
            <button
              onClick={() => setAuthModal('signup')}
              className="px-5 py-2 text-[11px] font-black tracking-[0.2em] uppercase bg-[#D32F2F] text-white border-2 border-[#D32F2F] hover:bg-black hover:border-black transition-all duration-200"
            >
              SIGN UP
            </button>
          </div>
        </motion.div>
        <nav className="absolute top-0 right-0 h-full w-full md:w-[700px] z-50 flex flex-col items-center md:items-end px-6 md:pr-12 pointer-events-none [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          {/* Header Area (Logo & Menu Button) */}
          <div className="absolute top-0 left-0 w-full z-[100] flex justify-between items-center px-6 sm:px-10 py-6 md:py-0 md:contents">
            <div className="md:hidden relative w-20 h-20 sm:w-24 sm:h-24 pointer-events-auto cursor-pointer flex justify-start">
              {/* Logo shown only on mobile here — desktop uses fixed top nav */}
            </div>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: showIntro ? 0 : 1, x: showIntro ? 20 : 0 }}
              transition={{ delay: 0.4 }}
              onClick={() => setIsMenuOpen(true)}
              className="group md:hidden flex items-center gap-3 px-6 py-3 bg-black text-white rounded-none shadow-lg hover:bg-[#D32F2F] transition-all duration-300 pointer-events-auto active:scale-95"
            >
              <span className="text-[10px] font-black tracking-widest uppercase">MENU</span>
              <div className="w-6 h-6 flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </div>
            </motion.button>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center md:items-end w-full pointer-events-auto pt-24">
            <div className="relative md:mr-20 flex flex-col items-center md:items-end w-full h-auto md:h-auto px-4 sm:px-8">
              <div className="mb-4 md:mb-8 space-y-1 md:space-y-2 text-center md:text-right">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: showIntro ? 0 : 1, y: showIntro ? 30 : 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-6xl xs:text-7xl sm:text-8xl md:text-[7rem] font-black leading-[0.85] tracking-tighter uppercase drop-shadow-sm"
                >
                  <span className="block md:hidden text-black">THE</span>
                  <span className="block md:hidden text-black">ULTIMATE</span>
                  <span className="block md:hidden text-black">CATERING</span>
                  <span className="block md:hidden text-[#D32F2F]">EXPERIENCE</span>
                  <span className="hidden md:inline text-black">THE ULTIMATE</span>
                  <br className="hidden md:block" />
                  <span className="hidden md:inline text-black">CATERING</span>
                  <br className="hidden md:block" />
                  <span className="hidden md:inline text-[#D32F2F]">EXPERIENCE</span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: showIntro ? 0 : 0.7 }}
                  transition={{ delay: 0.6 }}
                  className="block md:hidden text-sm font-black italic text-black tracking-wider mt-2"
                >
                  "Built for every celebration"
                </motion.p>
              </div>

              <div className="h-8 md:hidden" />

              <div className="hidden md:flex flex-col items-end gap-4 md:gap-3 w-full">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: showIntro ? 0 : 1, x: showIntro ? 50 : 0 }}
                    transition={{ delay: 0.4 + idx * 0.1, duration: 0.6 }}
                    className="group relative flex flex-col items-end"
                  >
                    <span className="text-xs md:text-lg font-black tracking-[0.2em] text-black hover:text-[#D32F2F] transition-all duration-300 uppercase">
                      {link.name}
                    </span>
                    <div className="mt-2 relative h-[2px] md:h-[3px] transition-all duration-500 overflow-visible w-0 opacity-0 group-hover:w-full group-hover:opacity-100">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFD54F] to-[#D32F2F] rounded-full"
                        animate={{ scaleY: [1, 1.5, 1], opacity: [0.8, 1, 0.8], x: [1, -1, 1] }}
                        transition={{ duration: 0.2, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.div
                        className="absolute inset-0 bg-[#D32F2F] filter blur-md opacity-60 rounded-full"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="h-6 md:hidden" />

              <div className="flex flex-col items-center md:items-end w-full mt-4 md:mt-6">
                <motion.a
                  href="#book-now"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: showIntro ? 0 : 1, y: showIntro ? 20 : 0 }}
                  transition={{ delay: 1.0, duration: 0.8 }}
                  className="md:hidden px-6 py-3 bg-[#FFD54F] text-black font-black tracking-[0.2em] text-xs rounded-none hover:bg-black hover:text-white transition-all duration-300 pointer-events-auto flex items-center gap-3 group shadow-[6px_6px_0px_0px_rgba(0,0,0,0.15)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
                >
                  <span>BOOK NOW</span>
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-[#FFD54F] transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 md:w-4 md:h-4 text-black group-hover:text-white transition-colors">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.a>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: showIntro ? 0 : 0.5 }}
                  transition={{ delay: 1.2 }}
                  className="mt-3 text-[10px] font-black tracking-widest text-black/90 uppercase block"
                >
                  Trusted by 100+ happy clients
                </motion.p>
              </div>
            </div>
          </div>
        </nav>

        {/* Floating Social Sidebar (Desktop Only) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: showIntro ? 0 : 1, x: showIntro ? -20 : 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="hidden md:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-8 z-[60]"
        >
          <div className="w-[1px] h-12 bg-gradient-to-t from-black/20 to-transparent" />
          {[
            {
              name: 'Facebook', icon: (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              ), href: 'https://www.facebook.com/profile.php?id=61553902061250'
            },
            {
              name: 'Instagram', icon: (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              ), href: 'https://instagram.com'
            },
            {
              name: 'TikTok', icon: (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              ), href: 'https://tiktok.com'
            }
          ].map((social) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: -5, color: '#D32F2F' }}
              className="text-black/40 hover:text-black transition-colors relative group"
            >
              {social.icon}
            </motion.a>
          ))}
          <div className="w-[1px] h-12 bg-gradient-to-b from-black/20 to-transparent" />
        </motion.div>

        {/* Unified Background */}
        <motion.div
          initial={{ opacity: 0, x: -150 }}
          animate={{ opacity: showIntro ? 0 : 1, x: showIntro ? -150 : 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="hidden md:block absolute top-0 left-0 w-[55%] h-full z-0"
        >
          <Image
            src="/eut/assets/eut-hero-bg.jpg"
            alt="EUT CaterEase Background"
            fill
            sizes="55vw"
            className="object-cover object-center"
            priority
          />
          {/* Gradient fade to white on the left edge so it blends with the text side */}
          <div className="absolute inset-0 bg-gradient-to-l from-white via-white/40 to-transparent pointer-events-none" />
        </motion.div>

        {/* Floating Ingredients (Spread across screen) */}
        <AnimatePresence>
          {showIngredients && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 pointer-events-none z-0"
            >
              <FloatingIngredients intensity="high" opacity={1} />
            </motion.div>
          )}
        </AnimatePresence>


      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[110] bg-white/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center px-6"
          >
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-8 right-8 w-12 h-12 rounded-full bg-black/5 flex items-center justify-center text-[#D32F2F]"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="w-full max-w-sm">
              <div className="flex flex-col items-center gap-6 w-full mb-12">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                    className="text-lg xs:text-xl font-black tracking-[0.12em] text-black hover:text-[#D32F2F] transition-all duration-300 uppercase text-center"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
              {/* Mobile Login / Sign Up */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col gap-3 w-full"
              >
                <button
                  onClick={() => { setIsMenuOpen(false); setAuthModal('login') }}
                  className="w-full py-4 text-center text-[11px] font-black tracking-[0.2em] uppercase border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-200"
                >
                  LOG IN
                </button>
                <button
                  onClick={() => { setIsMenuOpen(false); setAuthModal('signup') }}
                  className="w-full py-4 text-center text-[11px] font-black tracking-[0.2em] uppercase bg-[#D32F2F] text-white hover:bg-black transition-all duration-200"
                >
                  SIGN UP
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      {authModal && (
        <AuthModal
          mode={authModal}
          onClose={() => setAuthModal(null)}
          onSwitch={(m) => setAuthModal(m)}
        />
      )}

    </section>
  )
}

