'use client'

import { motion } from 'framer-motion'
import { Heart, Briefcase, Leaf } from 'lucide-react'
import { staggerContainerVariants, fadeUpVariants, SCROLL_VIEWPORT } from '@/app/lib/animations'

const FEATURES = [
  {
    Icon: Heart,
    titleIt: 'Famiglia Prima',
    titleEn: 'Family First',
    description:
      'Every dish carries the warmth of a Neapolitan kitchen. Children are always welcome — high chairs, a kids\' menu, and a genuinely warm reception await every family.',
  },
  {
    Icon: Briefcase,
    titleIt: "Pranzo d'Affari",
    titleEn: 'Business Lunch',
    description:
      'Two elegant courses in under an hour, served with professionalism befitting any corporate occasion. Private dining available for groups of up to 20 — noon to 2pm.',
  },
  {
    Icon: Leaf,
    titleIt: 'Ingredienti Freschi',
    titleEn: 'Fresh Ingredients',
    description:
      'DOP-certified Italian staples — San Marzano tomatoes, Parmigiano Reggiano, Illy® espresso — paired with seasonal produce sourced from Oxford County farms weekly.',
  },
]

export default function WhyLaPiazza() {
  return (
    <section className="bg-background py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-3">
            Perché La Piazza
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl text-text-dark font-bold">
            Why Choose Us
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
          {FEATURES.map((f) => (
            <motion.div
              key={f.titleIt}
              variants={fadeUpVariants}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-green/10 rounded-xl mb-5">
                <f.Icon className="w-7 h-7 text-primary-green" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-text-dark mb-1">
                {f.titleIt}
              </h3>
              <p className="font-lato text-xs text-accent-gold font-semibold tracking-wide uppercase mb-3">
                {f.titleEn}
              </p>
              <p className="font-lato text-text-muted leading-relaxed text-sm">
                {f.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
