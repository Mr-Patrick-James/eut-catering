"use client"

export const dynamic = 'force-dynamic'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Search, User, Lock, ArrowRight, Menu, Mail, Eye, EyeOff } from 'lucide-react'
import { supabase } from '@/lib/supabase'

import Sidebar from '@/components/admin/Sidebar'
import NotificationPanel, { useNotifCount } from '@/components/admin/NotificationPanel'
import ProfileView from '@/components/admin/ProfileView'
import AnalyticsView from '@/components/admin/AnalyticsView'
import CalendarView from '@/components/admin/CalendarView'
import OperationalOrderBoardView from '@/components/admin/OperationalOrderBoardView'
import PartnerListView from '@/components/admin/PartnerListView'
import MenuOrganizer from '@/components/admin/MenuOrganizer'
import MenuPricingView from '@/components/admin/MenuPricingView'
import BranchPerformanceView from '@/components/admin/BranchPerformanceView'
import BroadcastView from '@/components/admin/BroadcastView'
import SystemSettings from '@/components/admin/SystemSettings'

interface AuthUser { email: string; role: string; name: string }

// ── Login Screen ─────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: (user: AuthUser) => void }) {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [hovered, setHovered]   = useState(false)

  // ── Forgot password state ────────────────────────────
  const [showForgot, setShowForgot]           = useState(false)
  const [forgotEmail, setForgotEmail]         = useState('')
  const [forgotLoading, setForgotLoading]     = useState(false)
  const [forgotError, setForgotError]         = useState('')
  const [forgotSent, setForgotSent]           = useState(false)

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setForgotError('')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail.trim())) {
      setForgotError('Enter a valid email address.')
      return
    }
    setForgotLoading(true)
    const { error: err } = await supabase.auth.resetPasswordForEmail(forgotEmail.trim(), {
      redirectTo: 'https://eut-catering.vercel.app/reset-password',
    })
    setForgotLoading(false)
    if (err) { setForgotError(err.message); return }
    setForgotSent(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // 1. Sign in with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (authError || !authData.user) {
      setError('Invalid email or password.')
      setLoading(false)
      return
    }

    // 2. Check role in users table
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('role, full_name')
      .eq('id', authData.user.id)
      .single()

    if (profileError || !profile) {
      setError('Account not found. Please contact support.')
      await supabase.auth.signOut()
      setLoading(false)
      return
    }

    if (profile.role !== 'admin') {
      setError('Access denied. Admin accounts only.')
      await supabase.auth.signOut()
      setLoading(false)
      return
    }

    onLogin({
      email: authData.user.email ?? email,
      role: 'Admin',
      name: profile.full_name ?? 'Administrator',
    })
    setLoading(false)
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
          EUT ADMIN EUT ADMIN
        </motion.span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' as const }}
        className="relative w-full max-w-sm group z-10"
      >
        {/* Offset shadow */}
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
              {showForgot ? 'FORGOT PASSWORD' : 'ADMIN PANEL'}
            </h2>
            <p className="text-[10px] font-black tracking-[0.2em] uppercase text-black/40 mt-1">
              {showForgot ? "We'll send you a reset link" : 'Sign in to continue'}
            </p>
            <div className="h-1 w-10 bg-[#D32F2F] mt-3" />
          </div>

          {/* ── Forgot Password Form ── */}
          {showForgot ? (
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
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black tracking-widest uppercase text-black/40">Email</label>
                    <div className="relative">
                      <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                      <input
                        type="email"
                        value={forgotEmail}
                        onChange={e => { setForgotEmail(e.target.value); setForgotError('') }}
                        placeholder="admin@eutcaterease.com"
                        className={`w-full bg-[#F9F9F9] border-2 p-3 pl-9 text-xs font-semibold placeholder:text-black/20 focus:outline-none transition-colors ${forgotError ? 'border-[#D32F2F]' : 'border-black/10 focus:border-[#D32F2F]'}`}
                      />
                    </div>
                    {forgotError && (
                      <p className="text-[10px] font-black text-[#D32F2F] uppercase tracking-widest">{forgotError}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 mt-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none"
                  >
                    {forgotLoading
                      ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
                      : 'SEND RESET LINK →'
                    }
                  </button>
                </form>
              )}
              <div className="pt-4 border-t-2 border-dashed border-black/10 text-center">
                <button
                  onClick={() => { setShowForgot(false); setForgotEmail(''); setForgotError(''); setForgotSent(false) }}
                  className="text-[10px] font-black text-[#D32F2F] uppercase tracking-widest hover:underline"
                >
                  ← Back to login
                </button>
              </div>
            </div>
          ) : (
          /* ── Login Form ── */
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black tracking-widest uppercase text-black/40">Email</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError('') }}
                  placeholder="admin@eutcaterease.com"
                  className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3 pl-9 text-xs font-semibold placeholder:text-black/20 focus:border-[#D32F2F] focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black tracking-widest uppercase text-black/40">Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError('') }}
                  placeholder="••••••••"
                  className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3 pl-9 pr-10 text-xs font-semibold focus:border-[#D32F2F] focus:outline-none transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 hover:text-black transition-colors"
                >
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => { setShowForgot(true); setForgotEmail(email); setForgotError(''); setForgotSent(false) }}
                  className="text-[10px] font-black text-[#D32F2F] uppercase tracking-widest hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            {error && (
              <p className="text-[10px] font-black text-[#D32F2F] uppercase tracking-widest">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 mt-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none"
            >
              <span>{loading ? 'SIGNING IN...' : 'SIGN IN'}</span>
              {!loading && (
                <motion.div animate={{ x: hovered ? 5 : 0 }}>
                  <ArrowRight size={14} strokeWidth={3} />
                </motion.div>
              )}
            </button>
          </form>
          )}
        </div>
      </motion.div>
    </div>
  )
}

