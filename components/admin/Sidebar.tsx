"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Users, Settings,
  LogOut, ChevronLeft, ChevronRight, Radio,
  BarChart3, CalendarCheck, Package, ClipboardList, UtensilsCrossed, Bell
} from 'lucide-react'

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  onLogout?: () => void
}

export default function Sidebar({ activeTab, setActiveTab, onLogout }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const sections = [
    {
      title: 'Overview',
      items: [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'Calendar', icon: CalendarCheck },
      ]
    },
    {
      title: 'Reservations',
      items: [
        { name: 'Reservations', icon: ClipboardList },
        { name: 'Clients', icon: Users },
      ]
    },
    {
      title: 'Catering Setup',
      items: [
        { name: 'Packages', icon: Package },
        { name: 'Menu & Pricing', icon: UtensilsCrossed },
      ]
    },
    {
      title: 'System',
      items: [
        { name: 'Reports', icon: BarChart3 },
        { name: 'Broadcast', icon: Radio },
        { name: 'Settings', icon: Settings },
      ]
    }
  ]

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="relative bg-white border-r-2 border-black flex flex-col z-50 h-screen"
    >
      {/* Collapse toggle */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-10 -right-3.5 w-7 h-7 bg-[#FFD54F] border-2 border-black flex items-center justify-center z-[70] hover:bg-black hover:text-white transition-colors shadow-[2px_2px_0px_0px_#000] active:shadow-none"
      >
        {isCollapsed ? <ChevronRight size={14} strokeWidth={3} /> : <ChevronLeft size={14} strokeWidth={3} />}
      </button>

      {/* Header */}
      <div className="p-6 border-b-2 border-black bg-[#F9F9F9] h-20 flex items-center overflow-hidden">
        <div className="flex items-center gap-3 min-w-max">
          <div className="flex-shrink-0 leading-none">
            <span className="text-2xl font-black tracking-tight">
              <span className="text-[#FFD54F]">E</span>
              <span className="text-black">U</span>
              <span className="text-[#D32F2F]">T</span>
            </span>
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex flex-col"
              >
                <h1 className="font-[1000] text-sm tracking-tighter uppercase leading-none whitespace-nowrap">
                  EUT CATEREASE
                </h1>
                <span className="text-[9px] font-black tracking-[0.15em] text-[#D32F2F] uppercase">
                  ADMIN PANEL
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-5 mt-4 overflow-y-auto overflow-x-hidden">
        {sections.map((section) => (
          <div key={section.title} className="space-y-1">
            {!isCollapsed && (
              <h3 className="px-4 text-[8px] font-black tracking-[0.3em] text-black/30 uppercase mb-2">
                {section.title}
              </h3>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = activeTab === item.name
                return (
                  <button
                    key={item.name}
                    onClick={() => setActiveTab(item.name)}
                    title={isCollapsed ? item.name : ''}
                    className={`group w-full flex items-center transition-all border-2 relative ${
                      isCollapsed ? 'justify-center h-12' : 'gap-3 px-4 py-3'
                    } ${
                      isActive
                        ? 'bg-[#D32F2F] text-white border-black shadow-[-4px_4px_0px_0px_#000] translate-x-1 -translate-y-1'
                        : 'text-black/40 border-transparent hover:text-black hover:bg-slate-50'
                    }`}
                  >
                    <item.icon size={16} className={`flex-shrink-0 ${isActive ? 'text-white' : 'group-hover:text-[#D32F2F]'}`} />
                    {!isCollapsed && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-black text-[10px] tracking-[0.2em] uppercase whitespace-nowrap"
                      >
                        {item.name}
                      </motion.span>
                    )}
                    {isCollapsed && (
                      <div className="absolute left-full ml-4 px-3 py-1 bg-black text-white text-[8px] font-black tracking-widest uppercase opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[100]">
                        {item.name}
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
            {!isCollapsed && <div className="h-[1px] bg-black/5 mx-4 mt-3" />}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t-2 border-black bg-[#F9F9F9] overflow-hidden">
        <button
          onClick={onLogout}
          className={`group w-full flex items-center text-black/40 hover:text-[#D32F2F] font-black tracking-[0.2em] uppercase transition-colors ${
            isCollapsed ? 'justify-center h-10' : 'gap-3 px-4 py-3 text-[10px]'
          }`}
        >
          <LogOut size={16} className="flex-shrink-0" />
          {!isCollapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>LOGOUT</motion.span>}
        </button>
      </div>
    </motion.aside>
  )
}
