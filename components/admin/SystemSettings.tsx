"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Save, Building2, Phone, Mail, MapPin, Clock, CalendarCheck,
  Users, ShieldCheck, UserCog, Archive, Plus, Edit2, Trash2,
  RotateCcw, Search, X, Eye, EyeOff, AlertCircle,
} from 'lucide-react'
import { supabase } from '@/lib/supabase'

const SETTINGS_KEY = 'eut_system_settings'

// ── Types ────────────────────────────────────────────────────
interface Settings {
  business_name: string; tagline: string; email: string; phone: string
  address: string; operating_hours: string; max_indoor_per_day: number
  max_outdoor_per_day: number; reservation_lead_days: number
  admin_email_notify: boolean; booking_auto_confirm: boolean
}

interface AppUser {
  id: string; full_name: string; email: string
  phone: string | null; role: string
  created_at: string; archived?: boolean; archived_at?: string | null
}

const DEFAULTS: Settings = {
  business_name: 'EUT CaterEase', tagline: 'Eat, Unwind, and Tea',
  email: 'eut.caterease@gmail.com', phone: '+63 912 345 6789',
  address: 'EUT Restaurant, Philippines',
  operating_hours: 'Mon–Sun: 10:00 AM – 10:00 PM',
  max_indoor_per_day: 4, max_outdoor_per_day: 2,
  reservation_lead_days: 3, admin_email_notify: true, booking_auto_confirm: false,
}

// ── Role badge ───────────────────────────────────────────────
function RoleBadge({ role }: { role: string }) {
  const map: Record<string, string> = {
    admin:    'bg-[#D32F2F] text-white border-[#D32F2F]',
    staff:    'bg-[#FFD54F] text-black border-black',
    customer: 'bg-black/5 text-black/60 border-black/20',
  }
  return (
    <span className={`px-2.5 py-1 text-[8px] font-black tracking-widest uppercase border-2 ${map[role] ?? map.customer}`}>
      {role}
    </span>
  )
}

