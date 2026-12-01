"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Mail, ArrowRight, X, User } from 'lucide-react'

interface AuthModalProps {
  mode: 'login' | 'signup'
  onClose: () => void
  onSwitch: (mode: 'login' | 'signup') => void
}

export default function AuthModal({ mode, onClose, onSwitch }: AuthModalProps) {
  const [hovered, setHovered] = useState(false)
  const isLogin = mode === 'login'

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center px-4"
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ duration: 0.35, ease: 'easeOut' as const }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md group"
        >
          {/* Offset shadow */}
          <div className={`absolute inset-0 translate-x-3 translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300 ${isLogin ? 'bg-[#FFD54F]' : 'bg-[#D32F2F]'}`} />

          <div className="relative bg-white border-2 border-black p-8 md:p-10">

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center border-2 border-black hover:bg-black hover:text-white transition-all duration-200"
            >
              <X size={14} strokeWidth={3} />
            </button>

            {/* Header */}
            <div className="flex flex-col items-center mb-8 text-center">
              <div className="mb-3 leading-none">
                <span className="text-4xl font-black tracking-tight uppercase">
                  <span className="text-[#FFD54F]">E</span>
                  <span className="text-black mx-1">U</span>
                  <span className="text-[#D32F2F]">T</span>
                </span>
              </div>
              <h2 className="text-2xl font-[1000] text-black tracking-tighter uppercase leading-tight">
                {isLogin ? 'WELCOME BACK' : 'CREATE ACCOUNT'}
              </h2>
              <p className="text-[11px] font-black tracking-[0.2em] uppercase text-black/40 mt-1">
                {isLogin ? 'Sign in to your account' : 'Join EUT CaterEase today'}
              </p>
              <div className={`h-1 w-10 mt-3 ${isLogin ? 'bg-[#D32F2F]' : 'bg-[#FFD54F]'}`} />
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>

              {/* Name field — signup only */}
              {!isLogin && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Full Name</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]">
                      <User size={15} strokeWidth={3} />
                    </div>
                    <input
                      type="text"
                      placeholder="Juan dela Cruz"
                      className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold placeholder:text-black/20 focus:border-[#D32F2F] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Email Address</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]">
                    <Mail size={15} strokeWidth={3} />
                  </div>
                  <input
                    type="email"
                    placeholder="juan@example.com"
                    className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold placeholder:text-black/20 focus:border-[#D32F2F] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase">Password</label>
                  {isLogin && (
                    <a href="#" className="text-[9px] font-black tracking-widest text-[#D32F2F] uppercase hover:underline">Forgot?</a>
                  )}
                </div>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]">
                    <Lock size={15} strokeWidth={3} />
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold focus:border-[#D32F2F] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Confirm password — signup only */}
              {!isLogin && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Confirm Password</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]">
                      <Lock size={15} strokeWidth={3} />
                    </div>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold focus:border-[#D32F2F] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 mt-2"
              >
                <span>{isLogin ? 'LOG IN' : 'SIGN UP'}</span>
                <motion.div animate={{ x: hovered ? 5 : 0 }}>
                  <ArrowRight size={15} strokeWidth={3} />
                </motion.div>
              </button>
            </form>

            {/* Switch mode */}
            <div className="mt-6 pt-5 border-t-2 border-dashed border-black/10 text-center">
              <p className="text-[10px] font-black text-black/30 tracking-[0.15em] uppercase">
                {isLogin ? "Don't have an account? " : 'Already have an account? '}
                <button
                  onClick={() => onSwitch(isLogin ? 'signup' : 'login')}
                  className="text-[#D32F2F] hover:underline"
                >
                  {isLogin ? 'Sign Up' : 'Log In'}
                </button>
              </p>
              {isLogin && (
                <a
                  href="/admin/dashboard"
                  className="block mt-3 text-[9px] font-black tracking-widest uppercase text-black/20 hover:text-black transition-colors"
                >
                  Admin? Go to Admin Panel →
                </a>
              )}
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
