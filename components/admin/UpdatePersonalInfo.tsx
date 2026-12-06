"use client"

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Lock, Save, ArrowLeft, CheckCircle } from 'lucide-react'

interface AuthUser { username: string; role: string; name: string }

export default function UpdatePersonalInfo({ onBack }: { onBack: () => void }) {
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('eut_user')
    if (stored) {
      try {
        const parsed: AuthUser = JSON.parse(stored)
        setName(parsed.name || '')
        setUsername(parsed.username || '')
      } catch { /* ignore */ }
    }
  }, [])

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    const stored = localStorage.getItem('eut_user')
    if (stored) {
      try {
        const parsed: AuthUser = JSON.parse(stored)
        const updated = { ...parsed, name: name.trim() || parsed.name }
        localStorage.setItem('eut_user', JSON.stringify(updated))
        setSaved(true)
        setTimeout(() => { setSaved(false); onBack() }, 1200)
      } catch { /* ignore */ }
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[10px] font-black tracking-widest uppercase text-black/40 hover:text-black transition-colors"
        >
          <ArrowLeft size={14} strokeWidth={3} /> Back to Profile
        </button>
        <div className="text-right">
          <h2 className="text-3xl font-[1000] tracking-tighter uppercase italic leading-none">
            Update <span className="text-[#D32F2F]">Profile</span>
          </h2>
          <p className="text-[10px] font-black tracking-[0.2em] text-black/30 mt-1 uppercase">
            @{username}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Avatar placeholder */}
        <div className="md:col-span-1 space-y-6">
          <div className="relative">
            <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 z-0" />
            <div className="relative aspect-square bg-slate-100 border-2 border-black flex items-center justify-center overflow-hidden">
              <User size={100} strokeWidth={1} className="text-black/10" />
            </div>
          </div>
          <p className="text-[9px] font-bold text-black/40 uppercase text-center leading-relaxed px-4">
            Logged in as <span className="text-black font-black">@{username}</span>
          </p>
        </div>

        {/* Form */}
        <div className="md:col-span-2">
          <form className="space-y-8" onSubmit={handleSave}>

            {/* Display name */}
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Display Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D32F2F]" size={16} strokeWidth={3} />
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Your display name"
                  className="w-full bg-white border-2 border-black p-4 pl-12 text-xs font-black tracking-widest focus:bg-[#FFD54F]/10 focus:outline-none transition-colors uppercase"
                />
              </div>
            </div>

            {/* Username (read-only) */}
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest text-black/40 uppercase ml-1">Username (read-only)</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-black/20" size={16} strokeWidth={3} />
                <input
                  type="text"
                  value={username}
                  readOnly
                  className="w-full bg-[#F9F9F9] border-2 border-black/10 p-4 pl-12 text-xs font-black tracking-widest uppercase text-black/40 cursor-not-allowed"
                />
              </div>
              <p className="text-[8px] font-bold text-black/30 uppercase tracking-tighter">Username cannot be changed.</p>
            </div>

            {/* Password note */}
            <div className="pt-6 border-t-2 border-dashed border-black/10">
              <div className="flex items-center gap-2 mb-3">
                <Lock size={12} strokeWidth={3} className="text-[#D32F2F]" />
                <h4 className="text-[10px] font-black tracking-[0.3em] text-[#D32F2F] uppercase">Password</h4>
              </div>
              <p className="text-[9px] font-bold text-black/40 uppercase tracking-widest leading-relaxed">
                Passwords are managed by the system administrator. Contact your system admin to change your password.
              </p>
            </div>

            {/* Actions */}
            <div className="pt-6 flex flex-col sm:flex-row gap-4">
              <button type="submit"
                className="flex-1 bg-[#D32F2F] text-white py-5 font-black tracking-[0.3em] text-xs uppercase flex items-center justify-center gap-3 hover:bg-black transition-all shadow-[6px_6px_0px_0px_#FFD54F] hover:shadow-none hover:translate-x-1 hover:translate-y-1 disabled:opacity-50"
                disabled={saved}>
                {saved
                  ? <><CheckCircle size={16} /> Saved!</>
                  : <><Save size={16} strokeWidth={3} /> Save Changes</>
                }
              </button>
              <button type="button" onClick={onBack}
                className="px-10 py-5 bg-white border-2 border-black text-black font-black tracking-[0.3em] text-xs uppercase hover:bg-black hover:text-white transition-all">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  )
}
