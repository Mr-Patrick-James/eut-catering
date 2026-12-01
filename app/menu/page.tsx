"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import FloatingIngredients from '@/components/barkada/sections/FloatingIngredients'

const categories = ["All", "Signature Pizza"]

const fullMenu = [
  { id: 1, category: "Signature Pizza", name: "TRUFFLE MUSHROOM", price: "₱649", desc: "EARTHY BLACK TRUFFLE OIL, SHIITAKE, AND MOZZARELLA.", image: "/barkada/assets/pizza4.svg" },
  { id: 2, category: "Signature Pizza", name: "GARDEN FRESH", price: "₱489", desc: "BELL PEPPERS, RED ONIONS, OLIVES, AND MUSHROOMS.", image: "/barkada/assets/pizza1.svg" },
  { id: 5, category: "Signature Pizza", name: "CLASSIC MARGHERITA", price: "₱499", desc: "FRESH TOMATOES, MOZZARELLA, BASIL, AND EXTRA VIRGIN OLIVE OIL.", image: "/barkada/assets/pizza1.svg" },
  { id: 6, category: "Signature Pizza", name: "PEPPERONI FEAST", price: "₱549", desc: "DOUBLE PORTION OF PEPPERONI WITH OUR SIGNATURE MELTED CHEESE BLEND.", image: "/barkada/assets/pizza2.svg" },
  { id: 7, category: "Signature Pizza", name: "BARKADA SPECIAL", price: "₱599", desc: "A CROWD FAVORITE WITH GROUND BEEF, BELL PEPPERS, ONIONS, AND SPECIAL SAUCE.", image: "/barkada/assets/pizza3.svg" },
  { id: 8, category: "Signature Pizza", name: "QUATTRO FORMAGGI", price: "₱599", desc: "A RICH BLEND OF MOZZARELLA, PARMESAN, GORGONZOLA, AND CHEDDAR.", image: "/barkada/assets/pizza4.svg" },
]

export default function FullMenuPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredItems = activeCategory === "All" 
    ? fullMenu 
    : fullMenu.filter(item => item.category === activeCategory)

  return (
    <main className="min-h-screen bg-[#FDFDFD] pt-32 pb-32 relative overflow-hidden">
      <FloatingIngredients intensity="high" opacity={0.1} />
      {/* BACKGROUND TEXT DECO */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        <h2 className="text-[30rem] font-black text-black/[0.02] absolute -top-20 -left-20 leading-none uppercase italic">
          CRUST
        </h2>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* BACK BUTTON */}
        <Link href="/#the-menu" className="inline-flex items-center gap-2 text-black/60 hover:text-[#D32F2F] font-black text-[10px] tracking-widest uppercase mb-12 transition-colors group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Sections
        </Link>

        {/* TOP BAR / NAVIGATION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8 border-b-4 border-black pb-12">
          <div>
            <h1 className="text-6xl md:text-8xl font-[1000] text-black tracking-tighter uppercase leading-none">
              THE <span className="text-[#D32F2F]">FULL</span> <br/>LIST.
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 text-[10px] font-black tracking-widest uppercase transition-all border-2 border-black ${
                  activeCategory === cat 
                  ? "bg-black text-white shadow-none translate-x-1 translate-y-1" 
                  : "bg-white text-black shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* MENU GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative bg-white border-2 border-black p-8 hover:bg-[#F9F9F9] transition-colors"
              >
                {/* Category Label */}
                <span className="absolute top-4 left-4 text-[9px] font-[1000] text-black bg-[#FFD54F] px-3 py-1 uppercase tracking-widest border border-black shadow-[2px_2px_0px_0px_#000]">
                  {item.category}
                </span>

                <div className="relative h-48 w-full mb-8 flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/5 rounded-full scale-75 group-hover:scale-100 transition-transform duration-500" />
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    width={200} 
                    height={200} 
                    className="object-contain relative z-10 group-hover:rotate-12 transition-transform duration-500" 
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="text-2xl font-[1000] text-black tracking-tighter leading-none italic uppercase">
                      {item.name}
                    </h3>
                    <span className="text-xl font-[1000] text-[#D32F2F]">{item.price}</span>
                  </div>
                  
                  <p className="text-[11px] font-black text-black/70 uppercase leading-relaxed h-10 overflow-hidden">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </main>
  )
}
