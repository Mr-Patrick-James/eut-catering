"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Calendar, Home, Sun, X, CheckCircle, Clock } from 'lucide-react'

// Daily capacity from paper: max 4 indoor, max 2 outdoor
const MAX_INDOOR = 4
const MAX_OUTDOOR = 2

// Mock booked events per date — format: { indoor: n, outdoor: n }
const bookedDates: Record<string, { indoor: number; outdoor: number; events: { name: string; type: string; pkg: string; time: string }[] }> = {
  '2024-12-10': { indoor: 4, outdoor: 1, events: [
    { name: 'Juan dela Cruz', type: 'Indoor', pkg: 'Intimate Package', time: '10:00 AM' },
    { name: 'Maria Santos', type: 'Indoor', pkg: 'Grand Package', time: '12:00 PM' },
    { name: 'Carlo Reyes', type: 'Indoor', pkg: 'Social Package', time: '2:00 PM' },
    { name: 'Ana Lim', type: 'Indoor', pkg: 'Corporate Package', time: '4:00 PM' },
    { name: 'Ben Cruz', type: 'Outdoor', pkg: 'Intimate Package', time: '11:00 AM' },
  ]},
  '2024-12-14': { indoor: 2, outdoor: 2, events: [
    { name: 'Rosa Mendoza', type: 'Indoor', pkg: 'Social Package', time: '10:00 AM' },
    { name: 'Lito Garcia', type: 'Indoor', pkg: 'Grand Package', time: '3:00 PM' },
    { name: 'Claire Santos', type: 'Outdoor', pkg: 'Intimate Package', time: '9:00 AM' },
    { name: 'Mark Reyes', type: 'Outdoor', pkg: 'Social Package', time: '1:00 PM' },
  ]},
  '2024-12-18': { indoor: 3, outdoor: 0, events: [
    { name: 'Joy Dela Cruz', type: 'Indoor', pkg: 'Intimate Package', time: '10:00 AM' },
    { name: 'Pete Lim', type: 'Indoor', pkg: 'Corporate Package', time: '1:00 PM' },
    { name: 'Nena Cruz', type: 'Indoor', pkg: 'Grand Package', time: '4:00 PM' },
  ]},
  '2024-12-20': { indoor: 1, outdoor: 1, events: [
    { name: 'Ana Lim', type: 'Indoor', pkg: 'Corporate Package', time: '2:00 PM' },
    { name: 'Ray Santos', type: 'Outdoor', pkg: 'Social Package', time: '10:00 AM' },
  ]},
  '2024-12-22': { indoor: 4, outdoor: 2, events: [] },
  '2024-12-25': { indoor: 0, outdoor: 0, events: [] },
}

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

function getDateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`
}

function getDayStatus(key: string) {
  const booked = bookedDates[key]
  if (!booked) return 'available'
  const indoorFull = booked.indoor >= MAX_INDOOR
  const outdoorFull = booked.outdoor >= MAX_OUTDOOR
  if (indoorFull && outdoorFull) return 'full'
  if (indoorFull || outdoorFull) return 'partial'
  return 'available'
}

export default function CalendarView() {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const firstDay = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11) }
    else setViewMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0) }
    else setViewMonth(m => m + 1)
  }

  const selectedData = selectedDate ? bookedDates[selectedDate] : null

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-20">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Schedule Monitor</span>
          <h3 className="text-4xl font-[1000] tracking-tighter uppercase italic leading-none">Event <span className="text-black/40">Calendar</span></h3>
        </div>
        {/* Legend */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-white border-2 border-black/20" />
            <span className="text-[9px] font-black uppercase tracking-widest text-black/50">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-[#FFD54F] border-2 border-black" />
            <span className="text-[9px] font-black uppercase tracking-widest text-black/50">Partially Booked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-[#D32F2F] border-2 border-black" />
            <span className="text-[9px] font-black uppercase tracking-widest text-black/50">Fully Booked</span>
          </div>
        </div>
      </div>

      {/* Capacity reminder */}
      <div className="flex gap-4 flex-wrap">
        <div className="flex items-center gap-3 bg-white border-2 border-black px-4 py-3 shadow-[3px_3px_0px_0px_#000]">
          <Home size={16} className="text-[#D32F2F]" />
          <span className="text-[10px] font-black uppercase tracking-widest">Indoor Limit: <span className="text-[#D32F2F]">{MAX_INDOOR} events/day</span></span>
        </div>
        <div className="flex items-center gap-3 bg-white border-2 border-black px-4 py-3 shadow-[3px_3px_0px_0px_#000]">
          <Sun size={16} className="text-[#D32F2F]" />
          <span className="text-[10px] font-black uppercase tracking-widest">Outdoor Limit: <span className="text-[#D32F2F]">{MAX_OUTDOOR} events/day</span></span>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">

        {/* Calendar grid */}
        <div className="flex-1 bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000]">
          {/* Month nav */}
          <div className="flex items-center justify-between p-6 border-b-2 border-black bg-[#F9F9F9]">
            <button onClick={prevMonth} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
              <ChevronLeft size={16} />
            </button>
            <h4 className="font-[1000] text-xl tracking-tighter uppercase">{MONTHS[viewMonth]} {viewYear}</h4>
            <button onClick={nextMonth} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] active:shadow-none">
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 border-b-2 border-black">
            {DAYS.map(d => (
              <div key={d} className="p-3 text-center text-[9px] font-black uppercase tracking-widest text-black/40 border-r-2 border-black/5 last:border-0">
                {d}
              </div>
            ))}
          </div>

          {/* Date grid */}
          <div className="grid grid-cols-7">
            {/* Empty cells before first day */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square p-2 border-r-2 border-b-2 border-black/5 bg-slate-50/50" />
            ))}

            {/* Day cells */}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const key = getDateKey(viewYear, viewMonth, day)
              const status = getDayStatus(key)
              const booked = bookedDates[key]
              const isToday = day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear()
              const isSelected = selectedDate === key
              const isFull = status === 'full'

              return (
                <button
                  key={day}
                  onClick={() => !isFull || booked ? setSelectedDate(isSelected ? null : key) : undefined}
                  disabled={false}
                  className={`aspect-square p-2 border-r-2 border-b-2 border-black/5 relative flex flex-col items-center justify-start transition-all group
                    ${isSelected ? 'bg-black text-white' : ''}
                    ${!isSelected && status === 'full' ? 'bg-[#D32F2F]/10 cursor-not-allowed' : ''}
                    ${!isSelected && status === 'partial' ? 'bg-[#FFD54F]/20 cursor-pointer hover:bg-[#FFD54F]/40' : ''}
                    ${!isSelected && status === 'available' ? 'cursor-pointer hover:bg-slate-50' : ''}
                  `}
                >
                  {/* Day number */}
                  <span className={`text-xs font-black ${isToday && !isSelected ? 'w-6 h-6 bg-[#D32F2F] text-white rounded-full flex items-center justify-center' : ''} ${isSelected ? 'text-white' : ''}`}>
                    {day}
                  </span>

                  {/* Status dot */}
                  {booked && (
                    <div className={`mt-1 w-1.5 h-1.5 rounded-full ${
                      status === 'full' ? 'bg-[#D32F2F]' : 'bg-[#FFD54F] border border-black/20'
                    }`} />
                  )}

                  {/* Indoor/outdoor mini count */}
                  {booked && !isSelected && (
                    <div className="hidden md:flex flex-col gap-0.5 mt-0.5">
                      <span className="text-[6px] font-black text-black/40 leading-none">I:{booked.indoor}/{MAX_INDOOR}</span>
                      <span className="text-[6px] font-black text-black/40 leading-none">O:{booked.outdoor}/{MAX_OUTDOOR}</span>
                    </div>
                  )}

                  {/* Full overlay */}
                  {status === 'full' && !isSelected && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <span className="text-[8px] font-black uppercase text-[#D32F2F] bg-white/90 px-1">FULL</span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Detail panel */}
        <div className="w-full xl:w-80 space-y-4">
          {selectedDate ? (
            <motion.div
              key={selectedDate}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000]"
            >
              {/* Header */}
              <div className="p-5 border-b-2 border-black bg-[#F9F9F9] flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-black/40">Selected Date</p>
                  <h4 className="font-[1000] text-lg tracking-tighter uppercase leading-none">{selectedDate}</h4>
                </div>
                <button onClick={() => setSelectedDate(null)} className="p-1.5 border-2 border-black hover:bg-black hover:text-white transition-all">
                  <X size={12} />
                </button>
              </div>

              {/* Capacity bars */}
              <div className="p-5 border-b-2 border-black space-y-3">
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[9px] font-black uppercase flex items-center gap-1"><Home size={10}/> Indoor</span>
                    <span className={`text-[9px] font-black ${(selectedData?.indoor ?? 0) >= MAX_INDOOR ? 'text-[#D32F2F]' : 'text-black'}`}>
                      {selectedData?.indoor ?? 0}/{MAX_INDOOR}
                    </span>
                  </div>
                  <div className="h-2 bg-black/5 border border-black/10">
                    <div
                      className={`h-full transition-all ${(selectedData?.indoor ?? 0) >= MAX_INDOOR ? 'bg-[#D32F2F]' : 'bg-black'}`}
                      style={{ width: `${((selectedData?.indoor ?? 0) / MAX_INDOOR) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[9px] font-black uppercase flex items-center gap-1"><Sun size={10}/> Outdoor</span>
                    <span className={`text-[9px] font-black ${(selectedData?.outdoor ?? 0) >= MAX_OUTDOOR ? 'text-[#D32F2F]' : 'text-black'}`}>
                      {selectedData?.outdoor ?? 0}/{MAX_OUTDOOR}
                    </span>
                  </div>
                  <div className="h-2 bg-black/5 border border-black/10">
                    <div
                      className={`h-full transition-all ${(selectedData?.outdoor ?? 0) >= MAX_OUTDOOR ? 'bg-[#D32F2F]' : 'bg-[#FFD54F]'}`}
                      style={{ width: `${((selectedData?.outdoor ?? 0) / MAX_OUTDOOR) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Events list */}
              <div className="p-5 space-y-3">
                <p className="text-[9px] font-black uppercase tracking-widest text-black/40">Booked Events</p>
                {selectedData && selectedData.events.length > 0 ? (
                  selectedData.events.map((ev, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 border-2 border-black/5 hover:border-black/20 transition-all">
                      <div className={`w-2 h-full min-h-[8px] rounded-full mt-1 flex-shrink-0 ${ev.type === 'Indoor' ? 'bg-black' : 'bg-[#FFD54F]'}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-black uppercase truncate">{ev.name}</p>
                        <p className="text-[9px] text-black/40 font-bold uppercase">{ev.pkg}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Clock size={9} className="text-black/30" />
                          <span className="text-[8px] font-black text-black/30">{ev.time} · {ev.type}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center gap-2 py-4 text-black/30">
                    <CheckCircle size={16} />
                    <span className="text-[10px] font-black uppercase">No events booked</span>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="bg-[#F9F9F9] border-2 border-black/10 p-8 flex flex-col items-center justify-center text-center gap-3">
              <Calendar size={32} className="text-black/20" />
              <p className="text-[10px] font-black uppercase tracking-widest text-black/30">Select a date to view booked events and capacity</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
