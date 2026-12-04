"use client"

import React, { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Bell, AlertTriangle, CheckCircle, Clock, XCircle, RefreshCw } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export interface Notification {
  id: string
  type: 'reservation' | 'system'
  title: string
  subtitle: string
  time: string
  urgent: boolean
  status: string
}

// Format relative time
function relativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins  = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days  = Math.floor(diff / 86400000)
  if (mins < 1)   return 'Just now'
  if (mins < 60)  return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

const statusIcon: Record<string, React.ReactNode> = {
  Pending:   <Clock size={12} className="text-black" />,
  Confirmed: <CheckCircle size={12} className="text-green-600" />,
  Cancelled: <XCircle size={12} className="text-[#D32F2F]" />,
  Completed: <CheckCircle size={12} className="text-black" />,
}

const statusBg: Record<string, string> = {
  Pending:   'bg-[#FFD54F]/20 border-[#FFD54F]',
  Confirmed: 'bg-green-50 border-green-200',
  Cancelled: 'bg-red-50 border-red-200',
  Completed: 'bg-black/5 border-black/10',
}

export default function NotificationPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading]             = useState(false)
  const [unreadCount, setUnreadCount]     = useState(0)

  const fetchNotifications = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase
      .from('reservations')
      .select('id, full_name, package_name, event_type, status, created_at, updated_at')
      .order('created_at', { ascending: false })
      .limit(30)

    if (data) {
      const notifs: Notification[] = data.map(r => ({
        id:       r.id,
        type:     'reservation' as const,
        title:    `${r.full_name} — ${r.package_name}`,
        subtitle: `${r.event_type} · ${r.status}`,
        time:     relativeTime(r.updated_at ?? r.created_at),
        urgent:   r.status === 'Pending',
        status:   r.status,
      }))
      setNotifications(notifs)
      setUnreadCount(notifs.filter(n => n.urgent).length)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (isOpen) fetchNotifications()
  }, [isOpen, fetchNotifications])

  // Real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel('reservations-notif')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reservations' }, () => {
        fetchNotifications()
      })
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [fetchNotifications])

  return (
    <>
      {/* Unread badge helper — exported so header can use it */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[110]" />

            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full md:w-[400px] bg-white border-l-4 border-black z-[120] flex flex-col shadow-[-10px_0px_30px_rgba(0,0,0,0.1)]">

              {/* Header */}
              <div className="p-6 border-b-4 border-black bg-[#F9F9F9] flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Bell size={18} className="text-[#D32F2F]" />
                  <div>
                    <h3 className="font-[1000] text-lg tracking-tighter uppercase italic leading-none">Notifications</h3>
                    <p className="text-[9px] font-black uppercase tracking-widest text-black/40 mt-0.5">
                      {unreadCount > 0 ? `${unreadCount} pending action${unreadCount > 1 ? 's' : ''}` : 'All caught up'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={fetchNotifications} disabled={loading}
                    className="p-2 border-2 border-black hover:bg-black hover:text-white transition-colors disabled:opacity-40">
                    <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                  </button>
                  <button onClick={onClose}
                    className="p-2 border-2 border-black hover:bg-black hover:text-white transition-colors shadow-[3px_3px_0px_0px_#000] active:shadow-none">
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {loading ? (
                  <div className="flex justify-center py-16">
                    <div className="w-7 h-7 border-4 border-black border-t-[#D32F2F] rounded-full animate-spin" />
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center gap-3">
                    <Bell size={32} className="text-black/10" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-black/30">No notifications yet</p>
                  </div>
                ) : (
                  notifications.map((notif, idx) => (
                    <motion.div key={notif.id}
                      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className={`group relative p-4 border-2 transition-all cursor-pointer hover:shadow-[3px_3px_0px_0px_#000] hover:-translate-x-0.5 ${statusBg[notif.status] ?? 'bg-white border-black/10'}`}>

                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-1.5">
                          {statusIcon[notif.status]}
                          <span className="text-[8px] font-black tracking-[0.25em] text-black/40 uppercase">{notif.status}</span>
                        </div>
                        <span className="text-[8px] font-black text-black/30 shrink-0">{notif.time}</span>
                      </div>

                      <p className="font-[800] text-xs tracking-tight uppercase leading-snug group-hover:text-[#D32F2F] transition-colors">
                        {notif.title}
                      </p>
                      <p className="text-[10px] text-black/40 font-semibold mt-0.5">{notif.subtitle}</p>

                      {notif.urgent && (
                        <div className="mt-2 flex items-center gap-1.5">
                          <AlertTriangle size={10} className="text-[#D32F2F]" />
                          <span className="text-[8px] font-black uppercase text-[#D32F2F] animate-pulse tracking-widest">Needs Review</span>
                        </div>
                      )}
                    </motion.div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="p-5 border-t-4 border-black bg-[#F9F9F9]">
                <div className="flex items-center justify-between">
                  <p className="text-[9px] font-black uppercase tracking-widest text-black/40">
                    {notifications.length} total reservation{notifications.length !== 1 ? 's' : ''}
                  </p>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-[#FFD54F] border-2 border-black text-[8px] font-black uppercase">
                      {notifications.filter(n => n.status === 'Pending').length} pending
                    </span>
                    <span className="px-2 py-1 bg-green-100 border-2 border-black text-[8px] font-black uppercase">
                      {notifications.filter(n => n.status === 'Confirmed').length} confirmed
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

// Export live unread count hook for the header bell badge
export function useNotifCount() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const fetch = async () => {
      const { count: c } = await supabase
        .from('reservations')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'Pending')
      setCount(c ?? 0)
    }
    fetch()
    const channel = supabase
      .channel('notif-count')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reservations' }, fetch)
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [])
  return count
}
