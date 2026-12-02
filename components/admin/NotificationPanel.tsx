"use client"

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Bell, AlertTriangle, ArrowRight } from 'lucide-react'

export interface Notification {
  id: number;
  type: 'reservation' | 'system' | 'inquiry';
  title: string;
  time: string;
  urgent: boolean;
}

export const notifications: Notification[] = [
  { id: 1, type: 'inquiry', title: 'New Inquiry: Grand Package — Dec 20', time: '2M AGO', urgent: true },
  { id: 2, type: 'system', title: 'System: All services operational', time: '1H AGO', urgent: false },
  { id: 3, type: 'reservation', title: 'Reservation Confirmed: RES-1003', time: '3H AGO', urgent: false },
]

export default function NotificationPanel({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[110]"
          />

          {/* Panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[400px] bg-white border-l-4 border-black z-[120] flex flex-col shadow-[-10px_0px_30px_rgba(0,0,0,0.1)]"
          >
            {/* Header */}
            <div className="p-8 border-b-4 border-black bg-[#F9F9F9] flex justify-between items-center relative">
              <div className="flex items-center gap-3">
                <Bell size={20} className="text-[#D32F2F]" />
                <h3 className="font-[1000] text-xl tracking-tighter uppercase italic">Alert Feed</h3>
              </div>
              <button 
                onClick={onClose}
                className="p-2 border-2 border-black hover:bg-black hover:text-white transition-colors shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none"
              >
                <X size={16} />
              </button>
            </div>

            {/* Notification List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {notifications.map((notif, idx) => (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`group relative p-5 border-2 border-black transition-all hover:translate-x-[-4px] hover:shadow-[4px_4px_0px_0px_#000] cursor-pointer ${
                    notif.urgent ? 'bg-[#FFD54F]/10' : 'bg-white'
                  }`}
                >
                  {/* "Ticket Tear" Dash */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-black/5 border-t-2 border-dashed border-black/20" />
                  
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[8px] font-black tracking-[0.3em] text-[#D32F2F] uppercase">
                      {notif.type}
                    </span>
                    <span className="text-[8px] font-black text-black/30">
                      {notif.time}
                    </span>
                  </div>

                  <h4 className="font-black text-sm tracking-tight uppercase group-hover:text-[#D32F2F] transition-colors">
                    {notif.title}
                  </h4>

                  {notif.urgent && (
                    <div className="mt-3 flex items-center gap-2">
                      <AlertTriangle size={12} className="text-[#D32F2F]" />
                      <span className="text-[8px] font-black uppercase text-[#D32F2F] animate-pulse">Action Required</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 border-t-4 border-black bg-[#F9F9F9]">
              <button className="w-full py-4 border-2 border-black bg-black text-white font-black text-[10px] tracking-[0.3em] uppercase hover:bg-[#D32F2F] transition-colors flex items-center justify-center gap-3">
                Clear All Logs <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
