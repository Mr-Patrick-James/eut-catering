"use client"

import React from 'react'
import { motion } from 'framer-motion'
import {
  Briefcase, MapPin, TrendingUp, Mail, Award, Globe, User, PieChart
} from 'lucide-react'
import UpdatePersonalInfo from '@/components/admin/UpdatePersonalInfo'
import { supabase } from '@/lib/supabase'

interface AuthUser { username: string; role: string; name: string }

export default function ProfileView() {
  const [isEditing, setIsEditing] = React.useState(false)
  const [adminUser, setAdminUser] = React.useState<AuthUser | null>(null)
  const [confirmRate, setConfirmRate] = React.useState(0)
  const [totalReservations, setTotalReservations] = React.useState(0)

  React.useEffect(() => {
    const stored = localStorage.getItem('eut_user')
    if (stored) {
      try { setAdminUser(JSON.parse(stored)) } catch { /* ignore */ }
    }
    // Fetch real confirmation rate
    supabase.from('reservations').select('status').then(({ data }) => {
      if (!data || data.length === 0) return
      setTotalReservations(data.length)
      const confirmed = data.filter(r => r.status === 'Confirmed' || r.status === 'Completed').length
      setConfirmRate(Math.round((confirmed / data.length) * 100))
    })
  }, [])

  const handleBack = () => {
    // Re-read updated user from localStorage after save
    const stored = localStorage.getItem('eut_user')
    if (stored) {
      try { setAdminUser(JSON.parse(stored)) } catch { /* ignore */ }
    }
    setIsEditing(false)
  }

  if (isEditing) {
    return <UpdatePersonalInfo onBack={handleBack} />
  }

  const displayName = adminUser?.name || 'Administrator'
  const displayUsername = adminUser?.username || 'admin'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT: ADMIN CARD */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white border-2 border-black p-8 relative group">
            <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 z-[-1]" />

            {/* Role stamp */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#FFD54F] border-2 border-black rounded-full flex items-center justify-center -rotate-12 shadow-lg z-10">
              <span className="text-[10px] font-[1000] text-black text-center leading-none uppercase">EUT<br />ADMIN</span>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-36 h-36 bg-slate-200 border-2 border-black relative mb-6 overflow-hidden flex items-center justify-center">
                <User size={80} className="text-black/20" />
              </div>

              <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">{displayName}</h3>
              <p className="text-[10px] font-black tracking-[0.3em] text-[#D32F2F] uppercase mt-1 mb-1">EUT Operations Manager</p>
              <p className="text-[9px] font-black tracking-widest text-black/30 uppercase mb-6">@{displayUsername}</p>

              <div className="w-full space-y-2">
                <div className="flex items-center gap-3 p-3 bg-[#F9F9F9] border border-black/10 text-[10px] font-bold uppercase tracking-widest">
                  <Mail size={14} className="text-[#D32F2F] shrink-0" />
                  <span className="truncate">{displayUsername}@eutcaterease.com</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#F9F9F9] border border-black/10 text-[10px] font-bold uppercase tracking-widest">
                  <MapPin size={14} className="text-[#D32F2F] shrink-0" />
                  <span>Naujan, Oriental Mindoro</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsEditing(true)}
              className="w-full mt-8 py-4 bg-black text-white font-black text-[10px] tracking-[0.3em] uppercase hover:bg-[#D32F2F] transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
            >
              Update Personal Info
            </button>
          </div>
        </div>

        {/* RIGHT: STATS */}
        <div className="lg:col-span-2 space-y-8">

          <div className="bg-white border-2 border-black p-8 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <Briefcase size={20} className="text-[#D32F2F]" />
                <h3 className="font-[1000] text-xl tracking-tighter uppercase italic">Executive Overview</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-black/40 tracking-widest uppercase">Assigned Access</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Dashboard', 'Reservations', 'Packages', 'Clients'].map(role => (
                      <span key={role} className="px-3 py-1 bg-[#FFD54F]/20 border border-[#FFD54F] text-[9px] font-black uppercase tracking-tighter">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-black/40 tracking-widest uppercase">Brand Milestones</h4>
                  <div className="flex items-center gap-2 text-sm font-black italic">
                    <Award size={16} className="text-[#D32F2F]" />
                    <span>100+ Events Successfully Served</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
              <Globe size={120} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#D32F2F] text-white border-2 border-black p-6 shadow-[6px_6px_0px_0px_#000]">
              <div className="flex justify-between items-start mb-4">
                <PieChart size={24} />
                <span className="text-[9px] font-black uppercase tracking-widest text-white/50">{totalReservations} total bookings</span>
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/60 mb-1">Confirmation Rate</p>
              <p className="text-3xl font-[1000] tracking-tighter uppercase leading-none">{confirmRate}% Met</p>
              <div className="w-full h-1.5 bg-white/20 mt-4 rounded-full">
                <div className="h-full bg-white transition-all duration-700" style={{ width: `${confirmRate}%` }} />
              </div>
            </div>
            <div className="bg-white border-2 border-black p-6 hover:bg-[#FFD54F] transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-black text-white group-hover:bg-white group-hover:text-black transition-colors">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <h4 className="font-black text-xs uppercase tracking-widest leading-none">Growth Reports</h4>
                  <p className="text-[9px] font-bold text-black/40 mt-1 uppercase group-hover:text-black transition-colors">Booking Analytics</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  )
}
