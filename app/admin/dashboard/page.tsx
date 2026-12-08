"use client"

export const dynamic = 'force-dynamic'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Search, User, Lock, ArrowRight, Menu } from 'lucide-react'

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

// ── Credentials ──────────────────────────────────────────────
const CREDENTIALS: Record<string, { password: string; role: string; name: string }> = {
  admin: { password: 'admin123', role: 'Admin', name: 'Administrator' },
  user:  { password: 'user123',  role: 'User',  name: 'User' },
}

interface AuthUser { username: string; role: string; name: string }

// ── Login Screen ─────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: (user: AuthUser) => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [hovered, setHovered]   = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cred = CREDENTIALS[username.toLowerCase()]
    if (cred && cred.password === password) {
      const user = { username: username.toLowerCase(), role: cred.role, name: cred.name }
      localStorage.setItem('eut_user', JSON.stringify(user))
      onLogin(user)
    } else {
      setError('Invalid username or password.')
    }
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
            <h2 className="text-xl font-[1000] uppercase tracking-tighter text-black">ADMIN PANEL</h2>
            <p className="text-[10px] font-black tracking-[0.2em] uppercase text-black/40 mt-1">Sign in to continue</p>
            <div className="h-1 w-10 bg-[#D32F2F] mt-3" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black tracking-widest uppercase text-black/40">Username</label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D32F2F]" strokeWidth={3} />
                <input
                  type="text"
                  value={username}
                  onChange={e => { setUsername(e.target.value); setError('') }}
                  placeholder="admin or user"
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
                  type="password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError('') }}
                  placeholder="••••••••"
                  className="w-full bg-[#F9F9F9] border-2 border-black/10 p-3 pl-9 text-xs font-semibold focus:border-[#D32F2F] focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="text-[10px] font-black text-[#D32F2F] uppercase tracking-widest">{error}</p>
            )}

            <button
              type="submit"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="w-full bg-[#D32F2F] text-white py-4 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all duration-300 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 mt-2"
            >
              <span>SIGN IN</span>
              <motion.div animate={{ x: hovered ? 5 : 0 }}>
                <ArrowRight size={14} strokeWidth={3} />
              </motion.div>
            </button>
          </form>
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
    const stored = localStorage.getItem('eut_user')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (parsed.role === 'Admin') {
          setUser(parsed)
        } else {
          window.location.href = '/user/dashboard'
          return
        }
      } catch { /* ignore */ }
    }
    setChecked(true)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('eut_user')
    window.location.href = '/'
  }

  if (!checked) return null // wait for hydration

  if (!user) return <LoginScreen onLogin={setUser} />

  return <Dashboard user={user} onLogout={handleLogout} />
}
