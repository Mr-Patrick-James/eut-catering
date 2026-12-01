'use client'

import Link from 'next/link'

export default function Error() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-9xl font-black text-black tracking-tighter">500</h1>
      <p className="text-2xl font-bold text-black/60 mt-4 mb-8">Something went wrong.</p>
      <Link
        href="/"
        className="px-10 py-4 bg-[#D32F2F] text-white font-black tracking-widest text-sm uppercase hover:bg-black transition-colors"
      >
        BACK TO HOME
      </Link>
    </div>
  )
}
