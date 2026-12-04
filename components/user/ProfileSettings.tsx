"use client"

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Phone, Mail, Lock, Save, Eye, EyeOff, AlertCircle, CheckCircle, ShieldCheck } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface AuthUser { id?: string; username: string; role: string; name: string; email?: string }

export default function ProfileSettings({ user, onUserUpdate }: {
  user: AuthUser
  onUserUpdate: (name: string) => void
}) {
  const [tab, setTab] = useState<'profile' | 'security'>('profile')

  // Profile state
  const [fullName, setFullName] = useState(user.name ?? '')
  const [phone, setPhone]       = useState('')
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileMsg, setProfileMsg]       = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Security state
  const [currentPw, setCurrentPw] = useState('')
  const [newPw, setNewPw]         = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew]         = useState(false)
  const [savingPw, setSavingPw]       = useState(false)
  const [pwMsg, setPwMsg]             = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Load phone from public.users
  useEffect(() => {
    const loadProfile = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session?.user?.id) return
      const { data } = await supabase
        .from('users')
        .select('full_name, phone')
        .eq('id', session.user.id)
        .single()
      if (data) {
        setFullName(data.full_name ?? user.name)
        setPhone(data.phone ?? '')
      }
    }
    loadProfile()
  }, [user.name])

  const handleSaveProfile = async () => {
    if (!fullName.trim()) { setProfileMsg({ type: 'error', text: 'Full name is required.' }); return }
    setSavingProfile(true)
    setProfileMsg(null)

    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user?.id) {
      setProfileMsg({ type: 'error', text: 'Session expired. Please log in again.' })
      setSavingProfile(false)
      return
    }

    // Update public.users
    const { error: dbErr } = await supabase
      .from('users')
      .update({ full_name: fullName.trim(), phone: phone.trim() || null })
      .eq('id', session.user.id)

    // Update auth metadata
    await supabase.auth.updateUser({ data: { full_name: fullName.trim() } })

    setSavingProfile(false)

    if (dbErr) {
      setProfileMsg({ type: 'error', text: dbErr.message })
    } else {
      setProfileMsg({ type: 'success', text: 'Profile updated successfully.' })
      // Update localStorage
      const stored = localStorage.getItem('eut_user')
      if (stored) {
        try {
          const u = JSON.parse(stored)
          localStorage.setItem('eut_user', JSON.stringify({ ...u, name: fullName.trim() }))
        } catch { /* ignore */ }
      }
      onUserUpdate(fullName.trim())
      setTimeout(() => setProfileMsg(null), 3000)
    }
  }

  const handleChangePassword = async () => {
    if (!currentPw)             { setPwMsg({ type: 'error', text: 'Enter your current password.' }); return }
    if (newPw.length < 8)       { setPwMsg({ type: 'error', text: 'New password must be at least 8 characters.' }); return }
    if (newPw !== confirmPw)    { setPwMsg({ type: 'error', text: 'Passwords do not match.' }); return }
    if (newPw === currentPw)    { setPwMsg({ type: 'error', text: 'New password must be different.' }); return }
    setSavingPw(true)
    setPwMsg(null)

    // Verify current password by re-signing in
    const { data: { session } } = await supabase.auth.getSession()
    const email = session?.user?.email ?? user.email ?? user.username
    const { error: signInErr } = await supabase.auth.signInWithPassword({ email, password: currentPw })

    if (signInErr) {
      setSavingPw(false)
      setPwMsg({ type: 'error', text: 'Current password is incorrect.' })
      return
    }

    // Update password
    const { error: updateErr } = await supabase.auth.updateUser({ password: newPw })
    setSavingPw(false)

    if (updateErr) {
      setPwMsg({ type: 'error', text: updateErr.message })
    } else {
      setPwMsg({ type: 'success', text: 'Password changed successfully.' })
      setCurrentPw(''); setNewPw(''); setConfirmPw('')
      setTimeout(() => setPwMsg(null), 3000)
    }
  }

  const email = user.email ?? user.username ?? ''

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-10">

      {/* Header */}
      <div>
        <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Account</span>
        <h3 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">
          Profile & <span className="text-black/40">Settings</span>
        </h3>
      </div>

      {/* Avatar card */}
      <div className="flex items-center gap-5 p-5 bg-white border-2 border-black shadow-[4px_4px_0px_0px_#FFD54F]">
        <div className="w-16 h-16 bg-black border-2 border-black flex items-center justify-center shrink-0">
          <span className="text-[#FFD54F] text-2xl font-[1000]">{fullName.charAt(0).toUpperCase()}</span>
        </div>
        <div>
          <p className="font-[1000] text-lg uppercase tracking-tighter leading-none">{fullName}</p>
          <p className="text-xs text-black/40 font-semibold mt-1">{email}</p>
          <span className="inline-block mt-1.5 px-2 py-0.5 bg-black text-white text-[8px] font-black uppercase tracking-widest">Customer</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-2 border-black w-fit">
        {[
          { key: 'profile',  label: 'Profile',  icon: User },
          { key: 'security', label: 'Security', icon: ShieldCheck },
        ].map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setTab(key as 'profile' | 'security')}
            className={`flex items-center gap-2 px-5 py-2.5 text-[9px] font-black tracking-widest uppercase transition-colors border-r-2 border-black last:border-r-0
              ${tab === key ? 'bg-black text-white' : 'bg-white hover:bg-black/5'}`}>
            <Icon size={12} /> {label}
          </button>
        ))}
      </div>

      {/* ── PROFILE TAB ── */}
      {tab === 'profile' && (
        <div className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_#000] p-6 space-y-5">
          <h4 className="text-[10px] font-black tracking-widest uppercase border-l-4 border-[#FFD54F] pl-3">Personal Information</h4>

          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1.5 flex items-center gap-1">
                <User size={10} /> Full Name
              </label>
              <input type="text" value={fullName} onChange={e => setFullName(e.target.value)}
                placeholder="Juan dela Cruz"
                className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] transition-colors" />
            </div>

            {/* Email — read only */}
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1.5 flex items-center gap-1">
                <Mail size={10} /> Email Address
              </label>
              <input type="email" value={email} disabled
                className="w-full border-2 border-black/20 p-3 text-sm font-semibold bg-black/5 text-black/40 cursor-not-allowed" />
              <p className="text-[9px] text-black/30 font-semibold mt-1">Email cannot be changed</p>
            </div>

            {/* Phone */}
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1.5 flex items-center gap-1">
                <Phone size={10} /> Phone Number
              </label>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                placeholder="+63 9XX XXX XXXX"
                className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] transition-colors placeholder:text-black/20" />
            </div>
          </div>

          {/* Message */}
          {profileMsg && (
            <div className={`flex items-center gap-2 p-3 border-2 ${profileMsg.type === 'success' ? 'bg-green-50 border-green-300' : 'bg-[#D32F2F]/5 border-[#D32F2F]/30'}`}>
              {profileMsg.type === 'success'
                ? <CheckCircle size={13} className="text-green-600 shrink-0" />
                : <AlertCircle size={13} className="text-[#D32F2F] shrink-0" />}
              <p className={`text-[10px] font-black uppercase tracking-wide ${profileMsg.type === 'success' ? 'text-green-700' : 'text-[#D32F2F]'}`}>
                {profileMsg.text}
              </p>
            </div>
          )}

          <button onClick={handleSaveProfile} disabled={savingProfile}
            className="flex items-center gap-2 px-6 py-3 bg-[#D32F2F] text-white font-black text-[10px] tracking-widest uppercase hover:bg-black transition-all shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none disabled:opacity-50">
            <Save size={13} /> {savingProfile ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      )}

      {/* ── SECURITY TAB ── */}
      {tab === 'security' && (
        <div className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_#000] p-6 space-y-5">
          <h4 className="text-[10px] font-black tracking-widest uppercase border-l-4 border-[#D32F2F] pl-3">Change Password</h4>

          <div className="space-y-4">
            {/* Current password */}
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1.5 flex items-center gap-1">
                <Lock size={10} /> Current Password
              </label>
              <div className="relative">
                <input type={showCurrent ? 'text' : 'password'} value={currentPw}
                  onChange={e => setCurrentPw(e.target.value)} placeholder="••••••••"
                  className="w-full border-2 border-black p-3 pr-11 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] transition-colors placeholder:text-black/20" />
                <button type="button" onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 hover:text-black">
                  {showCurrent ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* New password */}
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1.5 flex items-center gap-1">
                <Lock size={10} /> New Password
              </label>
              <div className="relative">
                <input type={showNew ? 'text' : 'password'} value={newPw}
                  onChange={e => setNewPw(e.target.value)} placeholder="Min. 8 characters"
                  className="w-full border-2 border-black p-3 pr-11 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] transition-colors placeholder:text-black/20" />
                <button type="button" onClick={() => setShowNew(!showNew)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 hover:text-black">
                  {showNew ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {/* Password strength */}
              {newPw && (
                <div className="mt-2 flex gap-1">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`h-1 flex-1 transition-colors ${
                      newPw.length >= i * 3
                        ? i <= 1 ? 'bg-[#D32F2F]' : i <= 2 ? 'bg-[#FFD54F]' : i <= 3 ? 'bg-blue-400' : 'bg-green-500'
                        : 'bg-black/10'
                    }`} />
                  ))}
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1.5 flex items-center gap-1">
                <Lock size={10} /> Confirm New Password
              </label>
              <input type={showNew ? 'text' : 'password'} value={confirmPw}
                onChange={e => setConfirmPw(e.target.value)} placeholder="••••••••"
                className={`w-full border-2 p-3 text-sm font-semibold focus:outline-none transition-colors placeholder:text-black/20 ${
                  confirmPw && confirmPw !== newPw ? 'border-[#D32F2F] bg-[#D32F2F]/5' : 'border-black focus:border-[#D32F2F]'
                }`} />
              {confirmPw && confirmPw !== newPw && (
                <p className="text-[9px] text-[#D32F2F] font-black mt-1">Passwords do not match</p>
              )}
            </div>
          </div>

          {/* Message */}
          {pwMsg && (
            <div className={`flex items-center gap-2 p-3 border-2 ${pwMsg.type === 'success' ? 'bg-green-50 border-green-300' : 'bg-[#D32F2F]/5 border-[#D32F2F]/30'}`}>
              {pwMsg.type === 'success'
                ? <CheckCircle size={13} className="text-green-600 shrink-0" />
                : <AlertCircle size={13} className="text-[#D32F2F] shrink-0" />}
              <p className={`text-[10px] font-black uppercase tracking-wide ${pwMsg.type === 'success' ? 'text-green-700' : 'text-[#D32F2F]'}`}>
                {pwMsg.text}
              </p>
            </div>
          )}

          <button onClick={handleChangePassword} disabled={savingPw}
            className="flex items-center gap-2 px-6 py-3 bg-black text-white font-black text-[10px] tracking-widest uppercase hover:bg-[#D32F2F] transition-all shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none disabled:opacity-50">
            <ShieldCheck size={13} /> {savingPw ? 'Updating...' : 'Update Password'}
          </button>
        </div>
      )}
    </motion.div>
  )
}
