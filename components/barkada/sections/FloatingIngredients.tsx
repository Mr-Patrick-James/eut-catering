"use client"

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface FloatingIngredientsProps {
  className?: string
  intensity?: 'low' | 'medium' | 'high'
  showOnMobile?: boolean
  opacity?: number
}

export default function FloatingIngredients({ 
  className = "", 
  intensity = 'high',
  showOnMobile = true,
  opacity = 0.2
}: FloatingIngredientsProps) {
  
  // Decide which ingredients to show based on intensity
  const showPineapple = intensity !== 'low'
  const showCilantro = intensity === 'high'

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none z-10 ${!showOnMobile ? 'hidden md:block' : ''} ${className}`}>
      
      {/* Fork 1 */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 15, 0],
          rotate: [-15, 10, -15]
        }}
        transition={{
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          x: { duration: 8, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 10, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute top-[15%] right-[15%] w-10 h-10 md:w-32 md:h-32"
        style={{ opacity }}
      >
        <Image src="/eut/assets/fork.svg" alt="Fork" fill className="object-contain" />
      </motion.div>

      {/* Fork 2 */}
      {intensity !== 'low' && (
        <motion.div
          animate={{
            y: [0, 30, 0],
            x: [0, -25, 0],
            rotate: [45, 20, 45]
          }}
          transition={{
            y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            x: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 9, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-[60%] right-[55%] w-10 h-10 md:w-24 md:h-24 scale-x-[-1]"
          style={{ opacity }}
        >
          <Image src="/eut/assets/fork.svg" alt="Fork" fill className="object-contain" />
        </motion.div>
      )}

      {/* Spoon 1 */}
      <motion.div
        animate={{
          y: [0, 50, 0],
          x: [0, -25, 0],
          rotate: [10, -15, 10]
        }}
        transition={{
          y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
          x: { duration: 9, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 12, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute top-[40%] right-[20%] w-10 h-10 md:w-28 md:h-28"
        style={{ opacity }}
      >
        <Image src="/eut/assets/spoon.svg" alt="Spoon" fill className="object-contain" />
      </motion.div>

      {/* Spoon 2 */}
      {intensity === 'high' && (
        <motion.div
          animate={{
            y: [0, -20, 0],
            x: [0, 20, 0],
            rotate: [-30, 5, -30]
          }}
          transition={{
            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
            x: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 8.5, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-[80%] right-[25%] w-8 h-8 md:w-20 md:h-20 scale-x-[-1]"
          style={{ opacity }}
        >
          <Image src="/eut/assets/spoon.svg" alt="Spoon" fill className="object-contain" />
        </motion.div>
      )}

      {/* Cloche 1 */}
      {showPineapple && (
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 30, 0],
            rotate: [30, 50, 30]
          }}
          transition={{
            y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            x: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 9, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-[65%] right-[10%] w-8 h-8 md:w-24 md:h-24"
          style={{ opacity }}
        >
          <Image src="/eut/assets/cloche.svg" alt="Cloche" fill className="object-contain" />
        </motion.div>
      )}

      {/* Cloche 2 */}
      {intensity === 'high' && (
        <motion.div
          animate={{
            y: [0, 40, 0],
            x: [0, -15, 0],
            rotate: [-15, 10, -15]
          }}
          transition={{
            y: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
            x: { duration: 8.5, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 11, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-[20%] right-[45%] w-8 h-8 md:w-18 md:h-18 scale-x-[-1]"
          style={{ opacity }}
        >
          <Image src="/eut/assets/cloche.svg" alt="Cloche" fill className="object-contain" />
        </motion.div>
      )}

      {/* Leaf 1 */}
      {showCilantro && (
        <motion.div
          animate={{
            y: [0, 25, 0],
            x: [0, -15, 0],
            rotate: [-45, -20, -45]
          }}
          transition={{
            y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            x: { duration: 10, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 14, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-[25%] right-[55%] w-10 h-10 md:w-30 md:h-30"
          style={{ opacity }}
        >
          <Image src="/eut/assets/leaf.svg" alt="Leaf" fill className="object-contain" />
        </motion.div>
      )}

      {/* Leaf 2 */}
      {intensity === 'high' && (
        <motion.div
          animate={{
            y: [0, -45, 0],
            x: [0, 20, 0],
            rotate: [60, 85, 60]
          }}
          transition={{
            y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
            x: { duration: 11, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 16, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-[50%] right-[10%] w-6 h-6 md:w-16 md:h-16 scale-x-[-1]"
          style={{ opacity }}
        >
          <Image src="/eut/assets/leaf.svg" alt="Leaf" fill className="object-contain" />
        </motion.div>
      )}

    </div>
  )
}
