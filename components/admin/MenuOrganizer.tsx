"use client"

import React, { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit2, Search, X, Save, Ban, CheckCircle, Package, Trash2, ChevronDown, ChevronUp, UploadCloud } from 'lucide-react'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import type { Package as PkgType, PackageChecklistItem } from '@/lib/supabase'

const VENUE_TYPES = ['Both', 'Indoor', 'Outdoor']

// Sum checklist charges — skip anything containing "N/A" or non-numeric
function calcBasePrice(checklist: PackageChecklistItem[]): number {
  return checklist.reduce((sum, row) => {
    const raw = row.charge.replace(/,/g, '').trim()
    if (!raw || raw.toLowerCase().includes('n/a')) return sum
    const num = parseFloat(raw)
    return isNaN(num) ? sum : sum + num
  }, 0)
}

const EMPTY_PKG = {
  name: '', description: '', capacity: '', venue_type: 'Both',
  image_url: '', images: [] as string[], ideal_for: '', tier: '', notes: '',
}

const EMPTY_ROW: PackageChecklistItem = { qty: '', item: '', charge: '' }

// Compress image before upload — resizes to max 1200px and converts to webp-quality jpeg
async function compressImage(file: File, maxPx = 1200, quality = 0.82): Promise<Blob> {
  return new Promise((resolve) => {
    const img = new window.Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      URL.revokeObjectURL(url)
      const scale = Math.min(1, maxPx / Math.max(img.width, img.height))
      const w = Math.round(img.width * scale)
      const h = Math.round(img.height * scale)
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      canvas.getContext('2d')!.drawImage(img, 0, 0, w, h)
      canvas.toBlob(blob => resolve(blob!), 'image/jpeg', quality)
    }
    img.src = url
  })
}