// ── Dashboard ─────────────────────────────────────────────────
function Dashboard({ user, onLogout }: { user: AuthUser; onLogout: () => void }) {
  const [activeTab, setActiveTab]     = useState('Dashboard')
  const [isNotifOpen, setIsNotifOpen] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const notifCount = useNotifCount()

  return (
    <div className="flex h-screen overflow-hidden bg-[#FDFDFD] text-black font-sans">
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.02] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={onLogout}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top bar */}
        <header className="h-20 bg-white border-b-2 border-black flex items-center justify-between px-4 md:px-8 relative z-10 shrink-0">
          <div className="flex items-center gap-3">
            {/* Hamburger — mobile only */}
            <button
              onClick={() => setIsMobileOpen(true)}
              className="md:hidden p-2 border-2 border-black hover:bg-[#FFD54F] transition-colors"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
            <h2 className="text-2xl font-[1000] tracking-tighter uppercase italic">{activeTab}</h2>
          </div>
          <div className="flex items-center gap-5">
            <div className="relative hidden md:flex">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/20" size={16} />
              <input
                type="text"
                placeholder="SEARCH..."
                className="bg-[#F9F9F9] border-2 border-black/5 p-2 pl-10 text-[10px] font-black tracking-widest focus:border-black focus:outline-none w-40 transition-all"
              />
            </div>
            <button
              onClick={() => setIsNotifOpen(true)}
              className="p-2 border-2 border-black hover:bg-[#FFD54F] transition-colors relative"
            >
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D32F2F] text-white text-[8px] flex items-center justify-center font-black">
                {notifCount > 9 ? '9+' : notifCount}
              </span>
            </button>
            <div
              onClick={() => setActiveTab('Admin Profile')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-[1000] tracking-tighter uppercase italic leading-none">{user.name}</span>
                <span className="text-[7px] font-black tracking-widest text-[#D32F2F] uppercase">{user.role}</span>
              </div>
              <div className="w-10 h-10 bg-[#FFD54F] border-2 border-black flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform shadow-[2px_2px_0px_0px_#000]">
                <User size={18} strokeWidth={2.5} />
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 md:p-8 flex-1 overflow-y-auto bg-[#FDFDFD]">
          <AnimatePresence mode="wait">
            {activeTab === 'Dashboard'    && <AnalyticsView key="analytics" />}
            {activeTab === 'Calendar'     && <CalendarView key="calendar" />}
            {activeTab === 'Reservations' && <OperationalOrderBoardView key="reservations" />}
            {activeTab === 'Clients'      && <PartnerListView key="clients" />}
            {activeTab === 'Packages'     && <MenuOrganizer key="packages" />}
            {activeTab === 'Menu & Pricing' && <MenuPricingView key="menu-pricing" />}
            {activeTab === 'Reports'      && <BranchPerformanceView key="reports" />}
            {activeTab === 'Broadcast'    && <BroadcastView key="broadcast" />}
            {activeTab === 'Settings'     && <SystemSettings key="settings" />}
            {activeTab === 'Admin Profile' && <ProfileView key="profile" />}
          </AnimatePresence>
        </div>

        <NotificationPanel isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
      </main>
    </div>
  )
}

// ── Auth Guard ────────────────────────────────────────────────
export default function AdminPage() {
  const [user, setUser]       = useState<AuthUser | null>(null)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    // Check existing Supabase session on mount
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const { data: profile } = await supabase
          .from('users')
          .select('role, full_name')
          .eq('id', session.user.id)
          .single()

        if (profile?.role === 'admin') {
          setUser({
            email: session.user.email ?? '',
            role: 'Admin',
            name: profile.full_name ?? 'Administrator',
          })
        }
      }
      setChecked(true)
    })

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        setUser(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  if (!checked) return null

  if (!user) return <LoginScreen onLogin={setUser} />

  return <Dashboard user={user} onLogout={handleLogout} />
}
