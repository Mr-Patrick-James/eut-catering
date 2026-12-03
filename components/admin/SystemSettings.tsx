"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Save, Building2, Phone, Mail, MapPin, Clock, Users, CalendarCheck } from 'lucide-react'
import { supabase } from '@/lib/supabase'

// Settings are stored in a simple key-value table or just kept in state for now
// since there's no settings table yet — we'll use localStorage for persistence
const SETTINGS_KEY = 'eut_system_settings'

interface Settings {
  business_name: string
  tagline: string
  email: string
  phone: string
  address: string
  operating_hours: string
  max_indoor_per_day: number
  max_outdoor_per_day: number
  reservation_lead_days: number
  admin_email_notify: boolean
  booking_auto_confirm: boolean
}

const DEFAULTS: Settings = {
  business_name: 'EUT CaterEase',
  tagline: 'Eat, Unwind, and Tea',
  email: 'eut.caterease@gmail.com',
  phone: '+63 912 345 6789',
  address: 'EUT Restaurant, Philippines',
  operating_hours: 'Mon–Sun: 10:00 AM – 10:00 PM',
  max_indoor_per_day: 4,
  max_outdoor_per_day: 2,
  reservation_lead_days: 3,
  admin_email_notify: true,
  booking_auto_confirm: false,
}

