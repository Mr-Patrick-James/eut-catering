"use client"

export const dynamic = 'force-dynamic'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, CalendarCheck, ClipboardList,
  Package, UtensilsCrossed, LogOut, User, Bell,
  ChevronRight, ChevronLeft, Clock, CheckCircle,
  XCircle, AlertCircle, ArrowRight, Home, Sun,
  MapPin, Phone, Mail, Plus, X, Send
} from 'lucide-react'
import Link from 'next/link'

interface AuthUser { username: string; role: string; name: string }

// ── Mock data ─────────────────────────────────────────────────
const myReservations = [
  { id: 'RES-1001', pkg: 'Intimate Package', eventType: 'Birthday', date: 'Dec 10, 2024', time: '10:00 AM', venue: 'Indoor', guests: 50, status: 'Confirmed' },
  { id: 'RES-1005', pkg: 'Social Package', eventType: 'Debut', date: 'Dec 28, 2024', time: '2:00 PM', venue: 'Outdoor', guests: 120, status: 'Pending' },
]

const packages = [
  { name: 'INTIMATE', capacity: 'Up to 50 pax', desc: 'Perfect for birthdays, anniversaries, and small gatherings.', includes: ['Basic table setup', 'Food stations', '2 service staff', '3-hour coverage'], color: '#FFD54F' },
  { name: 'SOCIAL', capacity: 'Up to 150 pax', desc: 'Ideal for debuts, reunions, and medium-scale celebrations.', includes: ['Full table setup', 'Buffet stations', '5 service staff', '5-hour coverage'], color: '#D32F2F' },
  { name: 'GRAND', capacity: '150+ pax', desc: 'Full-scale catering for weddings and large gatherings.', includes: ['Premium setup', 'Live cooking stations', '10 service staff', 'Full-day coverage'], color: '#000' },
  { name: 'CORPORATE', capacity: 'Custom pax', desc: 'Tailored solutions for company events and meetings.', includes: ['Custom setup', 'Plated or buffet', 'Dedicated coordinator', 'Flexible duration'], color: '#000' },
]

const menuItems = [
  { name: 'Chicken Adobo', category: 'Main Course', price: 350 },
  { name: 'Pork Liempo', category: 'Main Course', price: 380 },
  { name: 'Pancit Bihon', category: 'Noodles', price: 280 },
  { name: 'Steamed Rice', category: 'Rice', price: 50 },
  { name: 'Buko Pandan', category: 'Dessert', price: 120 },
  { name: 'Iced Tea (1L)', category: 'Drinks', price: 80 },
  { name: 'Lomi', category: 'Noodles', price: 300 },
  { name: 'Leche Flan', category: 'Dessert', price: 150 },
]

const statusConfig: Record<string, { color: string; icon: React.ReactNode; bg: string }> = {
  Confirmed: { color: 'text-green-700', bg: 'bg-green-100', icon: <CheckCircle size={13} /> },
  Pending:   { color: 'text-black', bg: 'bg-[#FFD54F]', icon: <Clock size={13} /> },
  Cancelled: { color: 'text-white', bg: 'bg-[#D32F2F]', icon: <XCircle size={13} /> },
}

// ── Nav tabs ─────────────────────────────────────────────────
const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'My Reservations', icon: ClipboardList },
  { name: 'Book Now', icon: CalendarCheck },
  { name: 'Packages', icon: Package },
  { name: 'Menu', icon: UtensilsCrossed },
]