// Upload image to Supabase Storage and return public URL
async function uploadPackageImage(file: File, onProgress?: (msg: string) => void): Promise<string | null> {
  onProgress?.('Compressing...')
  const compressed = await compressImage(file)
  onProgress?.('Uploading...')
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`
  const { error } = await supabase.storage
    .from('package-images')
    .upload(path, compressed, { upsert: true, contentType: 'image/jpeg' })
  if (error) { console.error('Upload error:', error); return null }
  const { data } = supabase.storage.from('package-images').getPublicUrl(path)
  return data.publicUrl
}

function ImageUploader({
  current, onUploaded,
}: {
  current: string | null | undefined
  onUploaded: (url: string) => void
}) {
  const [preview, setPreview] = useState<string | null>(current ?? null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState('')
  const ref = useRef<HTMLInputElement>(null)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPreview(URL.createObjectURL(file))
    setUploading(true)
    setProgress('Compressing...')
    const url = await uploadPackageImage(file, (msg) => setProgress(msg))
    setUploading(false)
    setProgress('')
    if (url) onUploaded(url)
  }

  return (
    <div
      onClick={() => ref.current?.click()}
      className="relative w-full h-40 border-4 border-dashed border-black/20 hover:border-[#D32F2F] bg-black/[0.02] hover:bg-[#D32F2F]/5 cursor-pointer transition-all flex items-center justify-center overflow-hidden group"
    >
      {preview ? (
        <>
          <Image src={preview} alt="Package preview" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-white text-[10px] font-black uppercase tracking-widest">Change Image</span>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center gap-2 text-black/30 group-hover:text-[#D32F2F] transition-colors">
          <UploadCloud size={32} strokeWidth={1.5} />
          <span className="text-[10px] font-black uppercase tracking-widest">Click to Upload Image</span>
          <span className="text-[9px] font-semibold">JPG, PNG, WEBP — auto compressed</span>
        </div>
      )}
      {uploading && (
        <div className="absolute inset-0 bg-white/90 flex flex-col items-center justify-center gap-2">
          <div className="w-6 h-6 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
          <span className="text-[10px] font-black uppercase tracking-widest text-black/60">{progress}</span>
        </div>
      )}
      <input ref={ref} type="file" accept="image/*" onChange={handleFile} className="hidden" />
    </div>
  )
}

function MultiImageUploader({
  current, onUploaded,
}: {
  current: string[] | null | undefined
  onUploaded: (urls: string[]) => void
}) {
  const [images, setImages] = useState<string[]>(() => current ?? [])
  const [uploadingCount, setUploadingCount] = useState(0)
  const [uploadProgress, setUploadProgress] = useState<string[]>([])

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    if (!files.length) return

    setUploadingCount(files.length)
    setUploadProgress(files.map(f => `Uploading ${f.name}...`))

    const urls: string[] = []
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      setUploadProgress(prev => {
        const next = [...prev]
        next[i] = `Compressing ${file.name}...`
        return next
      })
      const url = await uploadPackageImage(file)
      if (url) {
        urls.push(url)
        setUploadProgress(prev => {
          const next = [...prev]
          next[i] = `✓ ${file.name}`
          return next
        })
      }
      setUploadingCount(c => c - 1)
    }

    // Reset input
    e.target.value = ''

    const updated = [...images, ...urls]
    setImages(updated)
    onUploaded(updated)
    setUploadProgress([])
  }

  const removeImage = (i: number) => {
    const updated = images.filter((_, idx) => idx !== i)
    setImages(updated)
    onUploaded(updated)
  }

  const moveToFirst = (i: number) => {
    const updated = [...images]
    const [item] = updated.splice(i, 1)
    updated.unshift(item)
    setImages(updated)
    onUploaded(updated)
  }

  return (
    <div className="space-y-3">
      {/* Count indicator */}
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-black uppercase tracking-widest text-black/40">
          {images.length} image{images.length !== 1 ? 's' : ''} uploaded
          {images.length > 0 && ' · First = Cover'}
        </span>
        {images.length > 0 && (
          <button type="button" onClick={() => { setImages([]); onUploaded([]) }}
            className="text-[9px] font-black uppercase tracking-widest text-[#D32F2F] hover:underline">
            Clear All
          </button>
        )}
      </div>

      {/* Image grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {images.map((url, i) => (
            <div key={url} className="relative h-28 border-2 border-black overflow-hidden group bg-black/5">
              <Image src={url} alt={`Image ${i + 1}`} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                {i !== 0 && (
                  <button type="button" onClick={() => moveToFirst(i)}
                    className="px-2 py-1 bg-[#FFD54F] text-black text-[8px] font-black uppercase">
                    Cover
                  </button>
                )}
                <button type="button" onClick={() => removeImage(i)}
                  className="px-2 py-1 bg-[#D32F2F] text-white text-[8px] font-black uppercase">
                  Remove
                </button>
              </div>
              <span className={`absolute top-1 left-1 px-1.5 py-0.5 text-[7px] font-black uppercase ${i === 0 ? 'bg-[#FFD54F] text-black' : 'bg-black/60 text-white'}`}>
                {i === 0 ? 'Cover' : `#${i + 1}`}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Uploading progress */}
      {uploadingCount > 0 && (
        <div className="p-3 border-2 border-dashed border-[#D32F2F] bg-[#D32F2F]/5 space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-4 h-4 border-3 border-black border-t-[#D32F2F] rounded-full animate-spin" />
            <span className="text-[10px] font-black uppercase tracking-widest text-[#D32F2F]">
              Uploading {uploadingCount} remaining...
            </span>
          </div>
          {uploadProgress.map((msg, i) => (
            <p key={i} className="text-[9px] font-semibold text-black/50 pl-6">{msg}</p>
          ))}
        </div>
      )}

      {/* Upload area */}
      {uploadingCount === 0 && (
        <label className="relative w-full h-20 border-4 border-dashed border-black/20 hover:border-[#D32F2F] bg-black/[0.02] hover:bg-[#D32F2F]/5 cursor-pointer transition-all flex items-center justify-center gap-3 group">
          <UploadCloud size={20} strokeWidth={1.5} className="text-black/30 group-hover:text-[#D32F2F] transition-colors shrink-0" />
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-widest text-black/40 group-hover:text-[#D32F2F] transition-colors">
              Click to Add Images
            </span>
            <span className="text-[9px] text-black/30 font-semibold">Hold Ctrl to select multiple · JPG, PNG, WEBP</span>
          </div>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFiles}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </label>
      )}
    </div>
  )
}

