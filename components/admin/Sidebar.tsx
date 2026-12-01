"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, Pizza, Users, FileEdit, Settings, 
  LogOut, ChevronLeft, ChevronRight, Map, ShieldCheck, Radio,
  BarChart3, Monitor
} from 'lucide-react'

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const sections = [
    {
      title: 'Strategic Hub',
      items: [
        { name: 'Global Analytics', icon: LayoutDashboard },
        { name: 'Franchise Apps', icon: FileEdit },
      ]
    },
    {
      title: 'Asset Repository',
      items: [
        { name: 'Menu Organizer', icon: Pizza },
        { name: 'Partner List', icon: Users },
        { name: 'Branch Registry', icon: Map },
      ]
    },
    {
      title: 'Operational Control',
      items: [
        { name: 'Audit Hub', icon: ShieldCheck },
        { name: 'System Broadcast', icon: Radio },
        { name: 'Branch Performance', icon: BarChart3 },
        { name: 'Operational Board', icon: Monitor },
      ]
    }
  ]

  return (
    <motion.aside 
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative bg-white border-r-2 border-black flex flex-col z-50 h-screen"
    >
      {/* --- COLLAPSE TOGGLE --- */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-10 -right-3.5 w-7 h-7 bg-[#FFD54F] border-2 border-black flex items-center justify-center z-[70] hover:bg-black hover:text-white transition-colors shadow-[2px_2px_0px_0px_#000] active:shadow-none active:translate-x-[1px] active:translate-y-[1px]"
      >
        {isCollapsed ? <ChevronRight size={14} strokeWidth={3} /> : <ChevronLeft size={14} strokeWidth={3} />}
      </button>

      {/* --- HEADER --- */}
      <div className="p-6 border-b-2 border-black bg-[#F9F9F9] h-20 flex items-center overflow-hidden">
        <div className="flex items-center gap-3 min-w-max">
          <div className="relative w-10 h-10 flex-shrink-0 transform -rotate-6">
            <Image src="/shared/logos/barkadalogo.svg" alt="Logo" fill className="object-contain" />
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex flex-col"
              >
                <h1 className="font-[1000] text-lg tracking-tighter uppercase leading-[0.9] whitespace-nowrap">
                  BARKADA
                </h1>
                <span className="text-[10px] font-black tracking-[0.15em] text-[#D32F2F] uppercase">
                  GLOBAL ADMIN
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* --- NAVIGATION --- */}
      <nav className="flex-1 p-4 space-y-6 mt-4 overflow-y-auto overflow-x-hidden">
        {sections.map((section) => (
          <div key={section.title} className="space-y-2">
            {!isCollapsed && (
              <h3 className="px-4 text-[8px] font-black tracking-[0.3em] text-black/30 uppercase mb-3">
                {section.title}
              </h3>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = activeTab === item.name;
                return (
                  <button
                    key={item.name}
                    onClick={() => setActiveTab(item.name)}
                    title={isCollapsed ? item.name : ""}
                    className={`group w-full flex items-center transition-all border-2 relative ${
                      isCollapsed ? "justify-center h-12" : "gap-3 px-4 py-3"
                    } ${
                      isActive 
                      ? 'bg-[#D32F2F] text-white border-black shadow-[-4px_4px_0px_0px_#000] translate-x-1 -translate-y-1' 
                      : 'text-black/40 border-transparent hover:text-black hover:bg-slate-50'
                    }`}
                  >
                    <item.icon size={16} className={`flex-shrink-0 ${isActive ? "text-white" : "group-hover:text-[#D32F2F]"}`} />
                    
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
            {!isCollapsed && <div className="h-[1px] bg-black/5 mx-4 mt-4" />}
          </div>
        ))}
      </nav>

      {/* --- FOOTER --- */}
      <div className="p-4 border-t-2 border-black bg-[#F9F9F9] overflow-hidden">
        <button className={`group w-full flex items-center text-black/40 hover:text-[#D32F2F] font-black tracking-[0.2em] uppercase transition-colors ${
          isCollapsed ? "justify-center h-10" : "gap-3 px-4 py-3 text-[10px]"
        }`}>
          <LogOut size={16} className="flex-shrink-0" />
          {!isCollapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>LOGOUT</motion.span>}
        </button>
      </div>
    </motion.aside>
  )
}