'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const ease = [0.25, 0.1, 0.25, 1] as const

export default function HeroSection() {
  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #0d2318 0%, #1a3d2b 25%, #3A6B4A 55%, #5a8c6a 78%, #FDFAF4 100%)',
      }}
    >
      {/* Decorative leaf pattern */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, #C8992A 1px, transparent 1px),
                            radial-gradient(circle at 80% 70%, #C8992A 1px, transparent 1px),
                            radial-gradient(circle at 60% 20%, #FDFAF4 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.p
          className="font-lato text-accent-gold text-sm font-semibold tracking-[0.3em] uppercase mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.0 }}
        >
          London, Ontario · Est. 2008
        </motion.p>

        {/* Main headline */}
        <motion.h1
          className="font-playfair font-bold text-white leading-tight"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
        >
          Autentica Cucina
          <br />
          <em className="text-accent-gold not-italic">Italiana</em>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-lato text-white/80 mt-5 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.35 }}
        >
          Where Italy meets the heart of London, Ontario — family traditions, fresh ingredients, and a warm welcome at every table.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 mt-10 justify-center"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.6 }}
        >
          <Link
            href="/reservations"
            className="bg-accent-gold text-white px-8 py-4 rounded-lg font-lato font-semibold text-base hover:bg-yellow-600 transition-colors duration-200 shadow-lg"
          >
            Book a Table / Prenota
          </Link>
          <Link
            href="/menu"
            className="border-2 border-white text-white px-8 py-4 rounded-lg font-lato font-semibold text-base hover:bg-white/10 transition-colors duration-200"
          >
            View Our Menus
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="mt-16 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.div
            className="w-px h-12 bg-white/40"
            animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>

      {/* Bottom gradient blend */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  )
}
