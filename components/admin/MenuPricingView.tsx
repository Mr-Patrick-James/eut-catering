"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit2, Trash2, Search, UtensilsCrossed, X, Save, CheckCircle, Ban } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { MenuItem } from '@/lib/supabase'

export default function MenuPricingView() {
  const [items, setItems]           = useState<MenuItem[]>([])
  const [loading, setLoading]       = useState(true)
  const [search, setSearch]         = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [editItem, setEditItem]     = useState<MenuItem | null>(null)
  const [isAddOpen, setIsAddOpen]   = useState(false)
  const [newItem, setNewItem]       = useState({ name: '', category: '', price: '', description: '' })
  const [saving, setSaving]         = useState(false)
  const [page, setPage]             = useState(1)
  const PAGE_SIZE = 10

  const fetchItems = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase.from('menu_items').select('*').order('created_at', { ascending: false })
    if (data) setItems(data)
    setLoading(false)
  }, [])

  useEffect(() => { fetchItems() }, [fetchItems])

  const categories = ['All', ...Array.from(new Set(items.map(i => i.category))).sort()]

  const filtered = items.filter(item =>
    (activeCategory === 'All' || item.category === activeCategory) &&
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  // Reset to page 1 when filter/search changes
  const handleCategoryChange = (cat: string) => { setActiveCategory(cat); setPage(1) }
  const handleSearchChange   = (val: string) => { setSearch(val); setPage(1) }

  const handleToggleStatus = async (item: MenuItem) => {
    const newStatus = item.status === 'Available' ? 'Unavailable' : 'Available'
    const { error } = await supabase.from('menu_items').update({ status: newStatus }).eq('id', item.id)
    if (error) console.error('Toggle status error:', error)
    fetchItems()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this item?')) return
    const { error } = await supabase.from('menu_items').delete().eq('id', id)
    if (error) { console.error('Delete error:', error); alert(`Error: ${error.message}`) }
    else fetchItems()
  }

  const handleSaveEdit = async () => {
    if (!editItem) return
    setSaving(true)
    const { error } = await supabase.from('menu_items').update({
      name: editItem.name, category: editItem.category, price: editItem.price,
      description: editItem.description || null
    }).eq('id', editItem.id)
    if (error) { console.error('Save edit error:', error); alert(`Error: ${error.message}`) }
    setSaving(false)
    if (!error) { setEditItem(null); fetchItems() }
  }

  const handleAddItem = async () => {
    if (!newItem.name || !newItem.price || !newItem.category) return
    setSaving(true)
    const { error } = await supabase.from('menu_items').insert({
      name: newItem.name, category: newItem.category,
      price: Number(newItem.price), description: newItem.description || null,
      status: 'Available'
    })
    if (error) { console.error('Add item error:', error); alert(`Error: ${error.message}`) }
    setSaving(false)
    if (!error) {
      setNewItem({ name: '', category: newItem.category, price: '', description: '' })
      setIsAddOpen(false)
      fetchItems()
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-20">

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Catering Setup</span>
          <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">Menu & <span className="text-black/40">Pricing</span></h3>
        </div>
        <button onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-[#D32F2F] text-white font-black text-[10px] tracking-widest uppercase hover:bg-black transition-all shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none active:translate-x-1 active:translate-y-1">
          <Plus size={14} strokeWidth={3} /> Add Menu Item
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative w-full sm:max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/30" />
            <input type="text" placeholder="Search items..." value={search} onChange={e => handleSearchChange(e.target.value)}
              className="w-full bg-white border-2 border-black p-3 pl-9 text-xs font-semibold focus:outline-none focus:border-[#D32F2F] transition-colors" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button key={cat} onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 text-[10px] font-black tracking-widest uppercase border-2 border-black transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-black text-white' : 'bg-white hover:bg-slate-50'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── DESKTOP TABLE ── */}
      <div className="hidden md:block bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] overflow-x-auto">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
          </div>
        ) : (
          <table className="w-full text-left min-w-[640px]">
            <thead className="bg-[#F9F9F9] border-b-2 border-black">
              <tr>
                {['Item', 'Category', 'Price', 'Status', 'Actions'].map(h => (
                  <th key={h} className="p-5 text-[10px] font-black tracking-widest uppercase text-black/40">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/5">
              {filtered.length === 0 ? (
                <tr><td colSpan={5} className="p-10 text-center text-[10px] font-black uppercase text-black/30">No items found</td></tr>
              ) : paginated.map(item => (
                <tr key={item.id} className="hover:bg-[#FFD54F]/5 transition-colors group">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black flex items-center justify-center shrink-0">
                        <UtensilsCrossed size={14} className="text-[#FFD54F]" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-[1000] text-sm tracking-tight uppercase">{item.name}</span>
                        {item.description ? (
                          <p className="text-[11px] text-black/50 leading-snug line-clamp-2 max-w-md mt-0.5">{item.description}</p>
                        ) : null}
                      </div>
                    </div>
                  </td>
                  <td className="p-5 text-[10px] font-black tracking-widest text-black/50 uppercase">{item.category}</td>
                  <td className="p-5 font-[1000] text-sm text-[#D32F2F]">₱{Number(item.price).toLocaleString()}</td>
                  <td className="p-5">
                    <span className={`px-3 py-1 text-[8px] font-black tracking-widest uppercase border-2 border-black ${item.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-5">
                    <div className="flex gap-2">
                      <button onClick={() => setEditItem({ ...item })}
                        className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
                        <Edit2 size={13} />
                      </button>
                      <button onClick={() => handleToggleStatus(item)}
                        className={`p-2 border-2 border-black transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none ${item.status === 'Available' ? 'hover:bg-[#D32F2F] hover:text-white' : 'hover:bg-green-600 hover:text-white'}`}>
                        {item.status === 'Available' ? <Ban size={13} /> : <CheckCircle size={13} />}
                      </button>
                      <button onClick={() => handleDelete(item.id)}
                        className="p-2 border-2 border-black hover:bg-[#D32F2F] hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ── MOBILE CARDS ── */}
      <div className="md:hidden space-y-3">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-[10px] font-black uppercase text-black/30 py-10">No items found</p>
        ) : paginated.map(item => (
          <div key={item.id} className="bg-white border-2 border-black shadow-[3px_3px_0px_0px_#000] overflow-hidden">
            <div className="flex items-stretch">
              {/* Left accent strip */}
              <div className="w-1 bg-[#D32F2F] shrink-0" />
              {/* Icon block */}
              <div className="w-12 bg-black flex items-center justify-center shrink-0">
                <UtensilsCrossed size={16} className="text-[#FFD54F]" />
              </div>
              {/* Content */}
              <div className="flex-1 p-3 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-[1000] text-sm tracking-tight uppercase leading-tight truncate">{item.name}</p>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      <span className="text-[9px] font-black uppercase tracking-widest text-black/40">{item.category}</span>
                      <span className="text-[9px] font-black text-[#D32F2F]">₱{Number(item.price).toLocaleString()}</span>
                    </div>
                    {item.description && (
                      <p className="text-[10px] text-black/40 font-semibold mt-1 line-clamp-1">{item.description}</p>
                    )}
                  </div>
                  <span className={`shrink-0 px-2 py-0.5 text-[8px] font-black tracking-widest uppercase border-2 border-black ${item.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            </div>
            {/* Action bar */}
            <div className="flex border-t-2 border-black divide-x-2 divide-black">
              <button onClick={() => setEditItem({ ...item })}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                <Edit2 size={11} /> Edit
              </button>
              <button onClick={() => handleToggleStatus(item)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all ${item.status === 'Available' ? 'hover:bg-[#D32F2F] hover:text-white' : 'hover:bg-green-600 hover:text-white'}`}>
                {item.status === 'Available' ? <><Ban size={11} /> Disable</> : <><CheckCircle size={11} /> Enable</>}
              </button>
              <button onClick={() => handleDelete(item.id)}
                className="px-4 flex items-center justify-center hover:bg-[#D32F2F] hover:text-white transition-all">
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {!loading && filtered.length > PAGE_SIZE && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-[10px] font-black uppercase tracking-widest text-black/40">
            Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} items
          </p>
          <div className="flex items-center gap-1">
            {/* Prev */}
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="px-4 py-2.5 border-2 border-black text-[11px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-[2px_2px_0px_0px_#000] active:shadow-none">
              ← PREV
            </button>

            {/* Smart page numbers */}
            {(() => {
              const pages: (number | '...')[] = []
              if (totalPages <= 7) {
                for (let i = 1; i <= totalPages; i++) pages.push(i)
              } else {
                pages.push(1)
                if (page > 3) pages.push('...')
                for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i)
                if (page < totalPages - 2) pages.push('...')
                pages.push(totalPages)
              }
              return pages.map((p, i) =>
                p === '...' ? (
                  <span key={`ellipsis-${i}`} className="w-9 h-9 flex items-center justify-center text-[10px] font-black text-black/30">…</span>
                ) : (
                  <button key={p} onClick={() => setPage(p as number)}
                    className={`w-9 h-9 border-2 text-[10px] font-black transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none ${
                      p === page
                        ? 'bg-[#D32F2F] border-[#D32F2F] text-white'
                        : 'bg-white border-black hover:bg-black/5'
                    }`}>
                    {p}
                  </button>
                )
              )
            })()}

            {/* Next */}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="px-4 py-2.5 border-2 border-black text-[11px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-[2px_2px_0px_0px_#000] active:shadow-none">
              NEXT →
            </button>
          </div>
        </div>
      )}

      {/* Edit modal */}
      {editItem && (
        <div className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="bg-white border-4 border-black p-8 w-full max-w-md shadow-[12px_12px_0px_0px_#FFD54F]">
            <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-4">
              <h4 className="font-[1000] text-xl uppercase tracking-tighter">Edit <span className="text-[#D32F2F]">Item</span></h4>
              <button onClick={() => setEditItem(null)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all"><X size={14} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Item Name</label>
                <input value={editItem.name} onChange={e => setEditItem({ ...editItem, name: e.target.value })}
                  className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Category</label>
                  <select value={editItem.category} onChange={e => setEditItem({ ...editItem, category: e.target.value })}
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none appearance-none">
                    {categories.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Price (₱)</label>
                  <input type="number" value={editItem.price} onChange={e => setEditItem({ ...editItem, price: Number(e.target.value) })}
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
                </div>
              </div>
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Description (optional)</label>
                <textarea value={editItem.description ?? ''} onChange={e => setEditItem({ ...editItem, description: e.target.value })} rows={3}
                  className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] resize-none" />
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
              <h4 className="font-[1000] text-xl uppercase tracking-tighter">Add <span className="text-[#D32F2F]">Item</span></h4>
              <button onClick={() => setIsAddOpen(false)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all"><X size={14} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Item Name</label>
                <input value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                  placeholder="e.g. Chicken Inasal"
                  className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Category</label>
                  <select value={newItem.category} onChange={e => setNewItem({ ...newItem, category: e.target.value })}
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none appearance-none">
                    <option value="">Select category...</option>
                    {categories.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                    {!loading && ['Main Course', 'Noodles', 'Rice', 'Dessert', 'Drinks'].filter(c => !categories.includes(c)).map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Price (₱)</label>
                  <input type="number" value={newItem.price} onChange={e => setNewItem({ ...newItem, price: e.target.value })}
                    placeholder="0" className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
                </div>
              </div>
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Description (optional)</label>
                <textarea value={newItem.description} onChange={e => setNewItem({ ...newItem, description: e.target.value })} rows={3}
                  placeholder="e.g. Served with unli rice and drinks"
                  className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] resize-none placeholder:text-black/20" />
              </div>
              <button onClick={handleAddItem} disabled={saving}
                className="w-full py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-[4px_4px_0px_0px_#FFD54F] hover:shadow-none disabled:opacity-50">
                <Plus size={14} strokeWidth={3} /> {saving ? 'Adding...' : 'Add to Menu'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  )
}
