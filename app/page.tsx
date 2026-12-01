export const dynamic = 'force-dynamic'

import BarkadaHero from '@/components/barkada/sections/BarkadaHero'
import BarkadaWhoAreWe from '@/components/barkada/sections/BarkadaWhoAreWe'
import BarkadaWhatWeOffer from '@/components/barkada/sections/BarkadaWhatWeOffer'
import BarkadaFranchiseKit from '@/components/barkada/sections/BarkadaFranchiseKit'
import BarkadaFranchise from '@/components/barkada/sections/BarkadaFranchise'
import BarkadaCommunity from '@/components/barkada/sections/BarkadaCommunity'
import BarkadaMenu from '@/components/barkada/sections/BarkadaMenu'
import BarkadaLocation from '@/components/barkada/sections/BarkadaLocation'

export const metadata = {
  title: 'EUT CaterEase | Catering Reservation System',
  description: 'Book your catering event online with EUT CaterEase — Eat, Unwind, Tea. Fast, convenient, and reliable catering reservations.',
}

export default function EUTPage() {
  return (
    <main className="min-h-screen bg-white">
      <BarkadaHero />
      <BarkadaWhoAreWe />
      <BarkadaWhatWeOffer />
      <BarkadaFranchiseKit />
      <BarkadaMenu />
      <BarkadaFranchise />
      <BarkadaCommunity />
      <BarkadaLocation />
    </main>
  )
}
