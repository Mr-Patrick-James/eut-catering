"use client"
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Mail, ArrowRight, X, User, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface AuthModalProps {
  mode: 'login' | 'signup'
  onClose: () => void
  onSwitch: (mode: 'login' | 'signup') => void
}

// Validation helpers
const isValidEmail  = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
const isValidName   = (v: string) => v.trim().length >= 2 && /^[a-zA-Z\s\-'.]+$/.test(v.trim())
const isStrongPass  = (v: string) => v.length >= 8 && /[A-Z]/.test(v) && /[0-9]/.test(v)

function FieldError({ msg }: { msg: string }) {
  return msg ? (
    <p className="flex items-center gap-1 text-[10px] font-black text-[#D32F2F] mt-1">
      <AlertCircle size={10} /> {msg}
    </p>
  ) : null
}

export default function AuthModal({ mode, onClose, onSwitch }: AuthModalProps) {
  const [hovered, setHovered]     = useState(false)
  const [email, setEmail]         = useState('')
  const [password, setPassword]   = useState('')
  const [name, setName]           = useState('')
  const [confirmPw, setConfirm]   = useState('')
  const [showPw, setShowPw]       = useState(false)
  const [showCPw, setShowCPw]     = useState(false)
  const [error, setError]         = useState('')
  const [loading, setLoading]     = useState(false)
  const [success, setSuccess]     = useState('')

  // Per-field validation errors (shown on blur)
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const touch = (field: string) => setTouched(t => ({ ...t, [field]: true }))

  const nameErr    = touched.name    && !isValidName(name)   ? 'Full name must be at least 2 letters (letters only).' : ''
  const emailErr   = touched.email   && !isValidEmail(email) ? 'Enter a valid email address.' : ''
  const passErr    = touched.password && !isStrongPass(password)
    ? 'Min 8 characters, at least 1 uppercase and 1 number.' : ''
  const cpassErr   = touched.confirmPw && password !== confirmPw ? 'Passwords do not match.' : ''

  const isLogin = mode === 'login'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (isLogin) {
      // ── SIGN IN ──────────────────────────────────
      // Admin shortcut
      if ((email.toLowerCase() === 'admin') && password === 'admin123') {
        const user = { username: 'admin', role: 'Admin', name: 'Administrator' }
        localStorage.setItem('eut_user', JSON.stringify(user))
        onClose()
        window.location.href = '/admin/dashboard'
        return
      }
      if (!isValidEmail(email)) { setError('Enter a valid email address.'); return }
      if (!password)            { setError('Please enter your password.');  return }

      setLoading(true)
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(), password,
      })
      setLoading(false)

      if (signInError) {
        setError(
          signInError.message === 'Email not confirmed'
            ? 'Please confirm your email first. Check your inbox for the verification link.'
            : 'Invalid email or password.'
        )
        return
      }

      if (data.user) {
        const user = {
          id: data.user.id, email: data.user.email,
          name: data.user.user_metadata?.full_name ?? data.user.email,
          role: 'User', username: data.user.email,
        }
        localStorage.setItem('eut_user', JSON.stringify(user))
        onClose()
        window.location.href = '/user/dashboard'
      }

    } else {
      // ── SIGN UP ──────────────────────────────────
      setTouched({ name: true, email: true, password: true, confirmPw: true })
      if (!isValidName(name))      { setError('Please enter a valid full name.');           return }
      if (!isValidEmail(email))    { setError('Enter a valid email address.');              return }
      if (!isStrongPass(password)) { setError('Password must be 8+ chars, 1 uppercase, 1 number.'); return }
      if (password !== confirmPw)  { setError('Passwords do not match.');                  return }

      setLoading(true)
      const { error: signUpError } = await supabase.auth.signUp({
        email: email.trim(), password,
        options: {
          data: { full_name: name.trim() },
          emailRedirectTo: 'https://eut-catering.vercel.app',
        },
      })
      setLoading(false)

      if (signUpError) {
        setError(
          signUpError.message.includes('already registered') || signUpError.message.includes('already been registered')
            ? 'This email is already registered. Try logging in.'
            : signUpError.message
        )
        return
      }

      setSuccess(email.trim())
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-start justify-center px-4 py-6 overflow-y-auto"
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ duration: 0.35, ease: 'easeOut' as const }}
          onClick={e => e.stopPropagation()}
          className="relative w-full max-w-md group my-auto"
        >
          <div className={`absolute inset-0 translate-x-3 translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300 ${isLogin ? 'bg-[#FFD54F]' : 'bg-[#D32F2F]'}`} />
          <div className="relative bg-white border-2 border-black p-8 md:p-10">

            {/* Close */}
            <button onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center border-2 border-black hover:bg-black hover:text-white transition-all">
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
              <h2 className="text-2xl font-[1000] text-black tracking-tighter uppercase">
                {isLogin ? 'WELCOME BACK' : 'CREATE ACCOUNT'}
              </h2>
              <p className="text-[11px] font-black tracking-[0.2em] uppercase text-black/40 mt-1">
                {isLogin ? 'Sign in to your account' : 'Join EUT CaterEase today'}
              </p>
              <div className={`h-1 w-10 mt-3 ${isLogin ? 'bg-[#D32F2F]' : 'bg-[#FFD54F]'}`} />
            </div>

            {/* Success state */}
            {success ? (
              <div className="text-center space-y-5 py-4">
                <div className="w-16 h-16 bg-green-50 border-2 border-green-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} className="text-green-500" />
                </div>
                <div>
                  <p className="font-[1000] text-sm uppercase tracking-tight mb-1">Check your inbox!</p>
                  <p className="text-[11px] text-black/50 leading-relaxed">
                    We sent a confirmation link to<br />
                    <span className="font-black text-black">{success}</span><br />
                    Click the link to activate your account.
                  </p>
                </div>
                <div className="p-3 bg-[#FFD54F]/20 border-2 border-black/10 text-[10px] font-semibold text-black/60">
                  Didn&apos;t receive it? Check your spam folder.
                </div>
                <button onClick={() => { onSwitch('login'); setSuccess('') }}
                  className="w-full py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase text-xs hover:bg-black transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-none">
                  GO TO LOGIN
                </button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit} noValidate>

                {/* Full name — signup only */}
                {!isLogin && (
                  <div>
                    <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Full Name</label>
                    <div className="relative mt-1.5">
                      <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                      <input type="text" value={name}
                        onChange={e => { setName(e.target.value); setError('') }}
                        onBlur={() => touch('name')}
                        placeholder="e.g. Juan dela Cruz"
                        className={`w-full bg-[#F9F9F9] border-2 p-3.5 pl-11 text-xs font-semibold text-black placeholder:text-black/20 focus:outline-none transition-colors ${nameErr ? 'border-[#D32F2F]' : 'border-black/10 focus:border-[#D32F2F]'}`} />
                    </div>
                    <FieldError msg={nameErr} />
                  </div>
                )}

                {/* Email */}
                <div>
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">
                    {isLogin ? 'Email' : 'Email Address'}
                  </label>
                  <div className="relative mt-1.5">
                    <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                    <input type="email" value={email}
                      onChange={e => { setEmail(e.target.value); setError('') }}
                      onBlur={() => touch('email')}
                      placeholder="you@email.com"
                      className={`w-full bg-[#F9F9F9] border-2 p-3.5 pl-11 text-xs font-semibold text-black placeholder:text-black/20 focus:outline-none transition-colors ${emailErr ? 'border-[#D32F2F]' : 'border-black/10 focus:border-[#D32F2F]'}`} />
                  </div>
                  <FieldError msg={emailErr} />
                </div>

                {/* Password */}
                <div>
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Password</label>
                  <div className="relative mt-1.5">
                    <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                    <input type={showPw ? 'text' : 'password'} value={password}
                      onChange={e => { setPassword(e.target.value); setError('') }}
                      onBlur={() => touch('password')}
                      placeholder="••••••••"
                      className={`w-full bg-[#F9F9F9] border-2 p-3.5 pl-11 pr-11 text-xs font-semibold text-black focus:outline-none transition-colors ${passErr ? 'border-[#D32F2F]' : 'border-black/10 focus:border-[#D32F2F]'}`} />
                    <button type="button" onClick={() => setShowPw(!showPw)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-black/30 hover:text-black">
                      {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                  <FieldError msg={passErr} />
                  {!isLogin && !passErr && (
                    <p className="text-[9px] text-black/30 font-semibold mt-1 ml-1">Min 8 characters, 1 uppercase, 1 number</p>
                  )}
                </div>

                {/* Confirm password — signup only */}
                {!isLogin && (
                  <div>
                    <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Confirm Password</label>
                    <div className="relative mt-1.5">
                      <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                      <input type={showCPw ? 'text' : 'password'} value={confirmPw}
                        onChange={e => { setConfirm(e.target.value); setError('') }}
                        onBlur={() => touch('confirmPw')}
                        placeholder="••••••••"
                        className={`w-full bg-[#F9F9F9] border-2 p-3.5 pl-11 pr-11 text-xs font-semibold text-black focus:outline-none transition-colors ${cpassErr ? 'border-[#D32F2F]' : 'border-black/10 focus:border-[#D32F2F]'}`} />
                      <button type="button" onClick={() => setShowCPw(!showCPw)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-black/30 hover:text-black">
                        {showCPw ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                    <FieldError msg={cpassErr} />
                  </div>
                )}

                {/* Global error */}
                {error && (
                  <div className="flex items-start gap-2 p-3 bg-[#D32F2F]/5 border-2 border-[#D32F2F]/20">
                    <AlertCircle size={13} className="text-[#D32F2F] shrink-0 mt-0.5" />
                    <p className="text-[10px] font-black text-[#D32F2F] uppercase tracking-wide">{error}</p>
                  </div>
                )}

                {/* Submit */}
                <button type="submit" disabled={loading}
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                  className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 mt-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-x-0 disabled:translate-y-0">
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
                  <button onClick={() => { onSwitch(isLogin ? 'signup' : 'login'); setError(''); setTouched({}) }}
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
  )
}
