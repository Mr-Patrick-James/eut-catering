"use client"

import { useEffect } from "react"

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/" })
        .then((reg) => {
          console.log("[EUT PWA] Service worker registered:", reg.scope)
        })
        .catch((err) => {
          console.error("[EUT PWA] Service worker registration failed:", err)
        })
    }
  }, [])

  return null
}
