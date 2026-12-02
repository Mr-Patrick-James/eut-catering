"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit2, Trash2, Search, UtensilsCrossed, X, Save, CheckCircle, Ban } from 'lucide-react'

const initialMenuItems = [
  { id: 1, name: 'Chicken Adobo', category: 'Main Course', price: 350, status: 'Available' },
  { id: 2, name: 'Pork Liempo', category: 'Main Course', price: 380, status: 'Available' },
  { id: 3, name: 'Pancit Bihon', category: 'Noodles', price: 280, status: 'Available' },
  { id: 4, name: 'Steamed Rice', category: 'Rice', price: 50, status: 'Available' },
  { id: 5, name: 'Buko Pandan', category: 'Dessert', price: 120, status: 'Available' },
  { id: 6, name: 'Iced Tea (1L)', category: 'Drinks', price: 80, status: 'Available' },
  { id: 7, name: 'Lomi', category: 'Noodles', price: 300, status: 'Unavailable' },
  { id: 8, name: 'Leche Flan', category: 'Dessert', price: 150, status: 'Available' },
]

const categories = ['All', 'Main Course', 'Noodles', 'Rice', 'Dessert', 'Drinks']

export default function MenuPricingView() {
  const [items, setItems] = useState(initialMenuItems)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [editItem, setEditItem] = useState<any>(null)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newItem, setNewItem] = useState({ name: '', category: 'Main Course', price: '', status: 'Available' })

  const filtered = items.filter(item =>
    (activeCategory === 'All' || item.category === activeCategory) &&
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleToggleStatus = (id: number) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, status: item.status === 'Available' ? 'Unavailable' : 'Available' } : item
    ))
  }

  const handleDelete = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }

  const handleSaveEdit = () => {
    setItems(prev => prev.map(item => item.id === editItem.id ? editItem : item))
    setEditItem(null)
  }

  const handleAddItem = () => {
    if (!newItem.name || !newItem.price) return
    setItems(prev => [...prev, { id: Date.now(), name: newItem.name, category: newItem.category, price: Number(newItem.price), status: 'Available' }])
    setNewItem({ name: '', category: 'Main Course', price: '', status: 'Available' })
    setIsAddOpen(false)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-20">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Catering Setup</span>
          <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">Menu & <span className="text-black/40">Pricing</span></h3>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-[#D32F2F] text-white font-black text-[10px] tracking-widest uppercase hover:bg-black transition-all shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none active:translate-x-1 active:translate-y-1"
        >
          <Plus size={14} strokeWidth={3} /> Add Menu Item
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/30" />
          <input
            type="text"
            placeholder="Search menu items..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white border-2 border-black p-3 pl-9 text-xs font-semibold focus:outline-none focus:border-[#D32F2F] transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-[10px] font-black tracking-widest uppercase border-2 border-black transition-all ${activeCategory === cat ? 'bg-black text-white' : 'bg-white hover:bg-slate-50'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#F9F9F9] border-b-2 border-black">
            <tr>
              <th className="p-5 text-[10px] font-black tracking-widest uppercase text-black/40">Item</th>
              <th className="p-5 text-[10px] font-black tracking-widest uppercase text-black/40 hidden md:table-cell">Category</th>
              <th className="p-5 text-[10px] font-black tracking-widest uppercase text-black/40">Price</th>
              <th className="p-5 text-[10px] font-black tracking-widest uppercase text-black/40 hidden sm:table-cell">Status</th>
              <th className="p-5 text-[10px] font-black tracking-widest uppercase text-black/40 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-black/5">
            {filtered.map(item => (
              <tr key={item.id} className="hover:bg-[#FFD54F]/5 transition-colors group">
                <td className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-black flex items-center justify-center shrink-0">
                      <UtensilsCrossed size={14} className="text-[#FFD54F]" />
                    </div>
                    <span className="font-[1000] text-sm tracking-tight uppercase">{item.name}</span>
                  </div>
                </td>
                <td className="p-5 hidden md:table-cell">
                  <span className="text-[10px] font-black tracking-widest text-black/50 uppercase">{item.category}</span>
                </td>
                <td className="p-5">
                  <span className="font-[1000] text-sm text-[#D32F2F]">₱{item.price.toLocaleString()}</span>
                </td>
                <td className="p-5 hidden sm:table-cell">
                  <span className={`px-3 py-1 text-[8px] font-black tracking-widest uppercase border-2 border-black ${item.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-5 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setEditItem({ ...item })}
                      className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      onClick={() => handleToggleStatus(item.id)}
                      className={`p-2 border-2 border-black transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none ${item.status === 'Available' ? 'hover:bg-[#D32F2F] hover:text-white' : 'hover:bg-green-600 hover:text-white'}`}
                    >
                      {item.status === 'Available' ? <Ban size={13} /> : <CheckCircle size={13} />}
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 border-2 border-black hover:bg-[#D32F2F] hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="p-10 text-center text-[10px] font-black uppercase text-black/30">No items found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit modal */}
      {editItem && (
        <div className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white border-4 border-black p-8 w-full max-w-md shadow-[12px_12px_0px_0px_#FFD54F]">
            <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-4">
              <h4 className="font-[1000] text-xl uppercase tracking-tighter">Edit <span className="text-[#D32F2F]">Item</span></h4>
              <button onClick={() => setEditItem(null)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all">
                <X size={14} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Item Name</label>
                <input value={editItem.name} onChange={e => setEditItem({...editItem, name: e.target.value})} className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Category</label>
                  <select value={editItem.category} onChange={e => setEditItem({...editItem, category: e.target.value})} className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none appearance-none">
                    {categories.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Price (₱)</label>
                  <input type="number" value={editItem.price} onChange={e => setEditItem({...editItem, price: Number(e.target.value)})} className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F]" />
                </div>
              </div>
              <button onClick={handleSaveEdit} className="w-full py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
                <Save size={14} /> Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Add modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white border-4 border-black p-8 w-full max-w-md shadow-[12px_12px_0px_0px_#000]">
            <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-4">
              <h4 className="font-[1000] text-xl uppercase tracking-tighter">Add <span className="text-[#D32F2F]">Item</span></h4>
              <button onClick={() => setIsAddOpen(false)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all">
                <X size={14} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Item Name</label>
                <input value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} placeholder="e.g. Chicken Inasal" className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Category</label>
                  <select value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none appearance-none">
                    {categories.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Price (₱)</label>
                  <input type="number" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} placeholder="0" className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
                </div>
              </div>
              <button onClick={handleAddItem} className="w-full py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-[4px_4px_0px_0px_#FFD54F] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
                <Plus size={14} strokeWidth={3} /> Add to Menu
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  )
}
