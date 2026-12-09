"use client"

export default function OfflinePage() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      {/* EUT Logo */}
      <div className="mb-8 text-center leading-none">
        <span className="block text-6xl font-black tracking-tighter uppercase leading-none">
          <span className="text-[#FFD54F]">E</span>
          <span className="text-black mx-1">U</span>
          <span className="text-[#D32F2F]">T</span>
        </span>
        <span className="block text-[11px] font-black tracking-[0.3em] uppercase text-black/40 mt-1">
          CaterEase
        </span>
      </div>

      {/* Divider */}
      <div className="w-16 h-1 bg-[#D32F2F] mb-8" />

      {/* Message */}
      <div className="text-center max-w-xs">
        <h1 className="text-3xl font-[1000] uppercase italic tracking-tighter leading-tight mb-3">
          You&apos;re <span className="text-[#D32F2F]">Offline</span>
        </h1>
        <p className="text-sm font-semibold text-black/50 leading-relaxed">
          No internet connection detected. Please check your connection and try again.
        </p>
      </div>

      {/* Retry button */}
      <button
        onClick={() => window.location.reload()}
        className="mt-10 px-8 py-4 bg-black text-white font-black text-[11px] tracking-[0.2em] uppercase hover:bg-[#D32F2F] transition-all shadow-[6px_6px_0px_0px_#FFD54F] hover:shadow-none active:translate-x-1 active:translate-y-1"
      >
        Try Again
      </button>

      <p className="mt-6 text-[9px] font-black tracking-widest text-black/20 uppercase">
        Eat · Unwind · Tea
      </p>
    </main>
  )
}
