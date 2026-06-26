'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { fadeUpVariants, SCROLL_VIEWPORT } from '@/app/lib/animations'

interface FormState {
  firstName: string
  lastName: string
  email: string
  phone: string
  date: string
  time: string
  partySize: string
  specialRequests: string
  promoCode: string
}

const INITIAL: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  partySize: '',
  specialRequests: '',
  promoCode: 'PIAZZA10',
}

const inputClass =
  'w-full font-lato text-sm border border-gray-200 rounded-lg px-4 py-3 bg-white text-text-dark placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent transition'

export default function ReservationSection() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const todayStr = new Date().toISOString().split('T')[0]

  return (
    <section className="bg-stone-50 py-20 px-4" id="reservations">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-3">
            Prenota un Tavolo
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl text-text-dark font-bold">
            Reserve Your Table
          </h2>
          <p className="mt-3 font-lato text-text-muted text-sm">
            Use promo code{' '}
            <span className="font-mono font-bold text-accent-gold">PIAZZA10</span>{' '}
            for <strong>10% off</strong> when you book 48+ hours in advance.
          </p>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-accent-gold" />
        </div>

        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
        >
          {submitted ? (
            <div className="text-center py-10">
              <CheckCircle className="w-16 h-16 text-primary-green mx-auto mb-4" />
              <h3 className="font-playfair text-2xl font-bold text-text-dark mb-2">
                Prenotazione Confermata!
              </h3>
              <p className="font-lato text-text-muted mb-2">
                Thank you, <strong>{form.firstName}</strong>! We&apos;ll confirm your reservation at{' '}
                <strong>{form.email}</strong> within 2 hours.
              </p>
              {form.promoCode === 'PIAZZA10' && (
                <p className="text-sm text-primary-green font-semibold mt-1">
                  ✓ Promo code PIAZZA10 applied — 10% discount confirmed.
                </p>
              )}
              <button
                onClick={() => { setForm(INITIAL); setSubmitted(false) }}
                className="mt-8 font-lato text-sm font-semibold text-primary-green border-b border-primary-green/40 hover:border-primary-green transition-colors"
              >
                Make another reservation →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Row 1 */}
              <div>
                <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
                  First Name *
                </label>
                <input name="firstName" required value={form.firstName} onChange={handleChange} placeholder="Marco" className={inputClass} />
              </div>
              <div>
                <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
                  Last Name *
                </label>
                <input name="lastName" required value={form.lastName} onChange={handleChange} placeholder="Rossi" className={inputClass} />
              </div>

              {/* Row 2 */}
              <div>
                <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
                  Email *
                </label>
                <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="marco@email.com" className={inputClass} />
              </div>
              <div>
                <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
                  Phone
                </label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="(519) 555-0100" className={inputClass} />
              </div>

              {/* Row 3 */}
              <div>
                <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
                  Date *
                </label>
                <input type="date" name="date" required min={todayStr} value={form.date} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
                  Time *
                </label>
                <select name="time" required value={form.time} onChange={handleChange} className={inputClass}>
                  <option value="">Select a time</option>
                  <optgroup label="Lunch (11:30 – 14:30)">
                    <option value="11:30">11:30</option>
                    <option value="12:00">12:00</option>
                    <option value="12:30">12:30</option>
                    <option value="13:00">13:00</option>
                    <option value="13:30">13:30</option>
                    <option value="14:00">14:00</option>
                  </optgroup>
                  <optgroup label="Dinner (17:30 – 22:00)">
                    <option value="17:30">17:30</option>
                    <option value="18:00">18:00</option>
                    <option value="18:30">18:30</option>
                    <option value="19:00">19:00</option>
                    <option value="19:30">19:30</option>
                    <option value="20:00">20:00</option>
                    <option value="20:30">20:30</option>
                    <option value="21:00">21:00</option>
                  </optgroup>
                </select>
              </div>

              {/* Row 4 */}
              <div>
                <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
                  Party Size *
                </label>
                <select name="partySize" required value={form.partySize} onChange={handleChange} className={inputClass}>
                  <option value="">Number of guests</option>
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                  ))}
                  <option value="13+">13+ (contact us)</option>
                </select>
              </div>
              <div>
                <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
                  Promo Code
                </label>
                <input name="promoCode" value={form.promoCode} onChange={handleChange} placeholder="PIAZZA10" className={`${inputClass} font-mono`} />
              </div>

              {/* Row 5 — full width */}
              <div className="md:col-span-2">
                <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
                  Special Requests / Dietary Requirements
                </label>
                <textarea
                  name="specialRequests"
                  value={form.specialRequests}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Allergies, high chairs, anniversary setup, wheelchair access..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submit */}
              <div className="md:col-span-2 text-center pt-2">
                <button
                  type="submit"
                  className="bg-primary-green text-white px-10 py-4 rounded-lg font-lato font-bold text-base hover:bg-green-800 transition-colors duration-200 shadow-md"
                >
                  Prenota / Book Now
                </button>
                <p className="mt-3 font-lato text-xs text-text-muted">
                  We&apos;ll confirm your reservation by email within 2 hours during opening hours.
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
