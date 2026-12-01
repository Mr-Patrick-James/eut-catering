"use client"

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Calendar as CalendarIcon, Check } from 'lucide-react'
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays, 
  eachDayOfInterval,
  isWithinInterval,
  isBefore,
  startOfToday,
  subDays
} from 'date-fns'

export default function CalendarPicker({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 2, 1)) // March 2026
  const [startDate, setStartDate] = useState<Date | null>(subDays(new Date(2026, 2, 22), 7))
  const [endDate, setEndDate] = useState<Date | null>(new Date(2026, 2, 22))
  const [selectedPreset, setSelectedPreset] = useState('Last 7 Days')

  // --- CALENDAR LOGIC ---
  const calendarDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth))
    const end = endOfWeek(endOfMonth(currentMonth))
    return eachDayOfInterval({ start, end })
  }, [currentMonth])

  const handleDateClick = (day: Date) => {
    setSelectedPreset('Custom')
    if (!startDate || (startDate && endDate)) {
      setStartDate(day)
      setEndDate(null)
    } else if (startDate && !endDate) {
      if (isBefore(day, startDate)) {
        setStartDate(day)
        setEndDate(null)
      } else {
        setEndDate(day)
      }
    }
  }

  const isInRange = (day: Date) => {
    if (startDate && endDate) {
      return isWithinInterval(day, { start: startDate, end: endDate })
    }
    return false
  }

  const applyPreset = (preset: string) => {
    const today = new Date(2026, 2, 22) // Grounded to your project timeline
    setSelectedPreset(preset)
    setCurrentMonth(startOfMonth(today))
    
    switch (preset) {
      case 'Today':
        setStartDate(today); setEndDate(today); break
      case 'Yesterday':
        const yest = subDays(today, 1); setStartDate(yest); setEndDate(yest); break
      case 'Last 7 Days':
        setStartDate(subDays(today, 7)); setEndDate(today); break
      case 'Last 30 Days':
        setStartDate(subDays(today, 30)); setEndDate(today); break
      case 'Q1 Snapshot':
        setStartDate(new Date(2026, 0, 1)); setEndDate(new Date(2026, 2, 31)); 
        setCurrentMonth(new Date(2026, 0, 1)); break
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]"
          />

          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="fixed inset-0 m-auto w-full max-w-3xl h-fit bg-white border-4 border-black p-8 z-[210] shadow-[20px_20px_0px_0px_#000]"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-8 border-b-4 border-black pb-6">
              <div>
                <span className="text-[10px] font-black tracking-[0.4em] text-[#D32F2F] uppercase block mb-1">Timeframe Selection</span>
                <h3 className="text-3xl font-[1000] uppercase italic tracking-tighter">Temporal <span className="text-black/40">Filter</span></h3>
              </div>
              <button onClick={onClose} className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#FFD54F] active:shadow-none">
                <X size={20} strokeWidth={3} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Presets Sidebar */}
              <div className="md:col-span-1 space-y-2 border-r-2 border-black/5 pr-4">
                <p className="text-[9px] font-black text-black/40 uppercase tracking-widest mb-4 italic underline decoration-[#FFD54F] decoration-2">Presets</p>
                {['Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'Q1 Snapshot'].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => applyPreset(preset)}
                    className={`w-full text-left px-3 py-3 text-[9px] font-black uppercase tracking-widest border-2 transition-all ${
                      selectedPreset === preset 
                      ? 'bg-black text-white border-black shadow-[4px_4px_0px_0px_#FFD54F]' 
                      : 'border-transparent hover:border-black/10 text-black/40 hover:text-black'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              {/* Main Calendar Area */}
              <div className="md:col-span-3">
                <div className="flex justify-between items-center mb-6 px-2">
                   <h4 className="font-[1000] text-xl uppercase italic tracking-tight">
                    {format(currentMonth, 'MMMM yyyy')}
                   </h4>
                   <div className="flex gap-2">
                      <button 
                        onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                        className="p-2 border-2 border-black hover:bg-[#FFD54F] transition-colors"
                      >
                        <ChevronLeft size={16} strokeWidth={3}/>
                      </button>
                      <button 
                        onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                        className="p-2 border-2 border-black hover:bg-[#FFD54F] transition-colors"
                      >
                        <ChevronRight size={16} strokeWidth={3}/>
                      </button>
                   </div>
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {['SUN','MON','TUE','WED','THU','FRI','SAT'].map(d => (
                    <div key={d} className="text-center text-[8px] font-black text-black/30 pb-4 tracking-tighter">{d}</div>
                  ))}
                  
                  {calendarDays.map((day, idx) => {
                    const isToday = isSameDay(day, new Date(2026, 2, 22))
                    const isSelectedStart = startDate && isSameDay(day, startDate)
                    const isSelectedEnd = endDate && isSameDay(day, endDate)
                    const isRange = isInRange(day)
                    const isCurrentMonth = isSameMonth(day, currentMonth)

                    return (
                      <button 
                        key={idx}
                        onClick={() => handleDateClick(day)}
                        className={`aspect-square border-2 text-[10px] font-black transition-all flex flex-col items-center justify-center relative ${
                          !isCurrentMonth ? 'opacity-10 pointer-events-none' : ''
                        } ${
                          isSelectedStart || isSelectedEnd 
                          ? 'bg-black text-white border-black z-10 shadow-[3px_3px_0px_0px_#D32F2F]' 
                          : isRange 
                          ? 'bg-[#FFD54F] border-black text-black' 
                          : 'border-black/5 hover:border-black hover:bg-slate-50'
                        }`}
                      >
                        {day.getDate()}
                        {isToday && !isSelectedStart && !isSelectedEnd && (
                          <div className="absolute bottom-1 w-1 h-1 bg-[#D32F2F] rounded-full" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Footer Summary */}
            <div className="mt-10 pt-6 border-t-2 border-dashed border-black/10 flex flex-col sm:flex-row justify-between items-center gap-4">
               <div className="flex items-center gap-3 bg-slate-50 border-2 border-black p-3">
                  <CalendarIcon size={16} className="text-[#D32F2F]" />
                  <span className="text-[10px] font-black uppercase tracking-widest leading-none">
                    {startDate ? format(startDate, 'MMM dd, yyyy') : 'START'} 
                    <span className="mx-2 text-black/20">→</span>
                    {endDate ? format(endDate, 'MMM dd, yyyy') : (startDate ? 'SELECT END' : 'END')}
                  </span>
               </div>
               <button 
                disabled={!startDate || !endDate}
                className="w-full sm:w-auto px-10 py-4 bg-black text-white font-[1000] text-[10px] tracking-[0.2em] uppercase hover:bg-[#D32F2F] transition-all shadow-[6px_6px_0px_0px_#FFD54F] disabled:opacity-20 disabled:shadow-none disabled:cursor-not-allowed active:translate-x-1 active:translate-y-1 active:shadow-none"
               >
                  Apply Intelligence Filter
               </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