export default function SystemSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULTS)
  const [saved, setSaved] = useState(false)
  const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'error'>('checking')
  const [counts, setCounts] = useState({ packages: 0, menu_items: 0, reservations: 0 })

  // Load saved settings
  useEffect(() => {
    const stored = localStorage.getItem(SETTINGS_KEY)
    if (stored) {
      try { setSettings({ ...DEFAULTS, ...JSON.parse(stored) }) } catch { /* ignore */ }
    }
  }, [])

  // Check DB connection and fetch counts
  useEffect(() => {
    Promise.all([
      supabase.from('packages').select('id', { count: 'exact', head: true }),
      supabase.from('menu_items').select('id', { count: 'exact', head: true }),
      supabase.from('reservations').select('id', { count: 'exact', head: true }),
    ]).then(([pkg, menu, res]) => {
      if (pkg.error) { setDbStatus('error'); return }
      setDbStatus('connected')
      setCounts({
        packages:     pkg.count ?? 0,
        menu_items:   menu.count ?? 0,
        reservations: res.count ?? 0,
      })
    })
  }, [])

  const handleSave = () => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const set = (key: keyof Settings, val: string | number | boolean) =>
    setSettings(s => ({ ...s, [key]: val }))

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl space-y-8 pb-20">

      {/* Header */}
      <div className="flex items-end justify-between border-b-2 border-black pb-6">
        <div>
          <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">System</span>
          <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">
            System <span className="text-black/40">Settings</span>
          </h3>
        </div>
        <button onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-[#D32F2F] text-white font-black text-[10px] tracking-widest uppercase hover:bg-black transition-all shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none">
          <Save size={14} /> {saved ? 'Saved ✓' : 'Save Changes'}
        </button>
      </div>

      {/* DB Status Bar */}
      <div className="flex items-center gap-4 p-4 border-2 border-black bg-white hover:shadow-[8px_8px_0px_0px_#000] transition-all duration-200">
        <div className={`w-2.5 h-2.5 rounded-full ${dbStatus === 'connected' ? 'bg-green-500' : dbStatus === 'error' ? 'bg-red-500' : 'bg-yellow-400 animate-pulse'}`} />
        <span className="text-[10px] font-black uppercase tracking-widest">
          {dbStatus === 'connected' ? 'Supabase Connected' : dbStatus === 'error' ? 'Database Error' : 'Checking connection...'}
        </span>
        <div className="flex gap-6 ml-auto">
          <div className="text-center">
            <p className="text-lg font-[1000] leading-none">{counts.packages}</p>
            <p className="text-[9px] font-black text-black/40 uppercase tracking-widest">Packages</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-[1000] leading-none">{counts.menu_items}</p>
            <p className="text-[9px] font-black text-black/40 uppercase tracking-widest">Menu Items</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-[1000] leading-none">{counts.reservations}</p>
            <p className="text-[9px] font-black text-black/40 uppercase tracking-widest">Reservations</p>
          </div>
        </div>
      </div>

      {/* Business Info */}
      <div className="bg-white border-2 border-black p-6 space-y-5 hover:shadow-[8px_8px_0px_0px_#000] transition-all duration-200">
        <h4 className="text-[10px] font-black tracking-widest uppercase border-l-4 border-[#FFD54F] pl-3">Business Information</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1">
              <Building2 size={10} /> Business Name
            </label>
            <input value={settings.business_name} onChange={e => set('business_name', e.target.value)}
              className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
          </div>
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Tagline</label>
            <input value={settings.tagline} onChange={e => set('tagline', e.target.value)}
              className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
          </div>
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1">
              <Mail size={10} /> Email
            </label>
            <input value={settings.email} onChange={e => set('email', e.target.value)}
              className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
          </div>
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1">
              <Phone size={10} /> Phone
            </label>
            <input value={settings.phone} onChange={e => set('phone', e.target.value)}
              className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1">
              <MapPin size={10} /> Address
            </label>
            <input value={settings.address} onChange={e => set('address', e.target.value)}
              className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1">
              <Clock size={10} /> Operating Hours
            </label>
            <input value={settings.operating_hours} onChange={e => set('operating_hours', e.target.value)}
              className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
          </div>
        </div>
      </div>

      {/* Booking Rules */}
      <div className="bg-white border-2 border-black p-6 space-y-5 hover:shadow-[8px_8px_0px_0px_#D32F2F] transition-all duration-200">
        <h4 className="text-[10px] font-black tracking-widest uppercase border-l-4 border-[#D32F2F] pl-3">Booking Rules</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1">
              <CalendarCheck size={10} /> Max Indoor / Day
            </label>
            <input type="number" min={1} max={20} value={settings.max_indoor_per_day}
              onChange={e => set('max_indoor_per_day', Number(e.target.value))}
              className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
          </div>
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1">
              <CalendarCheck size={10} /> Max Outdoor / Day
            </label>
            <input type="number" min={1} max={20} value={settings.max_outdoor_per_day}
              onChange={e => set('max_outdoor_per_day', Number(e.target.value))}
              className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
          </div>
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1">
              <Clock size={10} /> Min Lead Days
            </label>
            <input type="number" min={1} max={30} value={settings.reservation_lead_days}
              onChange={e => set('reservation_lead_days', Number(e.target.value))}
              className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
            <p className="text-[9px] text-black/30 font-semibold mt-1">Minimum days before event date a booking can be made</p>
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-white border-2 border-black p-6 space-y-4 hover:shadow-[8px_8px_0px_0px_#FFD54F] transition-all duration-200">
        <h4 className="text-[10px] font-black tracking-widest uppercase border-l-4 border-black pl-3">Notifications & Automation</h4>
        {[
          { key: 'admin_email_notify' as keyof Settings, label: 'Email notification on new reservation', desc: 'Send an email to admin when a new booking is submitted' },
          { key: 'booking_auto_confirm' as keyof Settings, label: 'Auto-confirm reservations', desc: 'Automatically set new bookings to Confirmed (skip Pending review)' },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between py-3 border-b-2 border-black/5 last:border-0">
            <div>
              <p className="text-[11px] font-[1000] uppercase tracking-tight">{label}</p>
              <p className="text-[9px] font-semibold text-black/40 mt-0.5">{desc}</p>
            </div>
            <button onClick={() => set(key, !settings[key])}
              className={`w-12 h-6 border-2 border-black p-0.5 transition-colors flex items-center ${settings[key] ? 'bg-[#D32F2F]' : 'bg-black/10'}`}>
              <motion.div animate={{ x: settings[key] ? 20 : 0 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="w-5 h-full bg-white border-2 border-black" />
            </button>
          </div>
        ))}
      </div>

    </motion.div>
  )
}
