"use client"

export const dynamic = 'force-dynamic'

import React, { useState, useEffect, useRef, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Send, MapPin, Phone, Mail, CheckCircle2, ArrowLeft,
  Lock, User, Eye, EyeOff, AlertCircle, X, ChevronDown, ChevronUp,
  UtensilsCrossed, ClipboardList,
} from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import type { Package as PkgType, MenuItem, PackageChecklistItem } from '@/lib/supabase'

// ── Validators ───────────────────────────────────────────────
const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
const isValidPass  = (v: string) => v.length >= 8

// ── OTP Input ────────────────────────────────────────────────
function OTPInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const refs = useRef<(HTMLInputElement | null)[]>([])
  const handleKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !value[i] && i > 0) refs.current[i - 1]?.focus()
  }
  const handleChange = (i: number, v: string) => {
    const digit = v.replace(/\D/g, '').slice(-1)
    const next = [...value]; next[i] = digit; onChange(next)
    if (digit && i < 5) refs.current[i + 1]?.focus()
  }
  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted.length === 6) { onChange(pasted.split('')); refs.current[5]?.focus() }
    e.preventDefault()
  }
  return (
    <div className="flex gap-2 justify-center">
      {value.map((digit, i) => (
        <input key={i} ref={el => { refs.current[i] = el }}
          type="text" inputMode="numeric" maxLength={1} value={digit}
          onChange={e => handleChange(i, e.target.value)}
          onKeyDown={e => handleKey(i, e)} onPaste={handlePaste}
          className={`w-11 h-14 text-center text-xl font-[1000] border-2 focus:outline-none transition-colors
            ${digit ? 'border-black bg-black text-white' : 'border-black/20 bg-[#F9F9F9] text-black focus:border-[#D32F2F]'}`} />
      ))}
    </div>
  )
}

// ── Auth Modal ───────────────────────────────────────────────
interface AuthModalProps {
  defaultName: string
  defaultEmail: string
  onSuccess: (userId: string, userName: string) => void
  onClose: () => void
}

