import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-9xl font-black text-black tracking-tighter">404</h1>
      <p className="text-2xl font-bold text-black/60 mt-4 mb-8">Page not found.</p>
      <Link
        href="/"
        className="px-10 py-4 bg-[#D32F2F] text-white font-black tracking-widest text-sm uppercase hover:bg-black transition-colors"
      >
        BACK TO HOME
      </Link>
    </div>
  )
}