function ChecklistEditor({
  value, onChange,
}: {
  value: PackageChecklistItem[]
  onChange: (v: PackageChecklistItem[]) => void
}) {
  const update = (i: number, field: keyof PackageChecklistItem, val: string) => {
    const next = [...value]
    next[i] = { ...next[i], [field]: val }
    onChange(next)
  }
  const addRow = () => onChange([...value, { ...EMPTY_ROW }])
  const removeRow = (i: number) => onChange(value.filter((_, idx) => idx !== i))

  return (
    <div className="space-y-2">
      {/* Header row */}
      <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 110px 32px', gap: '4px', padding: '0 2px' }}
        className="text-[9px] font-black uppercase tracking-widest text-black/40">
        <span>QTY</span><span>ITEM</span><span>CHARGE (₱)</span><span />
      </div>
      {value.map((row, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '60px 1fr 110px 32px', gap: '4px' }}>
          <input value={row.qty} onChange={e => update(i, 'qty', e.target.value)}
            placeholder="100"
            className="border-2 border-black/20 p-1.5 text-xs font-semibold focus:outline-none focus:border-[#D32F2F]" />
          <input value={row.item} onChange={e => update(i, 'item', e.target.value)}
            placeholder="e.g. Tiffany Chairs"
            className="border-2 border-black/20 p-1.5 text-xs font-semibold focus:outline-none focus:border-[#D32F2F]" />
          <input value={row.charge} onChange={e => update(i, 'charge', e.target.value)}
            placeholder="N/A or 1,000"
            className="border-2 border-black/20 p-1.5 text-xs font-semibold focus:outline-none focus:border-[#D32F2F]" />
          <button type="button" onClick={() => removeRow(i)}
            className="flex items-center justify-center border-2 border-black/20 hover:bg-[#D32F2F] hover:text-white hover:border-[#D32F2F] transition-colors">
            <X size={11} />
          </button>
        </div>
      ))}
      <button type="button" onClick={addRow}
        className="w-full py-2 border-2 border-dashed border-black/20 text-[10px] font-black uppercase tracking-widest text-black/40 hover:border-black hover:text-black transition-colors flex items-center justify-center gap-1">
        <Plus size={11} /> Add Row
      </button>

      {/* Live base price total */}
      {(() => {
        const total = calcBasePrice(value)
        const skipped = value.filter(r => r.charge && r.charge.toLowerCase().includes('n/a')).length
        return (
          <div className="border-t-2 border-black/10 pt-3 mt-1">
            <div className="flex items-center justify-between bg-[#F9F9F9] border-2 border-black px-4 py-3">
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-black/40">Calculated Base Price</p>
                {skipped > 0 && (
                  <p className="text-[8px] font-semibold text-black/30 mt-0.5">{skipped} N/A item{skipped > 1 ? 's' : ''} excluded</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-xl font-[1000] tracking-tighter text-black">
                  ₱{total.toLocaleString()}
                </p>
                {total === 0 && (
                  <p className="text-[8px] font-black text-black/30 uppercase">No numeric charges yet</p>
                )}
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}

type FormPkg = {
  name: string; description: string; capacity: string; venue_type: string
  image_url: string; images: string[]; ideal_for: string; tier: string; notes: string
}

export default function MenuOrganizer() {
  const [packages, setPackages]   = useState<PkgType[]>([])
  const [loading, setLoading]     = useState(true)
  const [search, setSearch]       = useState('')
  const [editItem, setEditItem]   = useState<PkgType | null>(null)
  const [editChecklist, setEditChecklist] = useState<PackageChecklistItem[]>([])
  const [showChecklist, setShowChecklist] = useState(false)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newPkg, setNewPkg]       = useState<FormPkg>({ ...EMPTY_PKG })
  const [newChecklist, setNewChecklist] = useState<PackageChecklistItem[]>([])
  const [saving, setSaving]       = useState(false)

  const fetchPackages = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase.from('packages').select('*').order('created_at', { ascending: false })
    if (data) setPackages(data)
    setLoading(false)
  }, [])

  useEffect(() => { fetchPackages() }, [fetchPackages])

  const filtered = packages.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

  const handleToggleStatus = async (pkg: PkgType) => {
    const newStatus = pkg.status === 'Available' ? 'Unavailable' : 'Available'
    const { error } = await supabase.from('packages').update({ status: newStatus }).eq('id', pkg.id)
    if (error) console.error('Toggle status error:', error)
    fetchPackages()
  }

  const openEdit = (pkg: PkgType) => {
    setEditItem({ ...pkg })
    setEditChecklist(pkg.checklist ?? [])
    setShowChecklist(false)
  }

  const handleSaveEdit = async () => {
    if (!editItem) return
    setSaving(true)
    const base_price = calcBasePrice(editChecklist)
    const { error } = await supabase.from('packages').update({
      name:        editItem.name,
      description: editItem.description,
      capacity:    editItem.capacity,
      venue_type:  editItem.venue_type,
      image_url:   editItem.image_url || null,
      images:      editItem.images ?? [],
      ideal_for:   editItem.ideal_for || null,
      tier:        editItem.tier || null,
      motif:       null,
      notes:       editItem.notes || null,
      checklist:   editChecklist.length > 0 ? editChecklist : null,
      base_price:  base_price > 0 ? base_price : null,
    }).eq('id', editItem.id)
    if (error) { console.error('Save package error:', error); alert(`Error: ${error.message}`) }
    setSaving(false)
    if (!error) { setEditItem(null); fetchPackages() }
  }

  const handleAdd = async () => {
    if (!newPkg.name || !newPkg.capacity) return
    setSaving(true)
    const base_price = calcBasePrice(newChecklist)
    const { error } = await supabase.from('packages').insert({
      name:        newPkg.name,
      description: newPkg.description,
      capacity:    newPkg.capacity,
      venue_type:  newPkg.venue_type,
      image_url:   (newPkg.images[0] ?? newPkg.image_url) || null,
      images:      newPkg.images.length > 0 ? newPkg.images : null,
      ideal_for:   newPkg.ideal_for || null,
      tier:        newPkg.tier || null,
      motif:       null,
      notes:       newPkg.notes || null,
      checklist:   newChecklist.length > 0 ? newChecklist : null,
      status:      'Available',
      sort_order:  packages.length + 1,
      base_price:  base_price > 0 ? base_price : null,
    })
    if (error) { console.error('Add package error:', error); alert(`Error: ${error.message}`) }
    setSaving(false)
    if (!error) {
      setNewPkg({ ...EMPTY_PKG })
      setNewChecklist([])
      setIsAddOpen(false)
      fetchPackages()
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this package?')) return
    const { error } = await supabase.from('packages').delete().eq('id', id)
    if (error) { console.error('Delete package error:', error); alert(`Error: ${error.message}`) }
    else fetchPackages()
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
                {['Package', 'Capacity', 'Venue', 'Status', 'Actions'].map(h => (
                  <th key={h} className="p-5 text-[10px] font-black tracking-widest uppercase text-black/40">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/5">
              {filtered.length === 0 ? (
                <tr><td colSpan={5} className="p-10 text-center text-[10px] font-black uppercase text-black/30">No packages found</td></tr>
              ) : filtered.map(pkg => (
                <tr key={pkg.id} className="hover:bg-[#FFD54F]/5 transition-colors">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 border-2 border-black shrink-0 overflow-hidden relative bg-black/5">
                        {pkg.image_url
                          ? <Image src={pkg.image_url} alt={pkg.name} fill className="object-cover" />
                          : <div className="w-full h-full flex items-center justify-center"><Package size={16} className="text-[#FFD54F]" /></div>
                        }
                      </div>
                      <div>
                        <p className="font-[1000] text-sm tracking-tight uppercase">{pkg.name}</p>
                        {pkg.tier && <p className="text-[9px] font-black text-[#D32F2F] uppercase tracking-widest">{pkg.tier}</p>}
                        <p className="text-[9px] text-black/40 font-semibold mt-0.5 line-clamp-1 max-w-xs">{pkg.description}</p>
                        {pkg.checklist && pkg.checklist.length > 0 && (
                          <p className="text-[9px] font-black text-black/30 uppercase tracking-widest">{pkg.checklist.length} checklist items</p>
                        )}
                        {pkg.base_price != null && pkg.base_price > 0 && (
                          <p className="text-[10px] font-black text-[#D32F2F] mt-0.5">
                            ₱{pkg.base_price.toLocaleString()} base price
                          </p>
                        )}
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
                      <button onClick={() => openEdit(pkg)}
                        className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
                        <Edit2 size={13} />
                      </button>
                      <button onClick={() => handleToggleStatus(pkg)}
                        className={`p-2 border-2 border-black transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none ${pkg.status === 'Available' ? 'hover:bg-[#D32F2F] hover:text-white' : 'hover:bg-green-600 hover:text-white'}`}>
                        {pkg.status === 'Available' ? <Ban size={13} /> : <CheckCircle size={13} />}
                      </button>
                      <button onClick={() => handleDelete(pkg.id)}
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
          <p className="text-center text-[10px] font-black uppercase text-black/30 py-10">No packages found</p>
        ) : filtered.map(pkg => (
          <div key={pkg.id} className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_#000] overflow-hidden">
            {/* Image banner */}
            <div className="relative w-full h-32 bg-black/5">
              {pkg.image_url
                ? <Image src={pkg.image_url} alt={pkg.name} fill className="object-cover" />
                : <div className="w-full h-full flex items-center justify-center"><Package size={32} className="text-black/10" /></div>
              }
              {/* Status badge top-right */}
              <span className={`absolute top-2 right-2 px-2 py-1 text-[8px] font-black tracking-widest uppercase border-2 border-black ${pkg.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {pkg.status}
              </span>
              {/* Tier badge top-left */}
              {pkg.tier && (
                <span className="absolute top-2 left-2 px-2 py-1 text-[8px] font-black uppercase tracking-widest bg-[#D32F2F] text-white">
                  {pkg.tier}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
              <div>
                <p className="font-[1000] text-base tracking-tight uppercase leading-tight">{pkg.name}</p>
                {pkg.description && (
                  <p className="text-[11px] text-black/40 font-semibold mt-0.5 line-clamp-2">{pkg.description}</p>
                )}
              </div>

              {/* Meta pills */}
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 text-[9px] font-black uppercase tracking-widest border border-black bg-black/5">
                  {pkg.capacity}
                </span>
                <span className="px-2 py-1 text-[9px] font-black uppercase tracking-widest border border-black bg-black/5">
                  {pkg.venue_type}
                </span>
                {pkg.checklist && pkg.checklist.length > 0 && (
                  <span className="px-2 py-1 text-[9px] font-black uppercase tracking-widest border border-black/20 text-black/40">
                    {pkg.checklist.length} items
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-1">
                <button onClick={() => openEdit(pkg)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 border-2 border-black text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
                  <Edit2 size={12} /> Edit
                </button>
                <button onClick={() => handleToggleStatus(pkg)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 border-2 border-black text-[10px] font-black uppercase tracking-widest transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none ${pkg.status === 'Available' ? 'hover:bg-[#D32F2F] hover:text-white hover:border-[#D32F2F]' : 'hover:bg-green-600 hover:text-white'}`}>
                  {pkg.status === 'Available' ? <><Ban size={12} /> Disable</> : <><CheckCircle size={12} /> Enable</>}
                </button>
                <button onClick={() => handleDelete(pkg.id)}
                  className="p-2.5 border-2 border-black hover:bg-[#D32F2F] hover:text-white hover:border-[#D32F2F] transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── EDIT MODAL ── */}
      {editItem && (
        <div className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 py-8">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="bg-white border-4 border-black w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_#FFD54F]">
            <div className="sticky top-0 bg-white z-10 flex justify-between items-center p-6 border-b-2 border-black">
              <h4 className="font-[1000] text-xl uppercase tracking-tighter">Edit <span className="text-[#D32F2F]">Package</span></h4>
              <button onClick={() => setEditItem(null)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all"><X size={14} /></button>
            </div>
            <div className="p-6 space-y-4">
              {/* Basic fields */}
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
                    {VENUE_TYPES.map(v => <option key={v}>{v}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Tier Label</label>
                  <input value={editItem.tier ?? ''} onChange={e => setEditItem({ ...editItem, tier: e.target.value })}
                    placeholder="e.g. WEDDING" className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
                </div>
              </div>
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Ideal For</label>
                <input value={editItem.ideal_for ?? ''} onChange={e => setEditItem({ ...editItem, ideal_for: e.target.value })}
                  placeholder="e.g. Weddings · Church Set Up · Reception"
                  className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
              </div>
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Package Images</label>
                <MultiImageUploader
                  current={editItem.images ?? (editItem.image_url ? [editItem.image_url] : [])}
                  onUploaded={urls => setEditItem({ ...editItem, images: urls, image_url: urls[0] ?? null })}
                />
              </div>

              {/* Checklist editor */}
              <div className="border-2 border-black">
                <button type="button" onClick={() => setShowChecklist(!showChecklist)}
                  className="w-full flex items-center justify-between p-4 bg-black/5 hover:bg-black/10 transition-colors">
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    Checklist ({editChecklist.length} items)
                  </span>
                  {showChecklist ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                {showChecklist && (
                  <div className="p-4 border-t-2 border-black">
                    <ChecklistEditor value={editChecklist} onChange={setEditChecklist} />
                  </div>
                )}
              </div>

              <button onClick={handleSaveEdit} disabled={saving}
                className="w-full py-3 bg-[#D32F2F] text-white font-black tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-none disabled:opacity-50">
                <Save size={14} /> {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* ── ADD MODAL ── */}
      {isAddOpen && (
        <div className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 py-8">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="bg-white border-4 border-black w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_#000]">
            <div className="sticky top-0 bg-white z-10 flex justify-between items-center p-6 border-b-2 border-black">
              <h4 className="font-[1000] text-xl uppercase tracking-tighter">Add <span className="text-[#D32F2F]">Package</span></h4>
              <button onClick={() => setIsAddOpen(false)} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all"><X size={14} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Package Name</label>
                <input value={newPkg.name} onChange={e => setNewPkg({ ...newPkg, name: e.target.value })}
                  placeholder="e.g. Wedding Cater Package"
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
                    placeholder="e.g. Up to 150 pax"
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Venue Type</label>
                  <select value={newPkg.venue_type} onChange={e => setNewPkg({ ...newPkg, venue_type: e.target.value })}
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none appearance-none">
                    {VENUE_TYPES.map(v => <option key={v}>{v}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Tier Label</label>
                  <input value={newPkg.tier} onChange={e => setNewPkg({ ...newPkg, tier: e.target.value })}
                    placeholder="e.g. WEDDING"
                    className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
                </div>
              </div>
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Ideal For</label>
                <input value={newPkg.ideal_for} onChange={e => setNewPkg({ ...newPkg, ideal_for: e.target.value })}
                  placeholder="e.g. Weddings · Church Set Up · Reception"
                  className="w-full border-2 border-black p-3 text-sm font-semibold focus:outline-none focus:border-[#D32F2F] placeholder:text-black/20" />
              </div>
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-black/40 block mb-1">Package Images</label>
                <MultiImageUploader
                  current={newPkg.images.length > 0 ? newPkg.images : newPkg.image_url ? [newPkg.image_url] : []}
                  onUploaded={urls => setNewPkg({ ...newPkg, images: urls, image_url: urls[0] ?? '' })}
                />
              </div>

              {/* Checklist editor */}
              <div className="border-2 border-black">
                <div className="flex items-center justify-between p-4 bg-black/5">
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    Checklist ({newChecklist.length} items)
                  </span>
                </div>
                <div className="p-4 border-t-2 border-black">
                  <ChecklistEditor value={newChecklist} onChange={setNewChecklist} />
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
