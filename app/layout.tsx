import "./globals.css"
import { Montserrat, Cormorant_Garamond } from "next/font/google"
import type { Metadata, Viewport } from 'next'
import PWAInstallPrompt from "@/components/eut/PWAInstallPrompt"
import ServiceWorkerRegister from "@/components/eut/ServiceWorkerRegister"
import ChatBot from "@/components/eut/ChatBot"

export const metadata: Metadata = {
  title: "EUT CaterEase",
  description: "Book your catering event online with EUT CaterEase — Eat, Unwind, Tea. Fast, convenient, and reliable catering reservations.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "EUT CaterEase",
    startupImage: "/eut/assets/eut-hero-bg.jpg",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: "EUT CaterEase",
    description: "Book your catering event online with EUT CaterEase — Eat, Unwind, Tea.",
    url: "https://eut-caterease.vercel.app",
    siteName: "EUT CaterEase",
    images: [
      {
        url: "/eut/assets/eut-hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "EUT CaterEase",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EUT CaterEase",
    description: "Book your catering event online with EUT CaterEase — Eat, Unwind, Tea.",
    images: ["/eut/assets/eut-hero-bg.jpg"],
  },
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: "/icons/icon-512x512.png" },
    ],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#D32F2F' },
    { media: '(prefers-color-scheme: dark)',  color: '#D32F2F' },
  ],
}

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${montserrat.className} ${montserrat.variable} ${cormorantGaramond.variable} antialiased bg-[#F7F3E9] overflow-x-hidden w-full selection:bg-[#C9A227]/30`}>
        {children}
        <ServiceWorkerRegister />
        <PWAInstallPrompt />
        <ChatBot />
      </body>
    </html>
  )
}
