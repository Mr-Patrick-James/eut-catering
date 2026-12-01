import "./globals.css"
import { Montserrat, Cormorant_Garamond } from "next/font/google"
import type { Metadata, Viewport } from 'next'

export const metadata: Metadata = {
  title: "EUT CaterEase",
  description: "Book your catering event online with EUT CaterEase — Eat, Unwind, Tea. Fast, convenient, and reliable catering reservations.",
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
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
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
      </body>
    </html>
  )
}
