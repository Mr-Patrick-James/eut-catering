"use client"

import React, { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, CalendarCheck, Users, Star, Clock, Download, XCircle, CheckCircle, FileText, FileType } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { Reservation } from '@/lib/supabase'

export default function BranchPerformanceView() {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [generatingPdf, setGeneratingPdf] = useState(false)
  const [generatingWord, setGeneratingWord] = useState(false)

  const fetchData = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase
      .from('reservations')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setReservations(data)
    setLoading(false)
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  // ── Computed stats ──────────────────────────────────────────
  const total     = reservations.length
  const confirmed = reservations.filter(r => r.status === 'Confirmed').length
  const pending   = reservations.filter(r => r.status === 'Pending').length
  const cancelled = reservations.filter(r => r.status === 'Cancelled').length
  const completed = reservations.filter(r => r.status === 'Completed').length
  const uniqueClients = new Set(reservations.map(r => r.email)).size

  // Monthly trend — last 6 months
  const monthlyData = (() => {
    const now = new Date()
    return Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1)
      const label = d.toLocaleString('en-PH', { month: 'short' })
      const count = reservations.filter(r => {
        const rd = new Date(r.created_at)
        return rd.getFullYear() === d.getFullYear() && rd.getMonth() === d.getMonth()
      }).length
      return { label, count }
    })
  })()
  const maxMonthly = Math.max(...monthlyData.map(m => m.count), 1)

  // Package popularity
  const pkgCounts: Record<string, number> = {}
  reservations.forEach(r => {
    const name = r.package_name?.split(' —')[0]?.trim() || 'Unknown'
    pkgCounts[name] = (pkgCounts[name] ?? 0) + 1
  })
  const topPackages = Object.entries(pkgCounts).sort((a, b) => b[1] - a[1]).slice(0, 5)
  const maxPkg = topPackages[0]?.[1] ?? 1

  // Event type breakdown
  const typeCounts: Record<string, number> = {}
  reservations.forEach(r => {
    if (r.event_type) typeCounts[r.event_type] = (typeCounts[r.event_type] ?? 0) + 1
  })
  const eventTypes = Object.entries(typeCounts).sort((a, b) => b[1] - a[1])
  const maxType = eventTypes[0]?.[1] ?? 1

  // Status breakdown
  const statusData = [
    { label: 'Confirmed', count: confirmed, color: 'bg-green-500' },
    { label: 'Pending',   count: pending,   color: 'bg-[#FFD54F]' },
    { label: 'Completed', count: completed, color: 'bg-black' },
    { label: 'Cancelled', count: cancelled, color: 'bg-[#D32F2F]' },
  ]

  // ── Generate Report (CSV download) ─────────────────────────
  const handleGenerateReport = async () => {
    setGenerating(true)
    await new Promise(r => setTimeout(r, 600)) // brief loading feel

    const headers = [
      'Full Name', 'Email', 'Phone', 'Event Type', 'Package',
      'Event Date', 'Event Time', 'Venue', 'Guests', 'Status', 'Submitted'
    ]

    const rows = reservations.map(r => [
      r.full_name,
      r.email,
      r.phone,
      r.event_type,
      r.package_name,
      r.event_date,
      r.event_time,
      r.venue_type,
      r.guest_count,
      r.status,
      new Date(r.created_at).toLocaleDateString('en-PH'),
    ])

    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url  = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href     = url
    link.download = `EUT-Reservations-Report-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    setGenerating(false)
  }

  // ── Generate PDF ────────────────────────────────────────────
  const handleGeneratePdf = async () => {
    setGeneratingPdf(true)
    await new Promise(r => setTimeout(r, 300))

    const { default: jsPDF } = await import('jspdf')
    const { default: autoTable } = await import('jspdf-autotable')

    const doc = new jsPDF({ orientation: 'landscape' })
    const date = new Date().toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })

    // Header
    doc.setFillColor(211, 47, 47)
    doc.rect(0, 0, 297, 20, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('EUT CATEREASE — RESERVATION REPORT', 14, 13)
    doc.setFontSize(9)
    doc.text(`Generated: ${date}`, 240, 13)

    // Summary stats
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text(`Total: ${total}   Confirmed: ${confirmed}   Pending: ${pending}   Completed: ${completed}   Cancelled: ${cancelled}   Clients: ${uniqueClients}`, 14, 30)

    // Table
    autoTable(doc, {
      startY: 36,
      head: [['Full Name', 'Email', 'Phone', 'Event Type', 'Package', 'Date', 'Time', 'Venue', 'Guests', 'Status']],
      body: reservations.map(r => [
        r.full_name, r.email, r.phone, r.event_type,
        r.package_name, r.event_date, r.event_time,
        r.venue_type, r.guest_count, r.status,
      ]),
      headStyles: { fillColor: [0, 0, 0], textColor: [255, 213, 79], fontStyle: 'bold', fontSize: 8 },
      bodyStyles: { fontSize: 7 },
      alternateRowStyles: { fillColor: [249, 249, 249] },
      columnStyles: { 4: { cellWidth: 40 } },
    })

    doc.save(`EUT-Reservations-Report-${new Date().toISOString().split('T')[0]}.pdf`)
    setGeneratingPdf(false)
  }

  // ── Generate Word (.docx) ───────────────────────────────────
  const handleGenerateWord = async () => {
    setGeneratingWord(true)
    await new Promise(r => setTimeout(r, 300))

    const { Document, Packer, Paragraph, Table, TableRow, TableCell, TextRun, HeadingLevel, AlignmentType, WidthType, BorderStyle } = await import('docx')

    const date = new Date().toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })

    const headerCols = ['Full Name', 'Email', 'Phone', 'Event Type', 'Package', 'Date', 'Venue', 'Guests', 'Status']

    const tableRows = [
      // Header row
      new TableRow({
        tableHeader: true,
        children: headerCols.map(h => new TableCell({
          shading: { fill: '000000' },
          children: [new Paragraph({
            children: [new TextRun({ text: h, bold: true, color: 'FFD54F', size: 18 })],
          })],
          width: { size: Math.floor(9000 / headerCols.length), type: WidthType.DXA },
        })),
      }),
      // Data rows
      ...reservations.map(r => new TableRow({
        children: [
          r.full_name, r.email, r.phone, r.event_type,
          r.package_name, r.event_date, r.venue_type,
          String(r.guest_count), r.status,
        ].map(val => new TableCell({
          children: [new Paragraph({
            children: [new TextRun({ text: val || '—', size: 16 })],
          })],
          width: { size: Math.floor(9000 / headerCols.length), type: WidthType.DXA },
        })),
      })),
    ]

    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({
            text: 'EUT CATEREASE — RESERVATION REPORT',
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
          }),
          new Paragraph({
            children: [new TextRun({ text: `Generated: ${date}`, size: 18, color: '888888' })],
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [new TextRun({
              text: `Total: ${total}  |  Confirmed: ${confirmed}  |  Pending: ${pending}  |  Completed: ${completed}  |  Cancelled: ${cancelled}  |  Clients: ${uniqueClients}`,
              bold: true, size: 20,
            })],
            spacing: { after: 300 },
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: tableRows,
          }),
        ],
      }],
    })

    const buffer = await Packer.toBlob(doc)
    const url = URL.createObjectURL(buffer)
    const link = document.createElement('a')
    link.href = url
    link.download = `EUT-Reservations-Report-${new Date().toISOString().split('T')[0]}.docx`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    setGeneratingWord(false)
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
    </div>
  )

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 pb-20">

      {/* Header + Generate button */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">System Reports</span>
          <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">
            Reservation <span className="text-black/40">Reports</span>
          </h3>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleGenerateReport}
            disabled={generating || total === 0}
            className="flex items-center gap-2 px-5 py-3 bg-black text-white font-black text-[10px] tracking-widest uppercase hover:bg-[#D32F2F] transition-all shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none active:translate-x-1 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed">
            <Download size={13} strokeWidth={3} />
            {generating ? 'Generating...' : 'CSV'}
          </button>
          <button
            onClick={handleGeneratePdf}
            disabled={generatingPdf || total === 0}
            className="flex items-center gap-2 px-5 py-3 bg-[#D32F2F] text-white font-black text-[10px] tracking-widest uppercase hover:bg-black transition-all shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-x-1 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed">
            <FileText size={13} strokeWidth={3} />
            {generatingPdf ? 'Generating...' : 'PDF'}
          </button>
          <button
            onClick={handleGenerateWord}
            disabled={generatingWord || total === 0}
            className="flex items-center gap-2 px-5 py-3 bg-white border-2 border-black text-black font-black text-[10px] tracking-widest uppercase hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#D32F2F] active:shadow-none active:translate-x-1 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed">
            <FileType size={13} strokeWidth={3} />
            {generatingWord ? 'Generating...' : 'Word'}
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Reservations', value: total,         icon: CalendarCheck, accent: '#D32F2F' },
          { label: 'Confirmed',          value: confirmed,     icon: CheckCircle,   accent: '#000' },
          { label: 'Pending',            value: pending,       icon: Clock,         accent: '#FFD54F' },
          { label: 'Total Clients',      value: uniqueClients, icon: Users,         accent: '#D32F2F' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white border-2 border-black p-5 shadow-[4px_4px_0px_0px_#000] relative overflow-hidden group">
            <p className="text-[9px] font-black tracking-widest uppercase text-black/40 mb-1">{kpi.label}</p>
            <p className="text-3xl font-[1000] italic">{kpi.value}</p>
            <kpi.icon size={48} className="absolute -bottom-2 -right-2 opacity-5 group-hover:opacity-10 transition-opacity"
              style={{ color: kpi.accent }} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">

        {/* Monthly trend */}
        <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 size={18} className="text-[#D32F2F]" />
            <h4 className="font-[1000] text-sm uppercase tracking-widest">Monthly Booking Trend</h4>
          </div>
          {total === 0 ? (
            <p className="text-center py-8 text-[10px] font-black uppercase text-black/30">No data yet</p>
          ) : (
            <div className="flex items-end gap-3 h-40">
              {monthlyData.map((m, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[9px] font-black text-black/40">{m.count || ''}</span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(m.count / maxMonthly) * 100}%` }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className="w-full bg-[#D32F2F] border-2 border-black min-h-[4px]"
                  />
                  <span className="text-[9px] font-black uppercase text-black/50">{m.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Package popularity */}
        <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp size={18} className="text-[#D32F2F]" />
            <h4 className="font-[1000] text-sm uppercase tracking-widest">Package Popularity</h4>
          </div>
          {topPackages.length === 0 ? (
            <p className="text-center py-8 text-[10px] font-black uppercase text-black/30">No data yet</p>
          ) : (
            <div className="space-y-5">
              {topPackages.map(([name, count], i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[10px] font-black uppercase truncate max-w-[70%]">{name}</span>
                    <span className="text-[10px] font-black text-[#D32F2F]">{count} booking{count !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="h-3 bg-black/5 border border-black/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(count / maxPkg) * 100}%` }}
                      transition={{ delay: i * 0.1, duration: 0.7 }}
                      className={`h-full border-r-2 border-black ${
                        i === 0 ? 'bg-[#D32F2F]' : i === 1 ? 'bg-[#FFD54F]' : i === 2 ? 'bg-black' : 'bg-black/40'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Event type breakdown */}
        <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6 self-start">
          <div className="flex items-center gap-3 mb-6">
            <Star size={18} className="text-[#D32F2F]" />
            <h4 className="font-[1000] text-sm uppercase tracking-widest">Bookings by Event Type</h4>
          </div>
          {eventTypes.length === 0 ? (
            <p className="text-center py-8 text-[10px] font-black uppercase text-black/30">No data yet</p>
          ) : (
            <div className="space-y-3">
              {eventTypes.map(([type, count], i) => (
                <div key={i} className="flex items-center justify-between p-3 border-2 border-black/5 hover:border-black/20 transition-all">
                  <span className="text-[10px] font-black uppercase">{type}</span>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-32 bg-black/5">
                      <div className="h-full bg-[#D32F2F]" style={{ width: `${(count / maxType) * 100}%` }} />
                    </div>
                    <span className="text-[10px] font-black w-6 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Status breakdown + recent */}
        <div className="space-y-6 self-start">
          {/* Status breakdown */}
          <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6">
            <div className="flex items-center gap-3 mb-5">
              <XCircle size={18} className="text-[#D32F2F]" />
              <h4 className="font-[1000] text-sm uppercase tracking-widest">Status Breakdown</h4>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {statusData.map((s, i) => (
                <div key={i} className="border-2 border-black p-3">
                  <div className={`w-3 h-3 mb-2 ${s.color}`} />
                  <p className="text-[9px] font-black uppercase text-black/40">{s.label}</p>
                  <p className="text-2xl font-[1000] italic">{s.count}</p>
                  <p className="text-[9px] font-black text-black/30">
                    {total > 0 ? Math.round((s.count / total) * 100) : 0}% of total
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent reservations */}
          <div className="bg-[#FFD54F] border-2 border-black shadow-[8px_8px_0px_0px_#000] p-6">
            <h4 className="font-[1000] text-sm uppercase tracking-widest mb-4">Recent Reservations</h4>
            {reservations.length === 0 ? (
              <p className="text-[10px] font-black uppercase text-black/40 text-center py-4">No reservations yet</p>
            ) : (
              <div className="space-y-2">
                {reservations.slice(0, 5).map((r, i) => (
                  <div key={i} className="bg-white border-2 border-black p-3 flex justify-between items-center">
                    <div className="min-w-0">
                      <p className="text-[10px] font-black uppercase truncate">{r.full_name}</p>
                      <p className="text-[8px] text-black/40 font-bold uppercase truncate">{r.package_name} · {r.event_date}</p>
                    </div>
                    <span className={`shrink-0 text-[8px] font-black px-2 py-0.5 uppercase border border-black ml-2 ${
                      r.status === 'Confirmed' ? 'bg-black text-white' :
                      r.status === 'Pending'   ? 'bg-[#FFD54F] text-black' :
                      r.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'}`}>
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </motion.div>
  )
}
