"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, Download, Share, Plus } from "lucide-react"

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

type Platform = "android" | "ios" | "desktop" | null

function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return null
  const ua = navigator.userAgent
  if (/android/i.test(ua)) return "android"
  if (/iphone|ipad|ipod/i.test(ua)) return "ios"
  return "desktop"
}

function isInStandaloneMode(): boolean {
  if (typeof window === "undefined") return false
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in navigator && (navigator as { standalone?: boolean }).standalone === true)
  )
}

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [show, setShow]       = useState(false)
  const [platform, setPlatform] = useState<Platform>(null)
  const [showIOSGuide, setShowIOSGuide] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (isInStandaloneMode()) return

    // Only suppress if user explicitly dismissed within the last 3 days
    const dismissedAt = localStorage.getItem("pwa-dismissed-at")
    if (dismissedAt) {
      const diff = Date.now() - Number(dismissedAt)
      const threeDays = 3 * 24 * 60 * 60 * 1000
      if (diff < threeDays) return
    }

    setPlatform(detectPlatform())

    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      setTimeout(() => setShow(true), 3000)
    }

    window.addEventListener("beforeinstallprompt", handler)

    if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
      setTimeout(() => setShow(true), 3000)
    }

    return () => window.removeEventListener("beforeinstallprompt", handler)
  }, [])

  const handleInstall = async () => {
    if (platform === "ios") {
      setShowIOSGuide(true)
      return
    }
    if (!deferredPrompt) return
    await deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === "accepted") {
      setShow(false)
    }
    setDeferredPrompt(null)
  }

  const handleDismiss = () => {
    setShow(false)
    setDismissed(true)
    localStorage.setItem("pwa-dismissed-at", String(Date.now()))
  }

  if (dismissed || isInStandaloneMode()) return null

  return (
    <>
      {/* ── Install Banner ── */}
      <AnimatePresence>
        {show && !showIOSGuide && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-[500] p-4 md:p-6"
          >
            <div className="max-w-lg mx-auto bg-white border-4 border-black shadow-[8px_8px_0px_0px_#D32F2F]">
              {/* Top accent bar */}
              <div className="h-1.5 bg-[#D32F2F] w-full" />

              <div className="p-4 md:p-5 flex items-center gap-4">
                {/* App icon */}
                <div className="relative w-14 h-14 shrink-0 border-2 border-black overflow-hidden">
                  <Image
                    src="/icons/icon-96x96.png"
                    alt="EUT CaterEase"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p style={{ fontSize: '9px', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#D32F2F', lineHeight: 1, marginBottom: '4px' }}>
                    Install App
                  </p>
                  <p style={{ fontSize: '15px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 1.2, color: '#000000' }}>
                    EUT <span style={{ color: '#D32F2F' }}>CaterEase</span>
                  </p>
                  <p style={{ fontSize: '11px', color: '#666666', fontWeight: 600, marginTop: '3px', lineHeight: 1.3 }}>
                    {platform === "ios"
                      ? "Add to Home Screen for the best experience"
                      : "Install for faster access — works offline too"}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <button
                    onClick={handleInstall}
                    className="flex items-center gap-2 px-4 py-2.5 bg-black text-white text-[11px] font-black tracking-widest uppercase hover:bg-[#D32F2F] transition-all shadow-[3px_3px_0px_0px_#FFD54F] hover:shadow-none active:translate-x-0.5 active:translate-y-0.5"
                  >
                    {platform === "ios" ? (
                      <>
                        <Share size={13} />
                        <span>How To</span>
                      </>
                    ) : (
                      <>
                        <Download size={13} />
                        <span>Install</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleDismiss}
                    className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-black/40 hover:text-black transition-all"
                    aria-label="Dismiss"
                  >
                    <X size={12} />
                    <span>Not now</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── iOS Step-by-Step Guide ── */}
      <AnimatePresence>
        {showIOSGuide && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[600]"
              onClick={() => { setShowIOSGuide(false); handleDismiss() }}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 35 }}
              className="fixed bottom-0 left-0 right-0 z-[610] bg-white border-t-4 border-black"
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 bg-black/20 rounded-full" />
              </div>

              <div className="px-6 pb-10 pt-4 max-w-sm mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-[9px] font-black tracking-[0.3em] uppercase text-[#D32F2F]">iOS Install Guide</p>
                    <h3 className="text-xl font-[1000] uppercase tracking-tighter italic leading-none">Add to<br/>Home Screen</h3>
                  </div>
                  <button
                    onClick={() => { setShowIOSGuide(false); handleDismiss() }}
                    className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Steps */}
                <div className="space-y-4">
                  {[
                    {
                      step: "01",
                      icon: <Share size={20} className="text-[#D32F2F]" />,
                      title: "Tap the Share button",
                      desc: 'Hit the Share icon at the bottom of your Safari browser',
                    },
                    {
                      step: "02",
                      icon: <Plus size={20} className="text-[#D32F2F]" />,
                      title: 'Select "Add to Home Screen"',
                      desc: 'Scroll down in the share sheet and tap "Add to Home Screen"',
                    },
                    {
                      step: "03",
                      icon: (
                        <div className="relative w-5 h-5 border border-black overflow-hidden">
                          <Image src="/icons/icon-96x96.png" alt="" fill className="object-cover" />
                        </div>
                      ),
                      title: "Tap Add",
                      desc: 'Confirm by tapping "Add" — the app icon will appear on your home screen',
                    },
                  ].map((s) => (
                    <div key={s.step} className="flex items-start gap-4 p-4 border-2 border-black/10 hover:border-black/30 transition-all">
                      <div className="flex flex-col items-center gap-2 shrink-0">
                        <span className="text-[9px] font-black text-black/30 tracking-widest">{s.step}</span>
                        {s.icon}
                      </div>
                      <div>
                        <p className="text-xs font-black uppercase tracking-tight">{s.title}</p>
                        <p className="text-[10px] text-black/50 font-semibold mt-0.5 leading-snug">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Note */}
                <p className="mt-5 text-[9px] text-black/30 font-black uppercase tracking-widest text-center">
                  Safari browser required on iOS
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
