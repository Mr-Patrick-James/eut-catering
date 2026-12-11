"use client"
import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Mail, ArrowRight, X, User, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface AuthModalProps {
  mode: 'login' | 'signup'
  onClose: () => void
  onSwitch: (mode: 'login' | 'signup') => void
}

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
const isValidName  = (v: string) => v.trim().length >= 2 && /^[a-zA-Z\s\-'.]+$/.test(v.trim())
const isValidPass  = (v: string) => v.length >= 8

function FieldError({ msg }: { msg: string }) {
  return msg ? (
    <p className="flex items-center gap-1 text-[10px] font-black text-[#D32F2F] mt-1">
      <AlertCircle size={10} /> {msg}
    </p>
  ) : null
}

// 6-digit OTP input
function OTPInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const refs = useRef<(HTMLInputElement | null)[]>([])

  const handleKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !value[i] && i > 0) {
      refs.current[i - 1]?.focus()
    }
  }

  const handleChange = (i: number, v: string) => {
    const digit = v.replace(/\D/g, '').slice(-1)
    const next = [...value]
    next[i] = digit
    onChange(next)
    if (digit && i < 5) refs.current[i + 1]?.focus()
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted.length === 6) {
      onChange(pasted.split(''))
      refs.current[5]?.focus()
    }
    e.preventDefault()
  }

  return (
    <div className="flex gap-2 justify-center">
      {value.map((digit, i) => (
        <input
          key={i}
          ref={el => { refs.current[i] = el }}
          type="text" inputMode="numeric" maxLength={1}
          value={digit}
          onChange={e => handleChange(i, e.target.value)}
          onKeyDown={e => handleKey(i, e)}
          onPaste={handlePaste}
          className={`w-11 h-14 text-center text-xl font-[1000] border-2 focus:outline-none transition-colors
            ${digit ? 'border-black bg-black text-white' : 'border-black/20 bg-[#F9F9F9] text-black focus:border-[#D32F2F]'}`}
        />
      ))}
    </div>
  )
}

type Step = 'form' | 'otp' | 'forgot'

