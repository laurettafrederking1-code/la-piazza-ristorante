import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-text-dark text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p className="font-playfair text-3xl font-bold text-accent-gold mb-3">La Piazza</p>
            <p className="text-white/60 text-sm leading-relaxed">
              Autentica cucina italiana nel cuore di Londra, Ontario.<br />
              Authentic Italian cuisine in the heart of London, Ontario.
            </p>
            <p className="mt-4 text-white/40 text-xs italic font-playfair">
              &ldquo;A tavola non si invecchia.&rdquo;
            </p>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-playfair text-lg font-semibold text-accent-gold mb-4">Hours / Orari</h3>
            <table className="text-sm text-white/70 w-full">
              <tbody>
                <tr>
                  <td className="pr-4 py-1 font-semibold text-white/90">Mon – Fri</td>
                  <td className="text-white/60">Lunch 11:30 – 14:30</td>
                </tr>
                <tr>
                  <td></td>
                  <td className="text-white/60 pb-2">Dinner 17:30 – 22:00</td>
                </tr>
                <tr>
                  <td className="pr-4 py-1 font-semibold text-white/90">Saturday</td>
                  <td className="text-white/60">12:00 – 15:00</td>
                </tr>
                <tr>
                  <td></td>
                  <td className="text-white/60 pb-2">17:00 – 22:30</td>
                </tr>
                <tr>
                  <td className="pr-4 py-1 font-semibold text-white/90">Sunday</td>
                  <td className="text-white/60">Lunch Closed</td>
                </tr>
                <tr>
                  <td></td>
                  <td className="text-white/60">Dinner 17:00 – 21:00</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-playfair text-lg font-semibold text-accent-gold mb-4">Find Us / Trovaci</h3>
            <address className="not-italic text-sm text-white/70 leading-relaxed">
              <p className="text-white/90 font-semibold">123 Richmond Street</p>
              <p>London, Ontario</p>
              <p className="mb-3">N6A 1H1, Canada</p>
              <p>
                <a href="tel:+15195550192" className="hover:text-accent-gold transition-colors">
                  (519) 555-0192
                </a>
              </p>
              <p>
                <a href="mailto:info@lapiazzaristorante.ca" className="hover:text-accent-gold transition-colors">
                  info@lapiazzaristorante.ca
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>&copy; {new Date().getFullYear()} La Piazza Ristorante. All rights reserved.</p>
          <nav className="flex gap-6">
            {['Home', 'Menu', 'About', 'Reservations', 'Contact'].map((label) => (
              <Link
                key={label}
                href={label === 'Home' ? '/' : `/${label.toLowerCase()}`}
                className="hover:text-white/60 transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
