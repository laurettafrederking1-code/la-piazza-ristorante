import type { Metadata } from 'next'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import ContactForm from '@/app/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us | La Piazza Ristorante',
  description:
    'Get in touch with La Piazza Ristorante in downtown London, Ontario. Call us, email us, or send a message. We\'d love to hear from you.',
}

const HOURS = [
  { day: 'Monday – Friday', lunch: '11:30 – 14:30', dinner: '17:30 – 22:00' },
  { day: 'Saturday', lunch: '12:00 – 15:00', dinner: '17:00 – 22:30' },
  { day: 'Sunday', lunch: 'Closed', dinner: '17:00 – 21:00' },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div
        className="pt-32 pb-16 px-4 text-center"
        style={{ background: 'linear-gradient(160deg, #0d2318 0%, #3A6B4A 65%, #FDFAF4 100%)' }}
      >
        <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-4">
          Contattaci
        </p>
        <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white">
          Get in Touch
        </h1>
        <p className="mt-3 font-lato text-white/70 text-lg">
          We&apos;d love to hear from you.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Left: contact info */}
          <div>
            <h2 className="font-playfair text-3xl font-bold text-text-dark mb-8">Contact Information</h2>

            {/* Address */}
            <div className="flex gap-4 mb-6">
              <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary-green" />
              </div>
              <div>
                <p className="font-lato font-semibold text-text-dark text-sm mb-1">Address</p>
                <p className="font-lato text-text-muted text-sm leading-relaxed">
                  123 Richmond Street<br />
                  London, Ontario, N6A 1H1<br />
                  Canada
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4 mb-6">
              <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary-green" />
              </div>
              <div>
                <p className="font-lato font-semibold text-text-dark text-sm mb-1">Phone</p>
                <a href="tel:+15195550192" className="font-lato text-text-muted text-sm hover:text-primary-green transition-colors">
                  (519) 555-0192
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4 mb-10">
              <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary-green" />
              </div>
              <div>
                <p className="font-lato font-semibold text-text-dark text-sm mb-1">Email</p>
                <a href="mailto:info@lapiazzaristorante.ca" className="font-lato text-text-muted text-sm hover:text-primary-green transition-colors">
                  info@lapiazzaristorante.ca
                </a>
              </div>
            </div>

            {/* Hours table */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-primary-green" />
                <h3 className="font-playfair text-xl font-bold text-text-dark">Opening Hours</h3>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-primary-green/5 border-b border-gray-100">
                    <tr>
                      <th className="font-lato font-semibold text-text-muted text-xs px-5 py-3 text-left">Day</th>
                      <th className="font-lato font-semibold text-text-muted text-xs px-5 py-3 text-center">Lunch</th>
                      <th className="font-lato font-semibold text-text-muted text-xs px-5 py-3 text-center">Dinner</th>
                    </tr>
                  </thead>
                  <tbody>
                    {HOURS.map((row, i) => (
                      <tr key={row.day} className={i < HOURS.length - 1 ? 'border-b border-gray-50' : ''}>
                        <td className="font-lato font-semibold text-text-dark px-5 py-3 text-sm">{row.day}</td>
                        <td className="font-lato text-text-muted px-5 py-3 text-center text-sm">{row.lunch}</td>
                        <td className="font-lato text-text-muted px-5 py-3 text-center text-sm">{row.dinner}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right: contact form */}
          <div>
            <h2 className="font-playfair text-3xl font-bold text-text-dark mb-8">Send a Message</h2>
            <ContactForm />
          </div>
        </div>

        {/* Map */}
        <div className="mt-16">
          <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2919.9!2d-81.2497!3d42.9849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882ef14b4a7a9f1b%3A0x1c8b3fca2f4f3d!2sRichmond%20St%2C%20London%2C%20ON!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="La Piazza Ristorante on the map — London, Ontario"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