export default function AuthModal({ mode, onClose, onSwitch }: AuthModalProps) {
  const [hovered, setHovered]   = useState(false)
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [name, setName]         = useState('')
  const [confirmPw, setConfirm] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [showCPw, setShowCPw]   = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [step, setStep]         = useState<Step>('form')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [resending, setResending] = useState(false)
  const passwordRef = useRef('')

  // ── Forgot password state ────────────────────────────
  const [forgotEmail, setForgotEmail]         = useState('')
  const [forgotLoading, setForgotLoading]     = useState(false)
  const [forgotError, setForgotError]         = useState('')
  const [forgotSent, setForgotSent]           = useState(false)

  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const touch = (f: string) => setTouched(t => ({ ...t, [f]: true }))

  // ── Send password reset email ────────────────────────
  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setForgotError('')
    if (!isValidEmail(forgotEmail)) { setForgotError('Enter a valid email address.'); return }
    setForgotLoading(true)
    const { error: err } = await supabase.auth.resetPasswordForEmail(forgotEmail.trim(), {
      redirectTo: 'https://eut-catering.vercel.app/reset-password',
    })
    setForgotLoading(false)
    if (err) { setForgotError(err.message); return }
    setForgotSent(true)
  }

  const nameErr  = touched.name     && !isValidName(name)   ? 'Name must be at least 2 letters.' : ''
  const emailErr = touched.email    && !isValidEmail(email) ? 'Enter a valid email address.' : ''
  const passErr  = touched.password && !isValidPass(password) ? 'Password must be at least 8 characters.' : ''
  const cpassErr = touched.confirmPw && password !== confirmPw ? 'Passwords do not match.' : ''

  const isLogin = mode === 'login'

  // ── STEP 1: Submit form ──────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (isLogin) {
      if (!isValidEmail(email)) { setError('Enter a valid email address.'); return }
      if (!password)            { setError('Please enter your password.');  return }

      setLoading(true)
      const { data, error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password })

      if (err) {
        setLoading(false)
        setError(
          err.message === 'Email not confirmed'
            ? 'Please verify your email first. Check your inbox for the verification code.'
            : 'Invalid email or password.'
        )
        return
      }

      if (data.user) {
          // Check role and redirect accordingly
        const { data: profile } = await supabase
          .from('users')
          .select('role')
          .eq('id', data.user.id)
          .single()

        setLoading(false)
        onClose()

        if (profile?.role === 'admin') {
          window.location.href = '/admin/dashboard'
        } else {
          window.location.href = '/user/dashboard'
        }
      }

    } else {
      // Signup
      setTouched({ name: true, email: true, password: true, confirmPw: true })
      if (!isValidName(name))    { setError('Please enter a valid full name.');           return }
      if (!isValidEmail(email))  { setError('Enter a valid email address.');              return }
      if (!isValidPass(password)){ setError('Password must be at least 8 characters.');  return }
      if (password !== confirmPw){ setError('Passwords do not match.');                  return }

      // First create the account
      const { error: err } = await supabase.auth.signUp({
        email: email.trim(), password,
        options: { data: { full_name: name.trim() } },
      })
      setLoading(false)

      if (err) {
        setError(
          err.message.includes('already registered')
            ? 'This email is already registered. Try logging in.'
            : err.message
        )
        return
      }

      // Store password for post-OTP login
      passwordRef.current = password

      // Send OTP
      setLoading(true)
      const { error: otpErr } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { shouldCreateUser: false },
      })
      setLoading(false)

      if (otpErr) { setError(otpErr.message); return }
      setStep('otp')
    }
  }

  // ── STEP 2: Verify OTP ───────────────────────────────
  const handleVerifyOtp = async () => {
    const code = otp.join('')
    if (code.length < 6) { setError('Please enter all 6 digits.'); return }
    setError('')
    setLoading(true)

    const { data, error: err } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: code,
      type: 'email',
    })
    setLoading(false)

    if (err) {
      setError('Invalid or expired code. Please try again.')
      setOtp(['', '', '', '', '', ''])
      return
    }

    if (data.user) {
      // Sign in with password to get a proper session
      const { data: loginData } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: passwordRef.current,
      })
      const u = loginData?.user ?? data.user
      localStorage.setItem('eut_user', JSON.stringify({
        id: u.id, email: u.email,
        name: u.user_metadata?.full_name ?? u.email,
        role: 'User', username: u.email,
      }))
      onClose()
      window.location.href = '/user/dashboard'
    }
  }

  // ── Resend OTP ───────────────────────────────────────
  const handleResend = async () => {
    setResending(true)
    setError('')
    await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { shouldCreateUser: false },
    })
    setResending(false)
    setOtp(['', '', '', '', '', ''])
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
                {step === 'otp' ? 'VERIFY EMAIL' : step === 'forgot' ? 'FORGOT PASSWORD' : isLogin ? 'WELCOME BACK' : 'CREATE ACCOUNT'}
              </h2>
              <p className="text-[11px] font-black tracking-[0.2em] uppercase text-black/40 mt-1">
                {step === 'otp' ? `Code sent to ${email}` : step === 'forgot' ? 'We\'ll send you a reset link' : isLogin ? 'Sign in to your account' : 'Join EUT CaterEase today'}
              </p>
              <div className={`h-1 w-10 mt-3 ${isLogin ? 'bg-[#D32F2F]' : 'bg-[#FFD54F]'}`} />
            </div>

            {/* ── OTP STEP ── */}
            {step === 'otp' ? (
              <div className="space-y-6">
                <p className="text-center text-xs font-semibold text-black/50 leading-relaxed">
                  Enter the <strong className="text-black">6-digit code</strong> we sent to your email to verify your account.
                </p>

                <OTPInput value={otp} onChange={setOtp} />

                {error && (
                  <div className="flex items-center gap-2 p-3 bg-[#D32F2F]/5 border-2 border-[#D32F2F]/20">
                    <AlertCircle size={13} className="text-[#D32F2F] shrink-0" />
                    <p className="text-[10px] font-black text-[#D32F2F] uppercase">{error}</p>
                  </div>
                )}

                <button onClick={handleVerifyOtp} disabled={loading || otp.join('').length < 6}
                  className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all shadow-[4px_4px_0px_0px_#000] hover:shadow-none disabled:opacity-50 disabled:cursor-not-allowed">
                  {loading
                    ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    : 'VERIFY CODE →'
                  }
                </button>

                <div className="text-center space-y-1">
                  <p className="text-[10px] font-black text-black/30 uppercase tracking-widest">Didn't receive it?</p>
                  <button onClick={handleResend} disabled={resending}
                    className="text-[10px] font-black text-[#D32F2F] uppercase tracking-widest hover:underline disabled:opacity-40">
                    {resending ? 'Sending...' : 'Resend Code'}
                  </button>
                </div>
              </div>

            ) : step === 'forgot' ? (
            /* ── FORGOT PASSWORD STEP ── */
            <div className="space-y-5">
              {forgotSent ? (
                <div className="flex flex-col items-center gap-4 py-4">
                  <div className="w-12 h-12 bg-[#D32F2F] flex items-center justify-center">
                    <Mail size={22} className="text-white" strokeWidth={3} />
                  </div>
                  <p className="text-center text-xs font-black uppercase tracking-widest text-black">
                    Check your email for a reset link
                  </p>
                  <p className="text-center text-[10px] font-semibold text-black/40 leading-relaxed">
                    We sent a password reset link to <strong className="text-black">{forgotEmail}</strong>.
                    It may take a minute to arrive.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} className="space-y-4" noValidate>
                  <p className="text-[10px] font-black text-black/40 uppercase tracking-widest leading-relaxed">
                    Enter the email address associated with your account and we&apos;ll send you a reset link.
                  </p>
                  <div>
                    <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Email Address</label>
                    <div className="relative mt-1.5">
                      <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                      <input
                        type="email"
                        value={forgotEmail}
                        onChange={e => { setForgotEmail(e.target.value); setForgotError('') }}
                        placeholder="you@email.com"
                        className={`w-full bg-[#F9F9F9] border-2 p-3.5 pl-11 text-xs font-semibold text-black placeholder:text-black/20 focus:outline-none transition-colors ${forgotError ? 'border-[#D32F2F]' : 'border-black/10 focus:border-[#D32F2F]'}`}
                      />
                    </div>
                    {forgotError && (
                      <div className="flex items-start gap-2 p-3 bg-[#D32F2F]/5 border-2 border-[#D32F2F]/20 mt-2">
                        <AlertCircle size={13} className="text-[#D32F2F] shrink-0 mt-0.5" />
                        <p className="text-[10px] font-black text-[#D32F2F] uppercase tracking-wide">{forgotError}</p>
                      </div>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-x-0 disabled:translate-y-0"
                  >
                    {forgotLoading
                      ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      : 'SEND RESET LINK →'
                    }
                  </button>
                </form>
              )}
              <div className="pt-4 border-t-2 border-dashed border-black/10 text-center">
                <button
                  onClick={() => { setStep('form'); setForgotEmail(''); setForgotError(''); setForgotSent(false) }}
                  className="text-[10px] font-black text-[#D32F2F] uppercase tracking-widest hover:underline"
                >
                  ← Back to login
                </button>
              </div>
            </div>

            ) : (
            /* ── FORM STEP ── */
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>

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

              <div>
                <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Email Address</label>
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
                  <p className="text-[9px] text-black/30 font-semibold mt-1 ml-1">Minimum 8 characters</p>
                )}
                {isLogin && (
                  <div className="text-right mt-1">
                    <button
                      type="button"
                      onClick={() => { setStep('forgot'); setForgotEmail(email); setForgotError(''); setForgotSent(false) }}
                      className="text-[10px] font-black text-[#D32F2F] uppercase tracking-widest hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}
              </div>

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

              {error && (
                <div className="flex items-start gap-2 p-3 bg-[#D32F2F]/5 border-2 border-[#D32F2F]/20">
                  <AlertCircle size={13} className="text-[#D32F2F] shrink-0 mt-0.5" />
                  <p className="text-[10px] font-black text-[#D32F2F] uppercase tracking-wide">{error}</p>
                </div>
              )}

              <button type="submit" disabled={loading}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 mt-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-x-0 disabled:translate-y-0">
                {loading
                  ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  : <>
                      <span>{isLogin ? 'LOG IN' : 'SIGN UP'}</span>
                      <motion.div animate={{ x: hovered ? 5 : 0 }}>
                        <ArrowRight size={15} strokeWidth={3} />
                      </motion.div>
                    </>
                }
              </button>
            </form>
            )}

            {step === 'form' && (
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
