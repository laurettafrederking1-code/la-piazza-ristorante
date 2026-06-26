'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { staggerContainerVariants, fadeUpVariants, SCROLL_VIEWPORT } from '@/app/lib/animations'

const REVIEWS = [
  {
    name: 'Sarah M.',
    location: 'London, ON',
    rating: 5,
    label: 'Date Night',
    text: 'The tagliatelle al ragù brought me straight back to my trip to Bologna. The pasta is clearly hand-rolled — you can taste the difference. Our server Giulia made the whole evening feel like a special occasion. We\'ll be back for our anniversary.',
  },
  {
    name: 'James K.',
    location: 'London, ON',
    rating: 5,
    label: 'Business Lunch',
    text: 'Best business lunch in the city, full stop. The pranzo d\'affari set menu is two excellent courses in under an hour without ever feeling rushed. My clients are always impressed. We come here at least twice a month — it never disappoints.',
  },
  {
    name: 'Maria & Tony P.',
    location: 'London, ON',
    rating: 5,
    label: '25th Anniversary',
    text: 'We celebrated our 25th anniversary at La Piazza. Chef Marco came to our table personally, which meant so much. The branzino was perfectly roasted, and the tiramisù della casa is the best I\'ve had outside of Rome. Pure magic.',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 text-accent-gold fill-current" />
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  return (
    <section className="bg-background py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-3">
            Recensioni
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl text-text-dark font-bold">
            What Our Guests Say
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-accent-gold" />
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
        >
          {REVIEWS.map((r) => (
            <motion.div
              key={r.name}
              variants={fadeUpVariants}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <Stars count={r.rating} />
                <span className="font-lato text-xs font-semibold text-primary-green bg-primary-green/10 px-2.5 py-1 rounded-full">
                  {r.label}
                </span>
              </div>
              <p className="font-lato text-text-muted italic leading-relaxed text-sm flex-1">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-6 pt-5 border-t border-gray-100">
                <p className="font-lato font-bold text-text-dark text-sm">{r.name}</p>
                <p className="font-lato text-xs text-text-muted">{r.location}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
