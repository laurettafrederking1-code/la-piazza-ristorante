'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { fadeUpVariants, SCROLL_VIEWPORT } from '@/app/lib/animations'
import { MapPin } from 'lucide-react'

export default function AboutSection() {
  return (
    <section className="bg-background py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.25,0.1,0.25,1] } } }}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
          >
            <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-3">
              La Nostra Storia
            </p>
            <h2 className="font-playfair text-4xl md:text-5xl text-text-dark font-bold leading-tight mb-6">
              Born in Naples,<br />
              <em className="not-italic text-primary-green">Raised in London</em>
            </h2>
            <p className="font-lato text-text-muted leading-relaxed mb-4">
              Marco and Isabella Conti arrived in London, Ontario in 2001, carrying little more than their passion for food and a box of their grandmother&apos;s handwritten recipes. After years perfecting his craft at Università dei Sapori in Perugia, Marco opened La Piazza in 2008 with a single promise: that every guest would feel like family.
            </p>
            <p className="font-lato text-text-muted leading-relaxed mb-4">
              Today, La Piazza is a cornerstone of downtown London&apos;s dining scene. The menu blends generations of Italian tradition with the finest local Canadian produce — a love letter to two countries on every plate.
            </p>
            <div className="flex items-start gap-2 mt-6 p-4 bg-primary-green/5 rounded-xl border border-primary-green/10">
              <MapPin className="w-5 h-5 text-primary-green shrink-0 mt-0.5" />
              <p className="font-lato text-sm text-text-muted">
                <span className="font-semibold text-text-dark">Conveniently located</span> in the heart of downtown London, Ontario — steps from Victoria Park and Richmond Row.
              </p>
            </div>
            <Link
              href="/about"
              className="inline-block mt-7 font-lato text-sm font-semibold text-primary-green border-b border-primary-green/40 hover:border-primary-green transition-colors pb-0.5"
            >
              Read Our Full Story →
            </Link>
          </motion.div>

          {/* Decorative CSS art panel */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="relative h-80 md:h-full min-h-[360px] rounded-2xl overflow-hidden"
          >
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(145deg, #1a3d2b 0%, #3A6B4A 40%, #C8992A 75%, #8B4513 100%)',
              }}
            />
            {/* Decorative overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <p className="font-playfair text-8xl font-bold text-white/10 select-none leading-none">LP</p>
              <div className="mt-6 space-y-1">
                <p className="font-playfair text-white/80 text-2xl italic">La Piazza</p>
                <p className="font-lato text-white/50 text-sm tracking-widest uppercase">Est. 2008</p>
                <p className="font-lato text-white/40 text-xs mt-3 italic">London, Ontario</p>
              </div>
              <div className="absolute top-6 left-6 w-16 h-16 border border-white/10 rounded-full" />
              <div className="absolute bottom-6 right-6 w-24 h-24 border border-white/10 rounded-full" />
              <div className="absolute top-1/2 right-8 w-8 h-8 border border-accent-gold/30 rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
