"use client"
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Mail, ArrowRight, X, User } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface AuthModalProps {
  mode: 'login' | 'signup'
  onClose: () => void
  onSwitch: (mode: 'login' | 'signup') => void
}

export default function AuthModal({ mode, onClose, onSwitch }: AuthModalProps) {
  const [hovered, setHovered]   = useState(false)
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [name, setName]         = useState('')
  const [confirmPw, setConfirm] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [success, setSuccess]   = useState('')
  const [debugLog, setDebugLog] = useState<string[]>([])
  const isLogin = mode === 'login'

  const log = (...args: unknown[]) => {
    const msg = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')
    console.log('[EUT AUTH]', msg)
    setDebugLog(prev => [...prev.slice(-6), msg])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    if (isLogin) {
      // ── SIGN IN ──────────────────────────────────────
      // Check hardcoded admin first
      if (email.toLowerCase() === 'admin' && password === 'admin123') {
        const user = { username: 'admin', role: 'Admin', name: 'Administrator' }
        localStorage.setItem('eut_user', JSON.stringify(user))
        setLoading(false)
        onClose()
        window.location.href = '/admin/dashboard'
        return
      }

      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (signInError) {
        setError(
          signInError.message === 'Email not confirmed'
            ? 'Please confirm your email first. Check your inbox.'
            : signInError.message === 'Invalid login credentials'
            ? 'Invalid email or password.'
            : signInError.message
        )
        setLoading(false)
        return
      }

      if (data.user) {
        const user = {
          id:       data.user.id,
          email:    data.user.email,
          name:     data.user.user_metadata?.full_name ?? data.user.email,
          role:     'User',
          username: data.user.email,
        }
        localStorage.setItem('eut_user', JSON.stringify(user))
        setLoading(false)
        onClose()
        window.location.href = '/user/dashboard'
      }

    } else {
      // ── SIGN UP ──────────────────────────────────────
      if (!name.trim())            { setError('Please enter your full name.');          setLoading(false); return }
      if (!email.trim())           { setError('Please enter your email.');              setLoading(false); return }
      if (password.length < 6)     { setError('Password must be at least 6 characters.'); setLoading(false); return }
      if (password !== confirmPw)  { setError('Passwords do not match.');               setLoading(false); return }

      log('Attempting signUp for:', email.trim())
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email:    email.trim(),
        password,
        options: {
          data: { full_name: name.trim() },
          emailRedirectTo: 'https://eut-catering.vercel.app',
        },
      })
      log('signUp result — data:', signUpData, 'error:', signUpError)

      if (signUpError) {
        console.error('SignUp error full object:', JSON.stringify(signUpError, null, 2))
        // SMTP broken but user may have been created — log them in directly
        if (signUpError.message === 'Error sending confirmation email' && signUpData?.user) {
          log('SMTP failed but user exists — logging in directly')
          const u = signUpData.user as { id: string; email: string }
          const user = { id: u.id, email: u.email, name: name.trim(), role: 'User', username: u.email }
          localStorage.setItem('eut_user', JSON.stringify(user))
          setLoading(false)
          onClose()
          window.location.href = '/user/dashboard'
          return
        }
        setError(
          signUpError.message.includes('already registered')
            ? 'This email is already registered. Try logging in.'
            : signUpError.message
        )
        setLoading(false)
        return
      }

      // Auto-confirmed (email verification disabled in Supabase)
      if (signUpData?.session) {
        log('Auto-confirmed — going to dashboard')
        const u = signUpData.user as { id: string; email: string } | null
        const user = { id: u?.id, email: u?.email, name: name.trim(), role: 'User', username: u?.email }
        localStorage.setItem('eut_user', JSON.stringify(user))
        setLoading(false)
        onClose()
        window.location.href = '/user/dashboard'
        return
      }

      setLoading(false)
      setSuccess(`Account created! We sent a confirmation link to ${email.trim()}. Check your inbox and click the link to activate your account.`)
    }
  }

  return (
    <>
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
            <button onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center border-2 border-black hover:bg-black hover:text-white transition-all duration-200">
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

            {/* Success state */}
            {success ? (
              <div className="text-center space-y-4 py-4">
                <div className="w-14 h-14 bg-green-100 border-2 border-green-500 flex items-center justify-center mx-auto text-2xl">✓</div>
                <p className="text-[11px] font-black text-black/60 leading-relaxed">{success}</p>
                <button onClick={() => { onSwitch('login'); setSuccess('') }}
                  className="w-full py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase text-xs hover:bg-black transition-colors">
                  GO TO LOGIN
                </button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>

                {/* Full name — signup only */}
                {!isLogin && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Full Name</label>
                    <div className="relative">
                      <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                      <input type="text" value={name} onChange={e => { setName(e.target.value); setError('') }}
                        placeholder="Juan dela Cruz"
                        className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold text-black placeholder:text-black/20 focus:border-[#D32F2F] focus:outline-none transition-colors"
                        required />
                    </div>
                  </div>
                )}

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">
                    {isLogin ? 'Email or Username' : 'Email'}
                  </label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                    <input type="text" value={email} onChange={e => { setEmail(e.target.value); setError('') }}
                      placeholder={isLogin ? 'you@email.com or admin' : 'you@email.com'}
                      className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold text-black placeholder:text-black/20 focus:border-[#D32F2F] focus:outline-none transition-colors"
                      required />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] font-black tracking-widest text-black/40 uppercase">Password</label>
                  </div>
                  <div className="relative">
                    <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                    <input type="password" value={password} onChange={e => { setPassword(e.target.value); setError('') }}
                      placeholder="••••••••"
                      className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold text-black focus:border-[#D32F2F] focus:outline-none transition-colors"
                      required />
                  </div>
                </div>

                {/* Confirm password — signup only */}
                {!isLogin && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Confirm Password</label>
                    <div className="relative">
                      <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                      <input type="password" value={confirmPw} onChange={e => { setConfirm(e.target.value); setError('') }}
                        placeholder="••••••••"
                        className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3.5 pl-11 text-xs font-semibold text-black focus:border-[#D32F2F] focus:outline-none transition-colors"
                        required />
                    </div>
                  </div>
                )}

                {/* Error */}
                {error && (
                  <p className="text-[10px] font-black text-[#D32F2F] uppercase tracking-widest">{error}</p>
                )}

                {/* Submit */}
                <button type="submit" disabled={loading}
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                  className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>{isLogin ? 'LOG IN' : 'SIGN UP'}</span>
                      <motion.div animate={{ x: hovered ? 5 : 0 }}>
                        <ArrowRight size={15} strokeWidth={3} />
                      </motion.div>
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Switch mode */}
            {!success && (
              <div className="mt-6 pt-5 border-t-2 border-dashed border-black/10 text-center">
                <p className="text-[10px] font-black text-black/30 tracking-[0.15em] uppercase">
                  {isLogin ? "Don't have an account? " : 'Already have an account? '}
                  <button onClick={() => { onSwitch(isLogin ? 'signup' : 'login'); setError('') }}
                    className="text-[#D32F2F] hover:underline">
                    {isLogin ? 'Sign Up' : 'Log In'}
                  </button>
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
    {/* Floating debug log */}
    {debugLog.length > 0 && (
      <div className="fixed bottom-4 left-4 z-[9999] max-w-sm bg-black/90 text-green-400 font-mono text-[10px] p-3 rounded space-y-1 border border-green-500">
        <div className="flex justify-between items-center mb-1">
          <span className="text-white font-bold text-[9px] uppercase tracking-widest">Auth Debug</span>
          <button onClick={() => setDebugLog([])} className="text-red-400 hover:text-white">✕</button>
        </div>
        {debugLog.map((line, i) => <div key={i} className="break-all">{line}</div>)}
      </div>
    )}
    </>
  )
}