// ── Add / Edit user modal ────────────────────────────────────
function UserModal({
  mode, initial, onClose, onSaved,
}: {
  mode: 'add' | 'edit'
  initial?: AppUser
  onClose: () => void
  onSaved: () => void
}) {
  const [form, setForm] = useState({
    full_name: initial?.full_name ?? '',
    email:     initial?.email     ?? '',
    phone:     initial?.phone     ?? '',
    role:      initial?.role      ?? 'staff',
    password:  '',
  })
  const [showPw, setShowPw] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError]   = useState('')

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = async () => {
    if (!form.full_name.trim()) { setError('Full name is required.'); return }
    if (!form.email.trim())     { setError('Email is required.'); return }
    if (mode === 'add' && !form.password) { setError('Password is required for new users.'); return }
    setError(''); setSaving(true)

    if (mode === 'add') {
      // Create auth user via Supabase signUp
      const { data, error: authErr } = await supabase.auth.signUp({
        email: form.email.trim(),
        password: form.password,
        options: { data: { full_name: form.full_name.trim() } },
      })
      if (authErr) { setError(authErr.message); setSaving(false); return }

      // Insert / upsert into public.users with correct role
      if (data.user) {
        const { error: dbErr } = await supabase.from('users').upsert({
          id:        data.user.id,
          full_name: form.full_name.trim(),
          email:     form.email.trim(),
          phone:     form.phone.trim() || null,
          role:      form.role,
        })
        if (dbErr) { setError(dbErr.message); setSaving(false); return }
      }
    } else if (initial) {
      const { error: dbErr } = await supabase.from('users').update({
        full_name: form.full_name.trim(),
        phone:     form.phone.trim() || null,
        role:      form.role,
      }).eq('id', initial.id)
      if (dbErr) { setError(dbErr.message); setSaving(false); return }
    }

    setSaving(false)
    onSaved()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[300] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-white border-4 border-black w-full max-w-md shadow-[12px_12px_0px_0px_#FFD54F]">
        <div className="flex justify-between items-center p-6 border-b-2 border-black">
          <h4 className="font-[1000] text-xl uppercase tracking-tighter">
            {mode === 'add' ? 'Add' : 'Edit'} <span className="text-[#D32F2F]">User</span>
          </h4>
          <button onClick={onClose} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all">
            <X size={14} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          {[
            { label: 'Full Name', key: 'full_name', type: 'text', placeholder: 'Juan dela Cruz' },
            { label: 'Email',     key: 'email',     type: 'email', placeholder: 'juan@email.com', disabled: mode === 'edit' },
            { label: 'Phone',     key: 'phone',     type: 'text', placeholder: '+63 9XX XXX XXXX' },
          ].map(({ label, key, type, placeholder, disabled }) => (
            <div key={key}>
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">{label}</label>
              <input type={type} value={form[key as keyof typeof form] as string}
                onChange={e => set(key, e.target.value)}
                placeholder={placeholder} disabled={disabled}
                className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] disabled:bg-black/5 disabled:text-black/40 placeholder:text-black/20" />
            </div>
          ))}

          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Role</label>
            <select value={form.role} onChange={e => set('role', e.target.value)}
              className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none appearance-none">
              <option value="admin">Admin</option>
              <option value="staff">Staff</option>
              <option value="customer">Customer</option>
            </select>
          </div>

          {mode === 'add' && (
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Password</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} value={form.password}
                  onChange={e => set('password', e.target.value)} placeholder="Min. 8 characters"
                  className="w-full border-2 border-black p-3 pr-11 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 hover:text-black">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 p-3 bg-[#D32F2F]/5 border-2 border-[#D32F2F]/20">
              <AlertCircle size={13} className="text-[#D32F2F] shrink-0" />
              <p className="text-[10px] font-black text-[#D32F2F]">{error}</p>
            </div>
          )}

          <button onClick={handleSave} disabled={saving}
            className="w-full py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-none disabled:opacity-50">
            <Save size={14} /> {saving ? 'Saving...' : mode === 'add' ? 'Create User' : 'Save Changes'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

// ── User Management Panel ────────────────────────────────────
function UserManagement() {
  const [users, setUsers]       = useState<AppUser[]>([])
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState('')
  const [tab, setTab]           = useState<'admin' | 'staff' | 'customer' | 'archived'>('admin')
  const [modalMode, setModalMode] = useState<'add' | 'edit' | null>(null)
  const [selected, setSelected] = useState<AppUser | null>(null)
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setUsers(data)
    setLoading(false)
  }, [])

  useEffect(() => { fetchUsers() }, [fetchUsers])

  const filtered = users.filter(u => {
    const matchSearch =
      u.full_name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    if (tab === 'archived') return (u.archived === true) && matchSearch
    return (u.archived !== true) && u.role === tab && matchSearch
  })

  const counts = {
    admin:    users.filter(u => !u.archived && u.role === 'admin').length,
    staff:    users.filter(u => !u.archived && u.role === 'staff').length,
    customer: users.filter(u => !u.archived && u.role === 'customer').length,
    archived: users.filter(u => u.archived === true).length,
  }

  const handleArchive = async (user: AppUser) => {
    if (!confirm(`Archive ${user.full_name}? They won't be deleted but will be hidden from active lists.`)) return
    setActionLoading(user.id)
    await supabase.from('users').update({ archived: true, archived_at: new Date().toISOString() }).eq('id', user.id)
    setActionLoading(null)
    fetchUsers()
  }

  const handleRestore = async (user: AppUser) => {
    setActionLoading(user.id)
    await supabase.from('users').update({ archived: false, archived_at: null }).eq('id', user.id)
    setActionLoading(null)
    fetchUsers()
  }

  const handleDelete = async (user: AppUser) => {
    if (!confirm(`Permanently delete ${user.full_name}? This cannot be undone.`)) return
    setActionLoading(user.id)
    await supabase.from('users').delete().eq('id', user.id)
    setActionLoading(null)
    fetchUsers()
  }

  const TABS = [
    { key: 'admin',    label: 'Admins',    icon: ShieldCheck },
    { key: 'staff',    label: 'Staff',     icon: UserCog },
    { key: 'customer', label: 'Customers', icon: Users },
    { key: 'archived', label: 'Archives',  icon: Archive },
  ] as const

  return (
    <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] overflow-hidden">
      {/* Panel header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 border-b-2 border-black bg-[#F9F9F9]">
        <h4 className="text-[10px] font-black tracking-widest uppercase flex items-center gap-2">
          <Users size={13} /> User Management
        </h4>
        <button
          onClick={() => { setSelected(null); setModalMode('add') }}
          className="flex items-center gap-2 px-4 py-2 bg-[#D32F2F] text-white font-black text-[9px] tracking-widest uppercase hover:bg-black transition-all shadow-[3px_3px_0px_0px_#000] active:shadow-none">
          <Plus size={12} strokeWidth={3} /> Add User
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b-2 border-black overflow-x-auto">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setTab(key)}
            className={`flex items-center gap-1.5 px-5 py-3.5 text-[9px] font-black tracking-widest uppercase whitespace-nowrap border-r-2 border-black transition-colors
              ${tab === key ? 'bg-black text-white' : 'bg-white hover:bg-black/5'}`}>
            <Icon size={11} />
            {label}
            <span className={`ml-1 px-1.5 py-0.5 text-[8px] font-black border ${tab === key ? 'border-white/30 text-white/70' : 'border-black/20 text-black/40'}`}>
              {counts[key]}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="p-4 border-b-2 border-black/10">
        <div className="relative max-w-sm">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/30" />
          <input type="text" placeholder="Search by name or email..." value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full border-2 border-black/20 p-2.5 pl-9 text-xs font-semibold focus:outline-none focus:border-[#D32F2F] transition-colors" />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-7 h-7 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-[10px] font-black uppercase tracking-widest text-black/30">
              {tab === 'archived' ? 'No archived users' : `No ${tab}s found`}
            </p>
          </div>
        ) : (
          <table className="w-full text-left min-w-[560px]">
            <thead className="bg-[#F9F9F9] border-b-2 border-black">
              <tr>
                {['Name', 'Email', 'Phone', 'Role', tab === 'archived' ? 'Archived On' : 'Joined', 'Actions'].map(h => (
                  <th key={h} className="px-5 py-3 text-[9px] font-black tracking-widest uppercase text-black/40">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {filtered.map(user => (
                <tr key={user.id} className="hover:bg-[#FFD54F]/5 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black flex items-center justify-center shrink-0 text-white text-[10px] font-black">
                        {user.full_name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-[800] text-xs tracking-tight">{user.full_name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-xs text-black/60 font-semibold">{user.email}</td>
                  <td className="px-5 py-4 text-xs text-black/50 font-semibold">{user.phone ?? '—'}</td>
                  <td className="px-5 py-4"><RoleBadge role={user.role} /></td>
                  <td className="px-5 py-4 text-[10px] text-black/40 font-semibold">
                    {tab === 'archived' && user.archived_at
                      ? new Date(user.archived_at).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
                      : new Date(user.created_at).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
                    }
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1.5">
                      {tab !== 'archived' ? (
                        <>
                          <button onClick={() => { setSelected(user); setModalMode('edit') }}
                            title="Edit"
                            className="p-1.5 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
                            <Edit2 size={11} />
                          </button>
                          <button onClick={() => handleArchive(user)}
                            title="Archive"
                            disabled={actionLoading === user.id}
                            className="p-1.5 border-2 border-black hover:bg-[#FFD54F] transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none disabled:opacity-40">
                            <Archive size={11} />
                          </button>
                          <button onClick={() => handleDelete(user)}
                            title="Delete permanently"
                            disabled={actionLoading === user.id}
                            className="p-1.5 border-2 border-black hover:bg-[#D32F2F] hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none disabled:opacity-40">
                            <Trash2 size={11} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => handleRestore(user)}
                            title="Restore"
                            disabled={actionLoading === user.id}
                            className="p-1.5 border-2 border-black hover:bg-green-500 hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none disabled:opacity-40">
                            <RotateCcw size={11} />
                          </button>
                          <button onClick={() => handleDelete(user)}
                            title="Delete permanently"
                            disabled={actionLoading === user.id}
                            className="p-1.5 border-2 border-black hover:bg-[#D32F2F] hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none disabled:opacity-40">
                            <Trash2 size={11} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {modalMode && (
          <UserModal
            mode={modalMode}
            initial={modalMode === 'edit' ? selected ?? undefined : undefined}
            onClose={() => { setModalMode(null); setSelected(null) }}
            onSaved={fetchUsers}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Main SystemSettings ──────────────────────────────────────
export default function SystemSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULTS)
  const [saved, setSaved]       = useState(false)
  const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'error'>('checking')
  const [counts, setCounts]     = useState({ packages: 0, menu_items: 0, reservations: 0 })
  const [section, setSection]   = useState<'general' | 'users'>('general')

  useEffect(() => {
    const stored = localStorage.getItem(SETTINGS_KEY)
    if (stored) { try { setSettings({ ...DEFAULTS, ...JSON.parse(stored) }) } catch { /* ignore */ } }
  }, [])

  useEffect(() => {
    Promise.all([
      supabase.from('packages').select('id',    { count: 'exact', head: true }),
      supabase.from('menu_items').select('id',  { count: 'exact', head: true }),
      supabase.from('reservations').select('id',{ count: 'exact', head: true }),
    ]).then(([pkg, menu, res]) => {
      if (pkg.error) { setDbStatus('error'); return }
      setDbStatus('connected')
      setCounts({ packages: pkg.count ?? 0, menu_items: menu.count ?? 0, reservations: res.count ?? 0 })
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
        {section === 'general' && (
          <button onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 bg-[#D32F2F] text-white font-black text-[10px] tracking-widest uppercase hover:bg-black transition-all shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none">
            <Save size={14} /> {saved ? 'Saved ✓' : 'Save Changes'}
          </button>
        )}
      </div>

      {/* Section toggle */}
      <div className="flex border-2 border-black w-fit">
        {[
          { key: 'general', label: 'General',         icon: Building2 },
          { key: 'users',   label: 'Admin Management', icon: Users },
        ].map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setSection(key as 'general' | 'users')}
            className={`flex items-center gap-2 px-5 py-2.5 text-[9px] font-black tracking-widest uppercase transition-colors border-r-2 border-black last:border-r-0
              ${section === key ? 'bg-black text-white' : 'bg-white hover:bg-black/5'}`}>
            <Icon size={12} /> {label}
          </button>
        ))}
      </div>

      {/* ── GENERAL SECTION ── */}
      {section === 'general' && (
        <>
          {/* DB Status Bar */}
          <div className="flex items-center gap-4 p-4 border-2 border-black bg-white shadow-[8px_8px_0px_0px_#000]">
            <div className={`w-2.5 h-2.5 rounded-full ${dbStatus === 'connected' ? 'bg-green-500' : dbStatus === 'error' ? 'bg-red-500' : 'bg-yellow-400 animate-pulse'}`} />
            <span className="text-[10px] font-black uppercase tracking-widest">
              {dbStatus === 'connected' ? 'Supabase Connected' : dbStatus === 'error' ? 'Database Error' : 'Checking...'}
            </span>
            <div className="flex gap-6 ml-auto">
              {[['packages', counts.packages], ['menu items', counts.menu_items], ['reservations', counts.reservations]].map(([label, val]) => (
                <div key={label as string} className="text-center">
                  <p className="text-lg font-[1000] leading-none">{val}</p>
                  <p className="text-[9px] font-black text-black/40 uppercase tracking-widest">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Business Info */}
          <div className="bg-white border-2 border-black p-6 space-y-5 shadow-[8px_8px_0px_0px_#000]">
            <h4 className="text-[10px] font-black tracking-widest uppercase border-l-4 border-[#FFD54F] pl-3">Business Information</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Business Name', key: 'business_name', icon: Building2 },
                { label: 'Tagline',       key: 'tagline',       icon: null },
                { label: 'Email',         key: 'email',         icon: Mail },
                { label: 'Phone',         key: 'phone',         icon: Phone },
              ].map(({ label, key, icon: Icon }) => (
                <div key={key}>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1">
                    {Icon && <Icon size={10} />} {label}
                  </label>
                  <input value={settings[key as keyof Settings] as string}
                    onChange={e => set(key as keyof Settings, e.target.value)}
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1"><MapPin size={10} /> Address</label>
                <input value={settings.address} onChange={e => set('address', e.target.value)}
                  className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1"><Clock size={10} /> Operating Hours</label>
                <input value={settings.operating_hours} onChange={e => set('operating_hours', e.target.value)}
                  className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
              </div>
            </div>
          </div>

          {/* Booking Rules */}
          <div className="bg-white border-2 border-black p-6 space-y-5 shadow-[8px_8px_0px_0px_#000]">
            <h4 className="text-[10px] font-black tracking-widest uppercase border-l-4 border-[#D32F2F] pl-3">Booking Rules</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Max Indoor / Day',  key: 'max_indoor_per_day',   icon: CalendarCheck },
                { label: 'Max Outdoor / Day', key: 'max_outdoor_per_day',  icon: CalendarCheck },
                { label: 'Min Lead Days',     key: 'reservation_lead_days', icon: Clock },
              ].map(({ label, key, icon: Icon }) => (
                <div key={key}>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1 flex items-center gap-1">
                    <Icon size={10} /> {label}
                  </label>
                  <input type="number" min={1} max={30}
                    value={settings[key as keyof Settings] as number}
                    onChange={e => set(key as keyof Settings, Number(e.target.value))}
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white border-2 border-black p-6 space-y-4 shadow-[8px_8px_0px_0px_#FFD54F]">
            <h4 className="text-[10px] font-black tracking-widest uppercase border-l-4 border-black pl-3">Notifications & Automation</h4>
            {[
              { key: 'admin_email_notify',  label: 'Email notification on new reservation', desc: 'Send an email to admin when a new booking is submitted' },
              { key: 'booking_auto_confirm', label: 'Auto-confirm reservations',              desc: 'Automatically set new bookings to Confirmed (skip Pending review)' },
            ].map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between py-3 border-b-2 border-black/5 last:border-0">
                <div>
                  <p className="text-[11px] font-[1000] uppercase tracking-tight">{label}</p>
                  <p className="text-[9px] font-semibold text-black/40 mt-0.5">{desc}</p>
                </div>
                <button onClick={() => set(key as keyof Settings, !settings[key as keyof Settings])}
                  className={`w-12 h-6 border-2 border-black p-0.5 transition-colors flex items-center ${settings[key as keyof Settings] ? 'bg-[#D32F2F]' : 'bg-black/10'}`}>
                  <motion.div
                    animate={{ x: settings[key as keyof Settings] ? 20 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="w-5 h-full bg-white border-2 border-black" />
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── USER MANAGEMENT SECTION ── */}
      {section === 'users' && <UserManagement />}

    </motion.div>
  )
}
