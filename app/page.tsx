export const dynamic = 'force-dynamic'

import BarkadaHero from '@/components/eut/sections/BarkadaHero'
import BarkadaWhoAreWe from '@/components/eut/sections/BarkadaWhoAreWe'
import BarkadaWhatWeOffer from '@/components/eut/sections/BarkadaWhatWeOffer'
import BarkadaFranchiseKit from '@/components/eut/sections/BarkadaFranchiseKit'
import BarkadaFranchise from '@/components/eut/sections/BarkadaFranchise'
import BarkadaCommunity from '@/components/eut/sections/BarkadaCommunity'
import BarkadaLocation from '@/components/eut/sections/BarkadaLocation'
import BarkadaFooter from '@/components/eut/sections/BarkadaFooter'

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
      <BarkadaFranchise />
      <BarkadaCommunity />
      <BarkadaLocation />
      <BarkadaFooter />
    </main>
  )
}

