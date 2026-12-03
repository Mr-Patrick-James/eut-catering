"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit2, Search, X, Save, Ban, CheckCircle, Package } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { Package as PkgType } from '@/lib/supabase'

export default function MenuOrganizer() {
  const [packages, setPackages] = useState<PkgType[]>([])
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState('')
  const [editItem, setEditItem] = useState<PkgType | null>(null)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [saving, setSaving]     = useState(false)
  const [newPkg, setNewPkg]     = useState({ name: '', description: '', capacity: '', venue_type: 'Both' })

  const fetchPackages = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase.from('packages').select('*').order('created_at')
    if (data) setPackages(data)
    setLoading(false)
  }, [])

  useEffect(() => { fetchPackages() }, [fetchPackages])

  const filtered = packages.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleToggleStatus = async (pkg: PkgType) => {
    const newStatus = pkg.status === 'Available' ? 'Unavailable' : 'Available'
    await supabase.from('packages').update({ status: newStatus }).eq('id', pkg.id)
    fetchPackages()
  }

  const handleSaveEdit = async () => {
    if (!editItem) return
    setSaving(true)
    await supabase.from('packages').update({
      name: editItem.name,
      description: editItem.description,
      capacity: editItem.capacity,
      venue_type: editItem.venue_type,
    }).eq('id', editItem.id)
    setSaving(false)
    setEditItem(null)
    fetchPackages()
  }

  const handleAdd = async () => {
    if (!newPkg.name || !newPkg.capacity) return
    setSaving(true)
    await supabase.from('packages').insert({
      name: newPkg.name, description: newPkg.description,
      capacity: newPkg.capacity, venue_type: newPkg.venue_type, status: 'Available'
    })
    setSaving(false)
    setNewPkg({ name: '', description: '', capacity: '', venue_type: 'Both' })
    setIsAddOpen(false)
    fetchPackages()
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-20">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Catering Setup</span>
          <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">Catering <span className="text-black/40">Packages</span></h3>
        </div>
        <button onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-[#D32F2F] text-white font-black text-[10px] tracking-widest uppercase hover:bg-black transition-all shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none active:translate-x-1 active:translate-y-1">
          <Plus size={14} strokeWidth={3} /> Add Package
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-xs">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/30" />
        <input type="text" placeholder="Search packages..." value={search} onChange={e => setSearch(e.target.value)}
          className="w-full bg-white border-2 border-black p-3 pl-9 text-xs font-semibold focus:outline-none focus:border-[#D32F2F] transition-colors" />
      </div>

      {/* Table */}
      <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
          </div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-[#F9F9F9] border-b-2 border-black">
              <tr>
                {['Package', 'Capacity', 'Venue', 'Status', 'Actions'].map(h => (
                  <th key={h} className="p-5 text-[10px] font-black tracking-widest uppercase text-black/40">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/5">
              {filtered.length === 0 ? (
                <tr><td colSpan={5} className="p-10 text-center text-[10px] font-black uppercase text-black/30">No packages found</td></tr>
              ) : filtered.map(pkg => (
                <tr key={pkg.id} className="hover:bg-[#FFD54F]/5 transition-colors group">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black flex items-center justify-center shrink-0">
                        <Package size={14} className="text-[#FFD54F]" />
                      </div>
                      <div>
                        <p className="font-[1000] text-sm tracking-tight uppercase">{pkg.name}</p>
                        <p className="text-[9px] text-black/40 font-bold mt-0.5">{pkg.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-5 text-[10px] font-black uppercase text-black/60">{pkg.capacity}</td>
                  <td className="p-5">
                    <span className="px-2 py-1 text-[8px] font-black uppercase border border-black bg-black/5">{pkg.venue_type}</span>
                  </td>
                  <td className="p-5">
                    <span className={`px-3 py-1 text-[8px] font-black tracking-widest uppercase border-2 border-black ${pkg.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {pkg.status}
                    </span>
                  </td>
                  <td className="p-5">
                    <div className="flex gap-2">
                      <button onClick={() => setEditItem({ ...pkg })}
                        className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
                        <Edit2 size={13} />
                      </button>
                      <button onClick={() => handleToggleStatus(pkg)}
                        className={`p-2 border-2 border-black transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none ${pkg.status === 'Available' ? 'hover:bg-[#D32F2F] hover:text-white' : 'hover:bg-green-600 hover:text-white'}`}>
                        {pkg.status === 'Available' ? <Ban size={13} /> : <CheckCircle size={13} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Edit modal */}
      {editItem && (
        <div className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="bg-white border-4 border-black p-8 w-full max-w-md shadow-[12px_12px_0px_0px_#FFD54F]">
            <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-4">
              <h4 className="font-[1000] text-xl uppercase tracking-tighter">Edit <span className="text-[#D32F2F]">Package</span></h4>
              <button onClick={() => setEditItem(null)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all"><X size={14} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Package Name</label>
                <input value={editItem.name} onChange={e => setEditItem({ ...editItem, name: e.target.value })}
                  className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
              </div>
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Description</label>
                <textarea value={editItem.description} onChange={e => setEditItem({ ...editItem, description: e.target.value })}
                  rows={2} className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Capacity</label>
                  <input value={editItem.capacity} onChange={e => setEditItem({ ...editItem, capacity: e.target.value })}
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Venue Type</label>
                  <select value={editItem.venue_type} onChange={e => setEditItem({ ...editItem, venue_type: e.target.value })}
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none appearance-none">
                    {['Both', 'Indoor', 'Outdoor'].map(v => <option key={v}>{v}</option>)}
                  </select>
                </div>
              </div>
              <button onClick={handleSaveEdit} disabled={saving}
                className="w-full py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-none disabled:opacity-50">
                <Save size={14} /> {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Add modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="bg-white border-4 border-black p-8 w-full max-w-md shadow-[12px_12px_0px_0px_#000]">
            <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-4">
              <h4 className="font-[1000] text-xl uppercase tracking-tighter">Add <span className="text-[#D32F2F]">Package</span></h4>
              <button onClick={() => setIsAddOpen(false)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all"><X size={14} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Package Name</label>
                <input value={newPkg.name} onChange={e => setNewPkg({ ...newPkg, name: e.target.value })}
                  placeholder="e.g. VIP Package"
                  className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
              </div>
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Description</label>
                <textarea value={newPkg.description} onChange={e => setNewPkg({ ...newPkg, description: e.target.value })}
                  placeholder="Short description..." rows={2}
                  className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] resize-none placeholder:text-black/20" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Capacity</label>
                  <input value={newPkg.capacity} onChange={e => setNewPkg({ ...newPkg, capacity: e.target.value })}
                    placeholder="e.g. Up to 100 pax"
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Venue Type</label>
                  <select value={newPkg.venue_type} onChange={e => setNewPkg({ ...newPkg, venue_type: e.target.value })}
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none appearance-none">
                    {['Both', 'Indoor', 'Outdoor'].map(v => <option key={v}>{v}</option>)}
                  </select>
                </div>
              </div>
              <button onClick={handleAdd} disabled={saving}
                className="w-full py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-[4px_4px_0px_0px_#FFD54F] hover:shadow-none disabled:opacity-50">
                <Plus size={14} strokeWidth={3} /> {saving ? 'Adding...' : 'Add Package'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  )
}
