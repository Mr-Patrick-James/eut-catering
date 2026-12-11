"use client"

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Lock, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function ResetPasswordPage() {
  const [sessionReady, setSessionReady] = useState(false)
  const [sessionError, setSessionError] = useState(false)

  const [password, setPassword]   = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [showPw, setShowPw]       = useState(false)
  const [showCPw, setShowCPw]     = useState(false)
  const [error, setError]         = useState('')
  const [loading, setLoading]     = useState(false)
  const [success, setSuccess]     = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session }, error: err }) => {
      if (err || !session) {
        setSessionError(true)
      } else {
        setSessionReady(true)
      }
    })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (password !== confirmPw) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    const { error: err } = await supabase.auth.updateUser({ password })
    setLoading(false)

    if (err) {
      setError(err.message)
      return
    }

    setSuccess(true)
  }

  return (
    <div className="min-h-screen bg-[#F9F9F9] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.span
          animate={{ x: [-200, 200] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="text-[16rem] font-[1000] text-black/[0.025] whitespace-nowrap uppercase italic"
        >
          EUT RESET EUT RESET
        </motion.span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' as const }}
        className="relative w-full max-w-sm group z-10"
      >
        {/* Offset yellow shadow */}
        <div className="absolute inset-0 bg-[#FFD54F] translate-x-3 translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300" />

        <div className="relative bg-white border-2 border-black p-10">
          {/* EUT Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="text-5xl font-black tracking-tight mb-2">
              <span className="text-[#FFD54F]">E</span>
              <span className="text-black mx-1">U</span>
              <span className="text-[#D32F2F]">T</span>
            </div>
            <h2 className="text-xl font-[1000] uppercase tracking-tighter text-black">
              {success ? 'PASSWORD UPDATED' : 'RESET PASSWORD'}
            </h2>
            <p className="text-[10px] font-black tracking-[0.2em] uppercase text-black/40 mt-1">
              {success ? 'Your password has been changed' : 'Enter your new password below'}
            </p>
            <div className="h-1 w-10 bg-[#D32F2F] mt-3" />
          </div>

          {/* Invalid / expired link */}
          {sessionError && (
            <div className="space-y-5">
              <div className="flex items-start gap-3 p-4 bg-[#D32F2F]/5 border-2 border-[#D32F2F]/30">
                <AlertCircle size={16} className="text-[#D32F2F] shrink-0 mt-0.5" strokeWidth={3} />
                <div>
                  <p className="text-xs font-black text-[#D32F2F] uppercase tracking-widest">Link expired or invalid</p>
                  <p className="text-[10px] font-semibold text-black/50 mt-1 leading-relaxed">
                    This reset link has expired or is no longer valid. Please request a new one.
                  </p>
                </div>
              </div>
              <a
                href="https://eut-catering.vercel.app"
                className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
              >
                GO TO LOGIN
              </a>
            </div>
          )}

          {/* Loading session */}
          {!sessionError && !sessionReady && (
            <div className="flex justify-center py-8">
              <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {/* Success state */}
          {sessionReady && success && (
            <div className="space-y-5">
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="w-14 h-14 bg-[#D32F2F] flex items-center justify-center">
                  <CheckCircle size={26} className="text-white" strokeWidth={2.5} />
                </div>
                <p className="text-center text-xs font-black uppercase tracking-widest text-black">
                  Password changed successfully!
                </p>
                <p className="text-center text-[10px] font-semibold text-black/40 leading-relaxed">
                  You can now log in with your new password.
                </p>
              </div>
              <a
                href="https://eut-catering.vercel.app"
                className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
              >
                GO TO LOGIN
              </a>
            </div>
          )}

          {/* Reset form */}
          {sessionReady && !success && (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* New password */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black tracking-widest uppercase text-black/40">New Password</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={e => { setPassword(e.target.value); setError('') }}
                    placeholder="••••••••"
                    style={{ color: '#000000', backgroundColor: '#F9F9F9' }}
                    className="w-full border-2 border-black/10 p-3 pl-9 pr-10 text-xs font-semibold focus:border-[#D32F2F] focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 hover:text-black transition-colors"
                  >
                    {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                <p className="text-[9px] text-black/30 font-semibold ml-0.5">Minimum 8 characters</p>
              </div>

              {/* Confirm password */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black tracking-widest uppercase text-black/40">Confirm Password</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                  <input
                    type={showCPw ? 'text' : 'password'}
                    value={confirmPw}
                    onChange={e => { setConfirmPw(e.target.value); setError('') }}
                    placeholder="••••••••"
                    style={{ color: '#000000', backgroundColor: '#F9F9F9' }}
                    className="w-full border-2 border-black/10 p-3 pl-9 pr-10 text-xs font-semibold focus:border-[#D32F2F] focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCPw(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 hover:text-black transition-colors"
                  >
                    {showCPw ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-2 p-3 bg-[#D32F2F]/5 border-2 border-[#D32F2F]/20">
                  <AlertCircle size={13} className="text-[#D32F2F] shrink-0 mt-0.5" />
                  <p className="text-[10px] font-black text-[#D32F2F] uppercase tracking-wide">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-x-0 disabled:translate-y-0"
              >
                {loading
                  ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
                  : 'SET NEW PASSWORD →'
                }
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  )
}
