"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Mail, ArrowRight, X, User } from 'lucide-react'

interface AuthModalProps {
  mode: 'login' | 'signup'
  onClose: () => void
  onSwitch: (mode: 'login' | 'signup') => void
}

const CREDENTIALS: Record<string, { password: string; role: string; name: string }> = {
  admin: { password: 'admin123', role: 'Admin', name: 'Administrator' },
  user:  { password: 'user123',  role: 'User',  name: 'User' },
}

export default function AuthModal({ mode, onClose, onSwitch }: AuthModalProps) {
  const [hovered, setHovered]   = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName]         = useState('')
  const [confirmPw, setConfirm] = useState('')
  const [error, setError]       = useState('')
  const isLogin = mode === 'login'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (isLogin) {
      const cred = CREDENTIALS[username.toLowerCase()]
      if (cred && cred.password === password) {
        const user = { username: username.toLowerCase(), role: cred.role, name: cred.name }
        localStorage.setItem('eut_user', JSON.stringify(user))
        onClose()
        // Route based on role
        if (cred.role === 'Admin') {
          window.location.href = '/admin/dashboard'
        } else {
          window.location.href = '/user/dashboard'
        }
      } else {
        setError('Invalid username or password.')
      }
    } else {
      // Sign up — basic validation
      if (!name.trim()) { setError('Please enter your full name.'); return }
      if (!username.trim()) { setError('Please enter a username.'); return }
      if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
      if (password !== confirmPw) { setError('Passwords do not match.'); return }
      // For now just show success (no backend)
      setError('')
      alert('Account created! You can now log in.')
      onSwitch('login')
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-start justify-center px-4 py-6 overflow-y-auto"
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ duration: 0.35, ease: 'easeOut' as const }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md group my-auto"
        >
          {/* Offset shadow */}
          <div className={`absolute inset-0 translate-x-3 translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300 ${isLogin ? 'bg-[#FFD54F]' : 'bg-[#D32F2F]'}`} />

          <div className="relative bg-white border-2 border-black p-8 md:p-10">

            {/* Close */}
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
            <form className="space-y-5" onSubmit={handleSubmit}>

              {/* Full name — signup only */}
              {!isLogin && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Full Name</label>
                  <div className="relative">
                    <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                    <input
                      type="text"
                      value={name}
                      onChange={e => { setName(e.target.value); setError('') }}
                      placeholder="Juan dela Cruz"
                      className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold text-black placeholder:text-black/20 focus:border-[#D32F2F] focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Username */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">
                  {isLogin ? 'Username' : 'Username'}
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                  <input
                    type="text"
                    value={username}
                    onChange={e => { setUsername(e.target.value); setError('') }}
                    placeholder={isLogin ? 'admin or user' : 'Choose a username'}
                    className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold text-black placeholder:text-black/20 focus:border-[#D32F2F] focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase">Password</label>
                  {isLogin && (
                    <a href="#" className="text-[9px] font-black tracking-widest text-[#D32F2F] uppercase hover:underline">Forgot?</a>
                  )}
                </div>
                <div className="relative">
                  <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                  <input
                    type="password"
                    value={password}
                    onChange={e => { setPassword(e.target.value); setError('') }}
                    placeholder="••••••••"
                    className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold text-black focus:border-[#D32F2F] focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Confirm password — signup only */}
              {!isLogin && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Confirm Password</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                    <input
                      type="password"
                      value={confirmPw}
                      onChange={e => { setConfirm(e.target.value); setError('') }}
                      placeholder="••••••••"
                      className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold text-black focus:border-[#D32F2F] focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Error */}
              {error && (
                <p className="text-[10px] font-black text-[#D32F2F] uppercase tracking-widest">{error}</p>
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
                  onClick={() => { onSwitch(isLogin ? 'signup' : 'login'); setError('') }}
                  className="text-[#D32F2F] hover:underline"
                >
                  {isLogin ? 'Sign Up' : 'Log In'}
                </button>
              </p>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