// ── Booking form ─────────────────────────────────────────────
function BookingForm({ user }: { user: AuthUser }) {
  const [form, setForm] = useState({
    fullName: user.name,
    email: '',
    phone: '',
    eventType: '',
    date: '',
    time: '',
    venue: 'Indoor',
    guests: '',
    pkg: '',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center space-y-6"
      >
        <div className="w-20 h-20 bg-[#FFD54F] border-4 border-black flex items-center justify-center shadow-[6px_6px_0px_0px_#000]">
          <CheckCircle size={40} strokeWidth={2.5} />
        </div>
        <h3 className="text-3xl font-[1000] uppercase tracking-tighter">Reservation <span className="text-[#D32F2F]">Submitted!</span></h3>
        <p className="text-sm text-black/60 font-semibold max-w-sm leading-relaxed">
          Your reservation request has been submitted. Our team will review and confirm within 24 hours. Please visit EUT Catering to pay the down payment after confirmation.
        </p>
        <div className="p-4 bg-[#F9F9F9] border-2 border-black text-left space-y-1 w-full max-w-xs">
          <p className="text-[9px] font-black uppercase tracking-widest text-black/40">Booking Details</p>
          <p className="text-sm font-bold">{form.pkg} · {form.eventType}</p>
          <p className="text-sm font-bold">{form.date} at {form.time}</p>
          <p className="text-sm font-bold">{form.venue} · {form.guests} guests</p>
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="px-8 py-3 bg-black text-white font-black tracking-widest uppercase text-xs hover:bg-[#D32F2F] transition-colors"
        >
          Make Another Booking
        </button>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-10">
      <div>
        <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">New Reservation</span>
        <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Book an <span className="text-black/40">Event</span></h3>
      </div>

      {/* Important note */}
      <div className="flex items-start gap-3 p-4 bg-[#FFD54F]/20 border-2 border-[#FFD54F] border-dashed">
        <AlertCircle size={16} className="text-black shrink-0 mt-0.5" />
        <p className="text-[11px] font-semibold text-black/70 leading-relaxed">
          <strong>Note:</strong> After your reservation is confirmed online, you must visit EUT Catering in person to pay the required down payment to secure your booking.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 01 */}
        <div className="border-l-4 border-[#D32F2F] pl-5 space-y-4">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">01 — Contact Details</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Full Name</label>
              <input type="text" required value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})}
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent transition-colors" />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Email</label>
              <input type="text" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                placeholder="juan@example.com"
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent transition-colors placeholder:text-black/20" />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Phone Number</label>
              <input type="text" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                placeholder="+63 9XX XXX XXXX"
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent transition-colors placeholder:text-black/20" />
            </div>
          </div>
        </div>

        {/* Section 02 */}
        <div className="border-l-4 border-[#D32F2F] pl-5 space-y-4">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">02 — Event Details</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Event Type</label>
              <select required value={form.eventType} onChange={e => setForm({...form, eventType: e.target.value})}
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent appearance-none transition-colors">
                <option value="">Select type</option>
                <option>Birthday</option>
                <option>Debut</option>
                <option>Wedding</option>
                <option>Corporate</option>
                <option>Reunion</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Preferred Package</label>
              <select required value={form.pkg} onChange={e => setForm({...form, pkg: e.target.value})}
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent appearance-none transition-colors">
                <option value="">Select package</option>
                <option>Intimate Package — up to 50 pax</option>
                <option>Social Package — up to 150 pax</option>
                <option>Grand Package — 150+ pax</option>
                <option>Corporate Package — Custom</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Event Date</label>
              <input type="date" required value={form.date} onChange={e => setForm({...form, date: e.target.value})}
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent transition-colors" />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Event Time</label>
              <input type="time" required value={form.time} onChange={e => setForm({...form, time: e.target.value})}
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent transition-colors" />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Venue Type</label>
              <select value={form.venue} onChange={e => setForm({...form, venue: e.target.value})}
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent appearance-none transition-colors">
                <option>Indoor</option>
                <option>Outdoor</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40">Number of Guests</label>
              <input type="number" required min={1} value={form.guests} onChange={e => setForm({...form, guests: e.target.value})}
                placeholder="e.g. 80"
                className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent transition-colors placeholder:text-black/20" />
            </div>
          </div>
        </div>

        {/* Section 03 */}
        <div className="border-l-4 border-[#D32F2F] pl-5 space-y-3">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D32F2F]">03 — Special Requests</p>
          <textarea rows={3} value={form.notes} onChange={e => setForm({...form, notes: e.target.value})}
            placeholder="Any dietary requirements, special setup requests, or notes for the EUT team..."
            className="w-full border-b-2 border-black/20 py-2.5 text-sm font-semibold focus:border-[#D32F2F] focus:outline-none bg-transparent transition-colors resize-none placeholder:text-black/20" />
        </div>

        <button type="submit"
          className="w-full py-4 bg-[#D32F2F] text-white font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all duration-300 shadow-[6px_6px_0px_0px_#FFD54F] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
        >
          <Send size={15} /> SUBMIT RESERVATION
        </button>
      </form>
    </motion.div>
  )
}

