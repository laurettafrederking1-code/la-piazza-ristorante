import type { Metadata } from 'next'
import MenuTabs from '@/app/components/MenuTabs'

export const metadata: Metadata = {
  title: 'Our Menu | La Piazza Ristorante',
  description:
    'Explore our full lunch and dinner menus — handmade pasta, fresh antipasti, wood-fired dishes, authentic dolci, and fine Italian wines. All dishes prepared fresh daily.',
}

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Page hero */}
      <div
        className="pt-32 pb-16 px-4 text-center"
        style={{
          background: 'linear-gradient(160deg, #0d2318 0%, #3A6B4A 60%, #FDFAF4 100%)',
        }}
      >
        <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-4">
          La Nostra Cucina
        </p>
        <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white">
          Il Nostro Menu
        </h1>
        <p className="mt-3 font-lato text-white/70 text-lg">Our Menu</p>
      </div>

      {/* Tab content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <MenuTabs />

        {/* Dietary note */}
        <div className="mt-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 text-sm">
          <p className="font-playfair text-lg font-semibold text-text-dark mb-2">
            Nota Dietetica / Dietary Notes
          </p>
          <p className="font-lato text-text-muted leading-relaxed">
            <span className="font-bold text-green-700">GF</span> = Gluten-Free available on request &nbsp;|&nbsp;{' '}
            <span className="font-bold text-emerald-700">V</span> = Vegetarian &nbsp;|&nbsp;{' '}
            <span className="font-bold text-teal-700">VG</span> = Vegan
          </p>
          <p className="font-lato text-text-muted mt-2 leading-relaxed">
            Please inform your server of any allergies before ordering. Dishes may contain tree nuts, dairy, gluten, and shellfish.
            Tutti i nostri piatti sono preparati con ingredienti freschi ogni giorno. / All our dishes are prepared fresh daily.
          </p>
        </div>
      </div>
    </div>
  )
}
