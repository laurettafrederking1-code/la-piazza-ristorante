'use client'

import { motion } from 'framer-motion'
import { staggerContainerVariants, fadeUpVariants, SCROLL_VIEWPORT } from '@/app/lib/animations'

const COFFEES = [
  { name: 'Espresso', desc: 'Single shot, pure intensity', price: '$4.00' },
  { name: 'Cappuccino', desc: 'Espresso, steamed milk, velvety microfoam', price: '$5.50' },
  { name: 'Macchiato', desc: 'Espresso "stained" with steamed milk', price: '$4.50' },
  { name: 'Americano', desc: 'Double espresso, hot water — clean & bold', price: '$4.00' },
  { name: 'Affogato', desc: 'Vanilla gelato, double ristretto poured tableside', price: '$9.00' },
]

export default function CoffeeSection() {
  return (
    <section className="bg-primary-green py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-3">
            Il Caffè Italiano
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl text-white font-bold">
            L&apos;Espresso Autentico
          </h2>
          <p className="mt-4 font-lato text-white/70 text-base max-w-xl mx-auto leading-relaxed">
            Roasted exclusively with <strong className="text-white">Illy® Arabica beans</strong> imported from Trieste, Italy — the espresso capital of the world. Every cup, a ritual.
          </p>
          <div className="mt-5 mx-auto w-16 h-0.5 bg-accent-gold" />
        </div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
        >
          {COFFEES.map((c) => (
            <motion.div
              key={c.name}
              variants={fadeUpVariants}
              className="bg-white/10 rounded-xl p-5 border border-white/20 hover:bg-white/20 transition-colors duration-200"
            >
              <p className="font-playfair text-lg font-bold text-white mb-1">{c.name}</p>
              <p className="font-lato text-xs text-white/60 leading-relaxed mb-3">{c.desc}</p>
              <p className="font-lato font-bold text-accent-gold tabular-nums">{c.price}</p>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-8 text-center font-lato text-xs text-white/40 italic">
          Caffè servito con un bicchiere d&apos;acqua fresca · Coffee served with a glass of still water
        </p>
      </div>
    </section>
  )
}