// ── Main page ─────────────────────────────────────────────────
export default function UserDashboard() {
  const [user, setUser]       = useState<AuthUser | null>(null)
  const [checked, setChecked] = useState(false)
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('eut_user')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        // Only allow non-admin users here
        if (parsed.role !== 'Admin') setUser(parsed)
        else window.location.href = '/admin/dashboard'
      } catch { /* ignore */ }
    }
    setChecked(true)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('eut_user')
    window.location.href = '/'
  }

  if (!checked) return null
  if (!user) {
    return (
      <div className="min-h-screen bg-[#F9F9F9] flex flex-col items-center justify-center gap-6 px-6 text-center">
        <h2 className="text-3xl font-[1000] uppercase tracking-tighter">Please <span className="text-[#D32F2F]">Log In</span></h2>
        <p className="text-sm text-black/50 font-semibold">You need to be logged in to access this page.</p>
        <Link href="/" className="px-8 py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase text-xs hover:bg-black transition-colors">
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#F9F9F9] text-black font-sans">

      {/* ── SIDEBAR ── */}
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      <aside className={`fixed md:sticky top-0 h-screen w-72 bg-white border-r-2 border-black flex flex-col z-50 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        {/* Header */}
        <div className="p-6 border-b-2 border-black bg-[#F9F9F9] h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black tracking-tight">
              <span className="text-[#FFD54F]">E</span>
              <span className="text-black">U</span>
              <span className="text-[#D32F2F]">T</span>
            </span>
            <div>
              <p className="font-[1000] text-sm tracking-tighter uppercase leading-none">CaterEase</p>
              <p className="text-[9px] font-black text-[#D32F2F] uppercase tracking-widest">Customer Portal</p>
            </div>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-1 border-2 border-black">
            <X size={14} />
          </button>
        </div>

        {/* User info */}
        <div className="p-4 border-b-2 border-black bg-[#FFD54F]/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black flex items-center justify-center shrink-0">
              <User size={18} className="text-[#FFD54F]" />
            </div>
            <div>
              <p className="font-[1000] text-sm uppercase tracking-tight leading-none">{user.name}</p>
              <p className="text-[9px] font-black text-black/40 uppercase tracking-widest mt-0.5">Customer</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const isActive = activeTab === item.name
            return (
              <button
                key={item.name}
                onClick={() => { setActiveTab(item.name); setIsSidebarOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3 border-2 transition-all text-left ${
                  isActive
                    ? 'bg-[#D32F2F] text-white border-black shadow-[-4px_4px_0px_0px_#000] translate-x-1 -translate-y-1'
                    : 'border-transparent text-black/50 hover:text-black hover:bg-slate-50'
                }`}
              >
                <item.icon size={16} className={isActive ? 'text-white' : ''} />
                <span className="font-black text-[10px] tracking-[0.2em] uppercase">{item.name}</span>
              </button>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t-2 border-black bg-[#F9F9F9]">
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-black/40 hover:text-[#D32F2F] font-black tracking-widest uppercase text-[10px] transition-colors">
            <LogOut size={16} />
            LOGOUT
          </button>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-white border-b-2 border-black flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="md:hidden p-2 border-2 border-black">
              <ChevronRight size={16} />
            </button>
            <h2 className="text-lg font-[1000] tracking-tighter uppercase italic">{activeTab}</h2>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="text-[9px] font-black uppercase tracking-widest text-black/40 hover:text-black transition-colors hidden sm:block">
              ← Back to Site
            </Link>
            <div className="w-8 h-8 bg-[#FFD54F] border-2 border-black flex items-center justify-center">
              <User size={14} />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 md:p-8 flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">

            {/* ── DASHBOARD ── */}
            {activeTab === 'Dashboard' && (
              <motion.div key="dashboard" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div>
                  <h3 className="text-3xl font-[1000] uppercase tracking-tighter">Welcome back, <span className="text-[#D32F2F]">{user.name}!</span></h3>
                  <p className="text-sm text-black/50 font-semibold mt-1">Manage your catering reservations here.</p>
                </div>

                {/* Quick stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: 'My Reservations', value: myReservations.length, color: '#D32F2F' },
                    { label: 'Confirmed', value: myReservations.filter(r => r.status === 'Confirmed').length, color: '#000' },
                    { label: 'Pending', value: myReservations.filter(r => r.status === 'Pending').length, color: '#FFD54F' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white border-2 border-black p-5 shadow-[4px_4px_0px_0px_#000]">
                      <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mb-1">{stat.label}</p>
                      <p className="text-3xl font-[1000] italic" style={{ color: stat.color }}>{stat.value}</p>
                    </div>
                  ))}
                </div>

                {/* Quick actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button onClick={() => setActiveTab('Book Now')}
                    className="flex items-center justify-between p-5 bg-[#D32F2F] text-white border-2 border-black shadow-[6px_6px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all group">
                    <div>
                      <p className="font-[1000] text-lg uppercase tracking-tighter leading-none">Book an Event</p>
                      <p className="text-[10px] font-black opacity-70 mt-1 uppercase tracking-widest">Submit a new reservation</p>
                    </div>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button onClick={() => setActiveTab('My Reservations')}
                    className="flex items-center justify-between p-5 bg-white border-2 border-black shadow-[6px_6px_0px_0px_#FFD54F] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all group">
                    <div>
                      <p className="font-[1000] text-lg uppercase tracking-tighter leading-none">My Reservations</p>
                      <p className="text-[10px] font-black text-black/50 mt-1 uppercase tracking-widest">Track your bookings</p>
                    </div>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Recent reservations */}
                <div className="bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000]">
                  <div className="p-5 border-b-2 border-black bg-[#F9F9F9]">
                    <p className="font-[1000] text-sm uppercase tracking-widest">Recent Reservations</p>
                  </div>
                  {myReservations.slice(0, 2).map(res => {
                    const sc = statusConfig[res.status]
                    return (
                      <div key={res.id} className="p-5 border-b-2 border-black/5 last:border-0 flex items-center justify-between gap-4">
                        <div>
                          <p className="font-[1000] text-sm uppercase tracking-tight">{res.pkg}</p>
                          <p className="text-[10px] text-black/40 font-bold uppercase mt-0.5">{res.eventType} · {res.date}</p>
                        </div>
                        <span className={`flex items-center gap-1.5 px-3 py-1 text-[9px] font-black uppercase border-2 border-black ${sc.bg} ${sc.color}`}>
                          {sc.icon}{res.status}
                        </span>
                      </div>
                    )
                  })}
                </div>

                {/* Important note */}
                <div className="flex items-start gap-3 p-4 bg-[#FFD54F]/20 border-2 border-[#FFD54F]">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <p className="text-[11px] font-semibold text-black/70 leading-relaxed">
                    <strong>Reminder:</strong> Once your reservation is confirmed, please visit <strong>EUT Snack House, Basa St, Naujan, Oriental Mindoro</strong> to pay the down payment in person.
                  </p>
                </div>
              </motion.div>
            )}

            {/* ── MY RESERVATIONS ── */}
            {activeTab === 'My Reservations' && (
              <motion.div key="reservations" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 pb-10">
                <div>
                  <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Booking History</span>
                  <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">My <span className="text-black/40">Reservations</span></h3>
                </div>

                {myReservations.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
                    <ClipboardList size={48} className="text-black/20" />
                    <p className="text-sm font-black uppercase tracking-widest text-black/30">No reservations yet</p>
                    <button onClick={() => setActiveTab('Book Now')}
                      className="px-6 py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase text-xs hover:bg-black transition-colors">
                      Book Now
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {myReservations.map(res => {
                      const sc = statusConfig[res.status]
                      return (
                        <motion.div
                          key={res.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_#000] overflow-hidden"
                        >
                          {/* Status bar */}
                          <div className={`h-1.5 w-full ${res.status === 'Confirmed' ? 'bg-green-500' : res.status === 'Pending' ? 'bg-[#FFD54F]' : 'bg-[#D32F2F]'}`} />
                          <div className="p-5">
                            <div className="flex items-start justify-between gap-4 mb-4">
                              <div>
                                <p className="font-[1000] text-lg uppercase tracking-tighter leading-none">{res.pkg}</p>
                                <p className="text-[10px] text-black/40 font-bold uppercase mt-1">{res.id}</p>
                              </div>
                              <span className={`flex items-center gap-1.5 px-3 py-1.5 text-[9px] font-black uppercase border-2 border-black shrink-0 ${sc.bg} ${sc.color}`}>
                                {sc.icon}{res.status}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              {[
                                { label: 'Event', value: res.eventType },
                                { label: 'Date', value: res.date },
                                { label: 'Time', value: res.time },
                                { label: 'Venue', value: `${res.venue} · ${res.guests} pax` },
                              ].map((detail, i) => (
                                <div key={i} className="bg-[#F9F9F9] p-3 border border-black/5">
                                  <p className="text-[8px] font-black uppercase tracking-widest text-black/30 mb-0.5">{detail.label}</p>
                                  <p className="text-[11px] font-bold uppercase">{detail.value}</p>
                                </div>
                              ))}
                            </div>
                            {res.status === 'Confirmed' && (
                              <div className="mt-4 p-3 bg-green-50 border border-green-200 flex items-center gap-2">
                                <CheckCircle size={14} className="text-green-600 shrink-0" />
                                <p className="text-[10px] font-semibold text-green-700">Confirmed! Please visit EUT Catering to pay your down payment.</p>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {/* ── BOOK NOW ── */}
            {activeTab === 'Book Now' && (
              <motion.div key="book" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <BookingForm user={user} />
              </motion.div>
            )}

            {/* ── PACKAGES ── */}
            {activeTab === 'Packages' && (
              <motion.div key="packages" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 pb-10">
                <div>
                  <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">What We Offer</span>
                  <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Catering <span className="text-black/40">Packages</span></h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {packages.map((pkg, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000] overflow-hidden">
                      <div className="h-2" style={{ backgroundColor: pkg.color }} />
                      <div className="p-6 space-y-4">
                        <div>
                          <h4 className="text-2xl font-[1000] uppercase tracking-tighter italic">{pkg.name}</h4>
                          <p className="text-[11px] font-black text-[#D32F2F] uppercase tracking-widest">{pkg.capacity}</p>
                        </div>
                        <p className="text-sm text-black/60 font-semibold leading-relaxed">{pkg.desc}</p>
                        <div className="space-y-1.5">
                          {pkg.includes.map((item, j) => (
                            <div key={j} className="flex items-center gap-2">
                              <CheckCircle size={12} className="text-[#D32F2F] shrink-0" />
                              <span className="text-[11px] font-semibold text-black/70 uppercase tracking-wide">{item}</span>
                            </div>
                          ))}
                        </div>
                        <button onClick={() => setActiveTab('Book Now')}
                          className="w-full py-3 bg-black text-white font-black tracking-widest uppercase text-xs hover:bg-[#D32F2F] transition-colors mt-2">
                          Book This Package
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ── MENU ── */}
            {activeTab === 'Menu' && (
              <motion.div key="menu" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 pb-10">
                <div>
                  <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Food Selection</span>
                  <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">Menu & <span className="text-black/40">Pricing</span></h3>
                </div>
                <div className="bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000] overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-[#F9F9F9] border-b-2 border-black">
                      <tr>
                        <th className="p-4 text-left text-[9px] font-black uppercase tracking-widest text-black/40">Item</th>
                        <th className="p-4 text-left text-[9px] font-black uppercase tracking-widest text-black/40 hidden sm:table-cell">Category</th>
                        <th className="p-4 text-right text-[9px] font-black uppercase tracking-widest text-black/40">Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-2 divide-black/5">
                      {menuItems.map((item, i) => (
                        <tr key={i} className="hover:bg-[#FFD54F]/5 transition-colors">
                          <td className="p-4 font-[1000] text-sm uppercase tracking-tight">{item.name}</td>
                          <td className="p-4 hidden sm:table-cell">
                            <span className="text-[9px] font-black uppercase tracking-widest text-black/40">{item.category}</span>
                          </td>
                          <td className="p-4 text-right font-[1000] text-[#D32F2F]">₱{item.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-4 bg-[#F9F9F9] border-2 border-black/10 flex items-start gap-3">
                  <AlertCircle size={15} className="text-black/40 shrink-0 mt-0.5" />
                  <p className="text-[11px] font-semibold text-black/50 leading-relaxed">Menu items and prices are subject to change. Contact us for the latest pricing and custom menu options.</p>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
