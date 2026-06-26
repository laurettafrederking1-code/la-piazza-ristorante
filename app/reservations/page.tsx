import type { Metadata } from 'next'
import ReservationSection from '@/app/components/ReservationSection'

export const metadata: Metadata = {
  title: 'Reservations | La Piazza Ristorante',
  description:
    'Book your table at La Piazza Ristorante in London, Ontario. Use promo code PIAZZA10 for 10% off when you book 48+ hours in advance.',
}

export default function ReservationsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div
        className="pt-32 pb-16 px-4 text-center"
        style={{ background: 'linear-gradient(160deg, #0d2318 0%, #3A6B4A 65%, #FDFAF4 100%)' }}
      >
        <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-4">
          Prenota un Tavolo
        </p>
        <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white">
          Reserve Your Table
        </h1>
        <p className="mt-3 font-lato text-white/70 text-lg max-w-lg mx-auto leading-relaxed">
          Use promo code{' '}
          <span className="font-mono font-bold text-accent-gold">PIAZZA10</span>{' '}
          to save 10% when you book 48+ hours in advance.
        </p>
      </div>

      <ReservationSection />
    </div>
  )
}
