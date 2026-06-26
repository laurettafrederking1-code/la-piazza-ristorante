'use client'

import { motion } from 'framer-motion'

export default function PromoBanner() {
  return (
    <section className="bg-accent-gold py-4 px-4">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-3 text-center">
        {/* Pulsing badge */}
        <motion.span
          className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest"
          animate={{ scale: [1, 1.04, 1], opacity: [1, 0.85, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="w-2 h-2 rounded-full bg-red-accent inline-block" />
          Offerta Speciale
        </motion.span>

        <p className="text-white text-sm font-semibold">
          <span className="italic font-playfair mr-2">Prenota Prima, Risparmia Di Più —</span>
          Book Early &amp; Save <strong>10%!</strong> Use code{' '}
          <span className="bg-white/20 px-2 py-0.5 rounded font-mono tracking-wider">PIAZZA10</span>{' '}
          at reservation. Valid 48+ hours in advance.
        </p>
      </div>
    </section>
  )
}