function AuthModal({ defaultName, defaultEmail, onSuccess, onClose }: AuthModalProps) {
  const [mode, setMode]         = useState<'login' | 'signup'>('signup')
  const [step, setStep]         = useState<'form' | 'otp'>('form')
  const [name, setName]         = useState(defaultName)
  const [email, setEmail]       = useState(defaultEmail)
  const [password, setPassword] = useState('')
  const [confirmPw, setConfirm] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [otp, setOtp]           = useState(['','','','','',''])
  const [loading, setLoading]   = useState(false)
  const [resending, setResending] = useState(false)
  const [error, setError]       = useState('')
  const passwordRef             = useRef('')

  const isLogin = mode === 'login'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!isValidEmail(email)) { setError('Enter a valid email address.'); return }
    if (!password)             { setError('Please enter your password.'); return }

    if (isLogin) {
      setLoading(true)
      const { data, error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      setLoading(false)
      if (err) { setError('Invalid email or password.'); return }
      if (data.user) {
        localStorage.setItem('eut_user', JSON.stringify({
          id: data.user.id, email: data.user.email,
          name: data.user.user_metadata?.full_name ?? data.user.email,
          role: 'User', username: data.user.email,
        }))
        onSuccess(data.user.id, data.user.user_metadata?.full_name ?? data.user.email ?? '')
      }
    } else {
      if (!name.trim())              { setError('Full name is required.'); return }
      if (!isValidPass(password))    { setError('Password must be at least 8 characters.'); return }
      if (password !== confirmPw)    { setError('Passwords do not match.'); return }
      setLoading(true)
      const { error: err } = await supabase.auth.signUp({
        email: email.trim(), password,
        options: { data: { full_name: name.trim() } },
      })
      setLoading(false)
      if (err) {
        setError(err.message.includes('already registered')
          ? 'Email already registered. Try logging in.' : err.message)
        return
      }
      passwordRef.current = password
      setLoading(true)
      const { error: otpErr } = await supabase.auth.signInWithOtp({
        email: email.trim(), options: { shouldCreateUser: false },
      })
      setLoading(false)
      if (otpErr) { setError(otpErr.message); return }
      setStep('otp')
    }
  }

  const handleVerifyOtp = async () => {
    const code = otp.join('')
    if (code.length < 6) { setError('Please enter all 6 digits.'); return }
    setError(''); setLoading(true)
    const { data, error: err } = await supabase.auth.verifyOtp({
      email: email.trim(), token: code, type: 'email',
    })
    setLoading(false)
    if (err) { setError('Invalid or expired code.'); setOtp(['','','','','','']); return }
    if (data.user) {
      const { data: loginData } = await supabase.auth.signInWithPassword({
        email: email.trim(), password: passwordRef.current,
      })
      const u = loginData?.user ?? data.user
      localStorage.setItem('eut_user', JSON.stringify({
        id: u.id, email: u.email,
        name: u.user_metadata?.full_name ?? u.email,
        role: 'User', username: u.email,
      }))
      onSuccess(u.id, u.user_metadata?.full_name ?? u.email ?? '')
    }
  }

  return (
    <div className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm flex items-center justify-center px-4 py-6 overflow-y-auto">
      <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95 }} transition={{ duration: 0.3 }}
        className="relative w-full max-w-md my-auto group" onClick={e => e.stopPropagation()}>
        <div className={`absolute inset-0 translate-x-3 translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300 ${isLogin ? 'bg-[#FFD54F]' : 'bg-[#D32F2F]'}`} />
        <div className="relative bg-white border-2 border-black p-8">
          <button onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center border-2 border-black hover:bg-black hover:text-white transition-all">
            <X size={14} strokeWidth={3} />
          </button>

          {/* Header */}
          <div className="flex flex-col items-center mb-6 text-center">
            <div className="mb-2 leading-none">
              <span className="text-3xl font-black tracking-tight uppercase">
                <span className="text-[#FFD54F]">E</span>
                <span className="text-black mx-1">U</span>
                <span className="text-[#D32F2F]">T</span>
              </span>
            </div>
            <h2 className="text-xl font-[1000] text-black tracking-tighter uppercase">
              {step === 'otp' ? 'VERIFY EMAIL' : isLogin ? 'WELCOME BACK' : 'CREATE ACCOUNT'}
            </h2>
            <p className="text-[10px] font-black tracking-[0.2em] uppercase text-black/40 mt-1">
              {step === 'otp' ? `Code sent to ${email}` : isLogin ? 'Log in to submit your reservation' : 'Sign up to save your reservation'}
            </p>
            <div className={`h-1 w-10 mt-2 ${isLogin ? 'bg-[#D32F2F]' : 'bg-[#FFD54F]'}`} />
          </div>

          {/* OTP Step */}
          {step === 'otp' ? (
            <div className="space-y-5">
              <p className="text-center text-xs font-semibold text-black/50">
                Enter the <strong className="text-black">6-digit code</strong> sent to your email.
              </p>
              <OTPInput value={otp} onChange={setOtp} />
              {error && (
                <div className="flex items-center gap-2 p-3 bg-[#D32F2F]/5 border-2 border-[#D32F2F]/20">
                  <AlertCircle size={12} className="text-[#D32F2F] shrink-0" />
                  <p className="text-[10px] font-black text-[#D32F2F] uppercase">{error}</p>
                </div>
              )}
              <button onClick={handleVerifyOtp} disabled={loading || otp.join('').length < 6}
                className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-2 hover:bg-black transition-all shadow-[4px_4px_0px_0px_#000] hover:shadow-none disabled:opacity-50">
                {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'VERIFY CODE →'}
              </button>
              <div className="text-center">
                <button onClick={async () => { setResending(true); setOtp(['','','','','','']); await supabase.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: false } }); setResending(false) }}
                  disabled={resending} className="text-[10px] font-black text-[#D32F2F] uppercase tracking-widest hover:underline disabled:opacity-40">
                  {resending ? 'Sending...' : 'Resend Code'}
                </button>
              </div>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              {!isLogin && (
                <div>
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Full Name</label>
                  <div className="relative mt-1">
                    <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                    <input type="text" value={name} onChange={e => { setName(e.target.value); setError('') }}
                      placeholder="e.g. Juan dela Cruz"
                      className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3 pl-10 text-xs font-semibold focus:outline-none focus:border-[#D32F2F]" />
                  </div>
                </div>
              )}
              <div>
                <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Email</label>
                <div className="relative mt-1">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                  <input type="email" value={email} onChange={e => { setEmail(e.target.value); setError('') }}
                    placeholder="you@email.com"
                    className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3 pl-10 text-xs font-semibold focus:outline-none focus:border-[#D32F2F]" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Password</label>
                <div className="relative mt-1">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                  <input type={showPw ? 'text' : 'password'} value={password}
                    onChange={e => { setPassword(e.target.value); setError('') }}
                    placeholder="••••••••"
                    className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3 pl-10 pr-10 text-xs font-semibold focus:outline-none focus:border-[#D32F2F]" />
                  <button type="button" onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 hover:text-black">
                    {showPw ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                </div>
              </div>
              {!isLogin && (
                <div>
                  <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Confirm Password</label>
                  <div className="relative mt-1">
                    <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                    <input type={showPw ? 'text' : 'password'} value={confirmPw}
                      onChange={e => { setConfirm(e.target.value); setError('') }}
                      placeholder="••••••••"
                      className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3 pl-10 text-xs font-semibold focus:outline-none focus:border-[#D32F2F]" />
                  </div>
                </div>
              )}
              {error && (
                <div className="flex items-start gap-2 p-3 bg-[#D32F2F]/5 border-2 border-[#D32F2F]/20">
                  <AlertCircle size={12} className="text-[#D32F2F] shrink-0 mt-0.5" />
                  <p className="text-[10px] font-black text-[#D32F2F] uppercase">{error}</p>
                </div>
              )}
              <button type="submit" disabled={loading}
                className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-2 hover:bg-black transition-all shadow-[4px_4px_0px_0px_#000] hover:shadow-none disabled:opacity-60 mt-2">
                {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : isLogin ? 'LOG IN & SAVE RESERVATION' : 'SIGN UP & SAVE RESERVATION'}
              </button>
              <div className="mt-4 pt-4 border-t-2 border-dashed border-black/10 text-center">
                <p className="text-[10px] font-black text-black/30 tracking-[0.15em] uppercase">
                  {isLogin ? "No account? " : 'Have an account? '}
                  <button type="button" onClick={() => { setMode(isLogin ? 'signup' : 'login'); setError('') }}
                    className="text-[#D32F2F] hover:underline">
                    {isLogin ? 'Sign Up' : 'Log In'}
                  </button>
                </p>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  )
}

// ── Package Checklist Selector ───────────────────────────────
function ChecklistSelector({
  checklist, selected, onChange,
}: {
  checklist: PackageChecklistItem[]
  selected: Record<number, boolean>
  onChange: (v: Record<number, boolean>) => void
}) {
  const [open, setOpen] = useState(true)
  const toggle = (i: number) => onChange({ ...selected, [i]: !selected[i] })
  const count = Object.values(selected).filter(Boolean).length

  return (
    <div className="border-2 border-black">
      <button type="button" onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 bg-black/5 hover:bg-black/10 transition-colors">
        <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
          <ClipboardList size={13} />
          Package Checklist
          <span className="px-2 py-0.5 bg-[#D32F2F] text-white text-[8px] font-black">{count}/{checklist.length} selected</span>
        </span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && (
        <div className="p-4 border-t-2 border-black space-y-2 max-h-64 overflow-y-auto">
          <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mb-3">
            Check the items you want included in your package
          </p>
          {checklist.map((row, i) => (
            <label key={i} className={`flex items-center gap-3 p-2.5 border-2 cursor-pointer transition-all
              ${selected[i] ? 'border-black bg-[#FFD54F]/20' : 'border-black/20 bg-white hover:border-black/50'}`}>
              <div className={`w-4 h-4 border-2 border-black shrink-0 flex items-center justify-center transition-colors
                ${selected[i] ? 'bg-black' : 'bg-white'}`}>
                {selected[i] && <span className="text-white text-[8px] font-black">✓</span>}
              </div>
              <input type="checkbox" checked={!!selected[i]} onChange={() => toggle(i)} className="hidden" />
              <div className="flex-1 min-w-0">
                <span className="text-xs font-bold text-black">{row.qty && <span className="text-[#D32F2F] font-black mr-1">{row.qty}x</span>}{row.item}</span>
                {row.charge && row.charge !== 'N/A' && (
                  <span className="ml-2 text-[9px] text-black/50 font-semibold">₱{row.charge}</span>
                )}
              </div>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Menu Food Selector ───────────────────────────────────────
function MenuSelector({
  menuItems, selected, onChange,
}: {
  menuItems: MenuItem[]
  selected: Record<string, boolean>
  onChange: (v: Record<string, boolean>) => void
}) {
  const [open, setOpen]           = useState(true)
  const [activeCategory, setActive] = useState('All')
  const categories = ['All', ...Array.from(new Set(menuItems.map(i => i.category))).sort()]
  const filtered = activeCategory === 'All' ? menuItems : menuItems.filter(i => i.category === activeCategory)
  const count = Object.values(selected).filter(Boolean).length
  const toggle = (id: string) => onChange({ ...selected, [id]: !selected[id] })

  return (
    <div className="border-2 border-black">
      <button type="button" onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 bg-black/5 hover:bg-black/10 transition-colors">
        <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
          <UtensilsCrossed size={13} />
          Food Preferences
          <span className="px-2 py-0.5 bg-[#D32F2F] text-white text-[8px] font-black">{count} selected</span>
        </span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && (
        <div className="border-t-2 border-black">
          {/* Category tabs */}
          <div className="flex gap-1.5 p-3 flex-wrap border-b-2 border-black/10 bg-[#F9F9F9]">
            {categories.map(cat => (
              <button key={cat} type="button" onClick={() => setActive(cat)}
                className={`px-3 py-1.5 text-[8px] font-black tracking-widest uppercase border-2 border-black transition-all whitespace-nowrap
                  ${activeCategory === cat ? 'bg-black text-white' : 'bg-white hover:bg-black/5'}`}>
                {cat}
              </button>
            ))}
          </div>
          <div className="p-3 max-h-64 overflow-y-auto space-y-1">
            <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mb-2">
              Select your preferred food items
            </p>
            {filtered.filter(i => i.status === 'Available').map(item => (
              <label key={item.id} className={`flex items-center gap-3 p-2.5 border-2 cursor-pointer transition-all
                ${selected[item.id] ? 'border-black bg-[#FFD54F]/20' : 'border-black/20 bg-white hover:border-black/50'}`}>
                <div className={`w-4 h-4 border-2 border-black shrink-0 flex items-center justify-center transition-colors
                  ${selected[item.id] ? 'bg-black' : 'bg-white'}`}>
                  {selected[item.id] && <span className="text-white text-[8px] font-black">✓</span>}
                </div>
                <input type="checkbox" checked={!!selected[item.id]} onChange={() => toggle(item.id)} className="hidden" />
                <div className="flex-1 flex items-center justify-between gap-2 min-w-0">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-black truncate">{item.name}</p>
                    {item.description && (
                      <p className="text-[9px] text-black/50 truncate">{item.description}</p>
                    )}
                  </div>
                  <span className="text-xs font-[1000] text-[#D32F2F] shrink-0">₱{Number(item.price).toLocaleString()}</span>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Main Page ────────────────────────────────────────────────
interface FormData {
  fullName: string; email: string; phone: string
  eventType: string; eventDate: string; guests: string
  packageId: string; packageName: string; notes: string
}

const EMPTY_FORM: FormData = {
  fullName: '', email: '', phone: '',
  eventType: '', eventDate: '', guests: '',
  packageId: '', packageName: '', notes: '',
}

function CateringReservationInquiryInner() {
  const searchParams = useSearchParams()
  const preselectedId = searchParams.get('packageId') ?? ''

  const [packages, setPackages]     = useState<PkgType[]>([])
  const [menuItems, setMenuItems]   = useState<MenuItem[]>([])
  const [form, setForm]             = useState<FormData>({ ...EMPTY_FORM, packageId: preselectedId })
  const [checklistSelected, setChecklistSelected] = useState<Record<number, boolean>>({})
  const [menuSelected, setMenuSelected]           = useState<Record<string, boolean>>({})
  const [showAuth, setShowAuth]     = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted]   = useState(false)
  const [error, setError]           = useState('')

  useEffect(() => {
    supabase.from('packages').select('*').eq('status', 'Available').order('sort_order')
      .then(({ data }) => { if (data) setPackages(data) })
    supabase.from('menu_items').select('*').order('category').order('name')
      .then(({ data }) => { if (data) setMenuItems(data) })
  }, [])

  // Once packages load, sync the package name for the preselected ID
  useEffect(() => {
    if (preselectedId && packages.length > 0) {
      const pkg = packages.find(p => p.id === preselectedId)
      if (pkg) setForm(f => ({ ...f, packageId: pkg.id, packageName: pkg.name }))
    }
  }, [packages, preselectedId])

  // When package changes, reset checklist selection and pre-select all items
  const selectedPkg = packages.find(p => p.id === form.packageId)
  useEffect(() => {
    if (selectedPkg?.checklist) {
      const defaults: Record<number, boolean> = {}
      selectedPkg.checklist.forEach((_, i) => { defaults[i] = true })
      setChecklistSelected(defaults)
    } else {
      setChecklistSelected({})
    }
  }, [form.packageId])

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.fullName.trim()) { setError('Full name is required.'); return }
    if (!form.email.trim())    { setError('Email is required.'); return }
    if (!form.phone.trim())    { setError('Phone number is required.'); return }
    if (!form.eventType)       { setError('Please select an event type.'); return }
    if (!form.eventDate)       { setError('Please select an event date.'); return }
    if (!form.guests)          { setError('Please enter number of guests.'); return }
    if (!form.packageId)       { setError('Please select a package.'); return }

    // Check if already logged in
    const stored = localStorage.getItem('eut_user')
    if (stored) {
      try {
        const user = JSON.parse(stored)
        saveReservation(user.id, user.name)
        return
      } catch { /* fall through to auth modal */ }
    }
    setShowAuth(true)
  }

  const saveReservation = async (userId: string, userName: string) => {
    setShowAuth(false)
    setSubmitting(true)

    // Build selected checklist items
    const selectedChecklistItems = selectedPkg?.checklist
      ?.filter((_, i) => checklistSelected[i])
      ?? []

    // Build selected menu items
    const selectedMenuItems = menuItems
      .filter(m => menuSelected[m.id])
      .map(m => ({ id: m.id, name: m.name, category: m.category, price: m.price }))

    const { error: err } = await supabase.from('reservations').insert({
      user_id:               userId,
      full_name:             form.fullName,
      email:                 form.email,
      phone:                 form.phone,
      event_type:            form.eventType,
      package_id:            form.packageId || null,
      package_name:          form.packageName,
      event_date:            form.eventDate,
      event_time:            '12:00',
      venue_type:            'Both',
      guest_count:           Number(form.guests),
      special_requests:      form.notes || null,
      selected_checklist:    selectedChecklistItems.length > 0 ? selectedChecklistItems : null,
      selected_menu_items:   selectedMenuItems.length > 0 ? selectedMenuItems : null,
      status:                'Pending',
    })

    setSubmitting(false)

    if (err) {
      setError('Failed to save reservation: ' + err.message)
      return
    }

    // Send admin notification email
    try {
      await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type:          'new_reservation',
          clientName:    form.fullName,
          clientEmail:   form.email,
          clientPhone:   form.phone,
          eventType:     form.eventType,
          packageName:   form.packageName,
          eventDate:     form.eventDate,
          eventTime:     '12:00',
          venueType:     'TBD',
          guestCount:    Number(form.guests),
          specialRequests: form.notes || '',
          reservationId: 'pending',
        }),
      })
    } catch { /* non-blocking */ }

    // Update localStorage name if needed
    const stored = localStorage.getItem('eut_user')
    if (stored) {
      try {
        const u = JSON.parse(stored)
        localStorage.setItem('eut_user', JSON.stringify({ ...u, name: userName }))
      } catch { /* ignore */ }
    }

    setSubmitted(true)
  }

  // ── Success screen ───────────────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-6">
        <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-lg w-full bg-black border border-white/10 p-14 text-center">
          <div className="w-24 h-24 border-4 border-[#D32F2F] flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} className="text-[#D32F2F]" />
          </div>
          <h2 className="text-4xl font-black text-white tracking-tight uppercase leading-tight mb-4">
            RESERVATION<br />SUBMITTED!
          </h2>
          <p className="text-white/60 text-sm font-medium leading-relaxed mb-4">
            Thank you! Our team will review your inquiry and get back to you within 24 hours.
          </p>
          <p className="text-white/40 text-xs font-semibold mb-10">
            After confirmation, visit <span className="text-white">EUT Snack House, Basa St, Naujan, Oriental Mindoro</span> to pay the down payment.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/user/dashboard"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#D32F2F] text-white font-black tracking-widest text-xs uppercase hover:bg-white hover:text-black transition-colors">
              VIEW MY RESERVATIONS
            </Link>
            <Link href="/#the-packages"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FFD54F] text-black font-black tracking-widest text-xs uppercase hover:bg-yellow-300 transition-colors">
              <ArrowLeft size={14} /> BACK TO PACKAGES
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  // ── Main form ────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-hidden">

      {/* LEFT PANEL */}
      <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="relative lg:w-[42%] bg-black flex flex-col justify-center px-10 md:px-16 py-20 lg:py-0 overflow-hidden lg:sticky lg:top-0 lg:h-screen">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute bg-[#D32F2F]/20"
            style={{ width: '160%', height: '55%', top: '-10%', left: '-30%', transform: 'rotate(-18deg)', transformOrigin: 'left center' }} />
        </div>
        <span className="absolute select-none pointer-events-none font-black text-white/[0.03] tracking-widest uppercase whitespace-nowrap"
          style={{ fontSize: 'clamp(60px,10vw,100px)', writingMode: 'vertical-rl', transform: 'rotate(180deg)', right: '-20px', top: '50%', translate: '0 -50%' }} aria-hidden>
          EUT CATEREASE
        </span>
        <Link href="/#the-packages"
          className="relative z-10 inline-flex items-center gap-2 text-white/40 hover:text-white font-bold text-[10px] tracking-widest uppercase mb-12 transition-colors group self-start">
          <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> Back to Packages
        </Link>
        <div className="relative z-10 space-y-6 mb-14">
          <p className="text-[#D32F2F] font-black text-xs tracking-[0.4em] uppercase">EUT CaterEase — Eat, Unwind, Tea</p>
          <h1 className="font-black text-white uppercase leading-none tracking-tighter" style={{ fontSize: 'clamp(52px,7vw,88px)' }}>
            BOOK YOUR<br /><span className="text-[#D32F2F]">EVENT</span>
          </h1>
          <p className="text-white/50 text-sm font-medium max-w-xs leading-relaxed">
            Fill in the form, customize your package, and our team will craft a catering experience tailored to your celebration.
          </p>
        </div>
        <div className="relative z-10 space-y-5">
          {[
            { icon: <Mail size={16} className="text-white" />, label: 'Email', value: 'eutsnackhouse@gmail.com' },
            { icon: <Phone size={16} className="text-white" />, label: 'Phone', value: '+63 960 606 7079' },
            { icon: <MapPin size={16} className="text-white" />, label: 'Address', value: 'Basa St, Naujan, 5204 Oriental Mindoro' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-9 h-9 bg-[#D32F2F] flex items-center justify-center shrink-0">{item.icon}</div>
              <div>
                <p className="text-white/30 text-[9px] font-black uppercase tracking-widest">{item.label}</p>
                <p className="text-white text-sm font-semibold">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* RIGHT PANEL */}
      <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="lg:w-[58%] bg-white flex items-start justify-center px-8 md:px-14 py-16 overflow-y-auto">
        <div className="w-full max-w-2xl">
          <h2 className="text-2xl font-black text-black uppercase tracking-tight mb-2">Reservation Inquiry</h2>
          <p className="text-xs text-black/40 font-semibold mb-8">Fill out all sections below. You&apos;ll be asked to log in or sign up before submitting.</p>

          {error && (
            <div className="flex items-center gap-2 p-3 mb-6 bg-[#D32F2F]/5 border-2 border-[#D32F2F]/20">
              <AlertCircle size={13} className="text-[#D32F2F] shrink-0" />
              <p className="text-[10px] font-black text-[#D32F2F] uppercase">{error}</p>
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-10">

            {/* 01 — Contact Details */}
            <div className="border-l-4 border-[#D32F2F] pl-5 space-y-5">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">01 — Contact Details</p>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Full Name</label>
                <input type="text" required value={form.fullName}
                  onChange={e => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Juan dela Cruz"
                  className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold bg-transparent placeholder:text-black/20 transition-colors" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Email</label>
                  <input type="email" required value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="juan@example.com"
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold bg-transparent placeholder:text-black/20 transition-colors" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Phone Number</label>
                  <input type="tel" required value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+63 9XX XXX XXXX"
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold bg-transparent placeholder:text-black/20 transition-colors" />
                </div>
              </div>
            </div>

            {/* 02 — Event Details */}
            <div className="border-l-4 border-[#D32F2F] pl-5 space-y-5">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">02 — Event Details</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Event Type</label>
                  <select required value={form.eventType}
                    onChange={e => setForm({ ...form, eventType: e.target.value })}
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold bg-transparent appearance-none cursor-pointer transition-colors">
                    <option value="" disabled>Select type</option>
                    {['Birthday','Debut','Wedding','Corporate','Reunion','Other'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Event Date</label>
                  <input type="date" required value={form.eventDate}
                    min={new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0]}
                    onChange={e => setForm({ ...form, eventDate: e.target.value })}
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold bg-transparent transition-colors" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Number of Guests</label>
                  <input type="number" required min={1} value={form.guests}
                    onChange={e => setForm({ ...form, guests: e.target.value })}
                    placeholder="e.g. 80"
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold bg-transparent placeholder:text-black/20 transition-colors" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40">Preferred Package</label>
                  <select required value={form.packageId}
                    onChange={e => {
                      const pkg = packages.find(p => p.id === e.target.value)
                      setForm({ ...form, packageId: e.target.value, packageName: pkg?.name ?? '' })
                    }}
                    className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold bg-transparent appearance-none cursor-pointer transition-colors">
                    <option value="" disabled>Select package</option>
                    {packages.map(p => <option key={p.id} value={p.id}>{p.name} — {p.capacity}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* 03 — Package Customization */}
            {selectedPkg && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="border-l-4 border-[#FFD54F] pl-5 space-y-4">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-black">03 — Customize Your Package</p>
                <p className="text-[11px] text-black/50 font-semibold -mt-2">
                  Select the items you want from the <strong className="text-black">{selectedPkg.name}</strong> and pick your preferred food.
                </p>
                {selectedPkg.checklist && selectedPkg.checklist.length > 0 && (
                  <ChecklistSelector
                    checklist={selectedPkg.checklist}
                    selected={checklistSelected}
                    onChange={setChecklistSelected}
                  />
                )}
                <MenuSelector
                  menuItems={menuItems}
                  selected={menuSelected}
                  onChange={setMenuSelected}
                />
              </motion.div>
            )}

            {/* 04 — Special Requests */}
            <div className="border-l-4 border-[#D32F2F] pl-5 space-y-3">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">
                {selectedPkg ? '04' : '03'} — Special Requests
              </p>
              <textarea rows={3} value={form.notes}
                onChange={e => setForm({ ...form, notes: e.target.value })}
                placeholder="Dietary requirements, theme, venue details, or anything we should know…"
                className="w-full border-b border-black/20 py-2.5 focus:outline-none focus:border-[#D32F2F] text-sm font-semibold bg-transparent resize-none placeholder:text-black/20 transition-colors" />
            </div>

            {/* Submit */}
            <button type="submit" disabled={submitting}
              className="w-full py-5 bg-[#D32F2F] text-white font-black tracking-[0.25em] text-sm uppercase flex items-center justify-center gap-3 hover:bg-black transition-colors shadow-[6px_6px_0px_0px_#FFD54F] hover:shadow-[3px_3px_0px_0px_#FFD54F] active:shadow-none disabled:opacity-50">
              {submitting
                ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                : <><Send size={16} /> SEND RESERVATION INQUIRY</>
              }
            </button>
            <p className="text-center text-[10px] text-black/30 font-semibold uppercase tracking-widest -mt-6">
              You&apos;ll be asked to log in or sign up to confirm
            </p>
          </form>
        </div>
      </motion.div>

      {/* Auth Modal */}
      <AnimatePresence>
        {showAuth && (
          <AuthModal
            defaultName={form.fullName}
            defaultEmail={form.email}
            onSuccess={saveReservation}
            onClose={() => setShowAuth(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default function CateringReservationInquiry() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center"><div className="w-8 h-8 border-4 border-[#D32F2F] border-t-transparent rounded-full animate-spin" /></div>}>
      <CateringReservationInquiryInner />
    </Suspense>
  )
}
