"use client"

export const dynamic = 'force-dynamic'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, Pizza, Users, FileEdit, Settings, 
  TrendingUp, LogOut, Bell, Search, Filter, Check, X, User 
} from 'lucide-react'

import Sidebar from '@/components/admin/Sidebar'
import NotificationPanel, { notifications } from '@/components/admin/NotificationPanel'
import ProfileView from '@/components/admin/ProfileView'
import AnalyticsView from '@/components/admin/AnalyticsView'
import FranchiseView from '@/components/admin/FranchiseView'
import MenuOrganizer from '@/components/admin/MenuOrganizer'
import PartnerListView from '@/components/admin/PartnerListView'
import BranchRegistryView from '@/components/admin/BranchRegistryView'
import AuditHubView from '@/components/admin/AuditHubView'
import BroadcastView from '@/components/admin/BroadcastView'
import BranchPerformanceView from '@/components/admin/BranchPerformanceView'
import OperationalOrderBoardView from '@/components/admin/OperationalOrderBoardView'

export default function CoreLuxDashboard() {
  const [activeTab, setActiveTab] = useState('Global Analytics')
  const [isNotifOpen, setIsNotifOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-[#FDFDFD] text-black font-sans selection:bg-[#FFD54F]">
      {/* TEXTURE OVERLAY (Iconic Barkada Feel) */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.02] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* --- SIDEBAR --- */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 flex flex-col relative">
        
        {/* TOP BAR */}
        <header className="h-20 bg-white border-b-2 border-black flex items-center justify-between px-8 relative z-10">
          <h2 className="text-2xl font-[1000] tracking-tighter uppercase italic">{activeTab}</h2>
          
          <div className="flex items-center gap-5">
            <div className="relative group">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/20" size={16} />
               <input 
                type="text" 
                placeholder="SEARCH SYSTEM..." 
                className="bg-[#F9F9F9] border-2 border-black/5 p-2 pl-10 text-[10px] font-black tracking-widest focus:border-black focus:outline-none w-48 transition-all"
               />
            </div>
            <button 
              onClick={() => setIsNotifOpen(true)}
              className="p-2 border-2 border-black hover:bg-[#FFD54F] transition-colors relative"
            >
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D32F2F] text-white text-[8px] flex items-center justify-center font-black">
                {notifications.length}
              </span>
            </button>
            <div 
              onClick={() => setActiveTab('Admin Profile')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="flex flex-col items-end hidden md:flex">
                <span className="text-[10px] font-[1000] tracking-tighter uppercase italic leading-none">Admin Name</span>
                <span className="text-[7px] font-black tracking-widest text-[#D32F2F] uppercase">Chief Operator</span>
              </div>
              <div className="w-10 h-10 bg-[#FFD54F] border-2 border-black flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform shadow-[2px_2px_0px_0px_#000] active:shadow-none">
                 <User size={18} strokeWidth={2.5} />
              </div>
            </div>
          </div>
        </header>

        {/* CONTENT AREA */}
        <div className="p-8 flex-1 overflow-y-auto bg-[#FDFDFD]">
          <AnimatePresence mode="wait">
            {activeTab === 'Global Analytics' && <AnalyticsView key="analytics" />}
            {activeTab === 'Menu Organizer' && <MenuOrganizer key="menu" />}
            {activeTab === 'Franchise Apps' && <FranchiseView key="franchise" />}
            {activeTab === 'Partner List' && <PartnerListView key="partners" />}
            {activeTab === 'Branch Registry' && <BranchRegistryView key="branches" />}
            {activeTab === 'Branch Performance' && <BranchPerformanceView key="performance" />}
            {activeTab === 'Operational Board' && <OperationalOrderBoardView key="orders" />}
            {activeTab === 'Audit Hub' && <AuditHubView key="audits" />}
            {activeTab === 'System Broadcast' && <BroadcastView key="broadcast" />}
            {activeTab === 'Admin Profile' && <ProfileView key="profile" />}
          </AnimatePresence>
        </div>

        {/* GHOST DECOR (Subtle Brand Identity) */}
        <div className="absolute -bottom-10 -right-10 pointer-events-none opacity-[0.03] rotate-12">
          <Image src="/barkada/assets/pepperoni.svg" alt="" width={300} height={300} />
        </div>

        {/* NOTIFICATION PANEL */}
        <NotificationPanel isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
      </main>
    </div>
  )
}

