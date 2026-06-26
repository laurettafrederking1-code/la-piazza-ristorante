'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { MENU_PREVIEW_LUNCH, MENU_PREVIEW_DINNER, type MenuItem } from '@/app/lib/menuData'
import { fadeUpVariants, SCROLL_VIEWPORT } from '@/app/lib/animations'
import { ArrowRight } from 'lucide-react'

function DishRow({ dish }: { dish: MenuItem }) {
  return (
    <div className="py-3 border-b border-gray-100 last:border-0">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-playfair font-semibold text-text-dark">{dish.name}</p>
          <p className="font-lato text-xs text-text-muted mt-0.5 leading-relaxed">{dish.description}</p>
        </div>
        <span className="font-lato font-bold text-accent-gold text-sm shrink-0 tabular-nums">{dish.price}</span>
      </div>
    </div>
  )
}

function MenuColumn({
  label,
  labelIt,
  dishes,
  delay,
}: {
  label: string
  labelIt: string
  dishes: MenuItem[]
  delay: number
}) {
  return (
    <motion.div
      variants={fadeUpVariants}
      custom={delay}
      className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
    >
      <div className="border-b-2 border-accent-gold pb-3 mb-5">
        <p className="font-lato text-xs text-text-muted font-semibold tracking-widest uppercase">{labelIt}</p>
        <h3 className="font-playfair text-2xl font-bold text-text-dark">{label}</h3>
      </div>
      <div>
        {dishes.map((d) => (
          <DishRow key={d.name} dish={d} />
        ))}
      </div>
      <p className="mt-4 text-xs text-text-muted italic">Showing 3 of our favourite dishes</p>
    </motion.div>
  )
}

export default function MenusPreview() {
  return (
    <section className="bg-stone-50 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-3">
            Il Nostro Menu
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl text-text-dark font-bold">
            Our Menus
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-accent-gold" />
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
        >
          <MenuColumn label="Lunch" labelIt="Pranzo · 11:30–14:30" dishes={MENU_PREVIEW_LUNCH} delay={0} />
          <MenuColumn label="Dinner" labelIt="Cena · 17:30–22:00" dishes={MENU_PREVIEW_DINNER} delay={1} />
        </motion.div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ delay: 0.4 }}
        >
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-primary-green text-white px-8 py-4 rounded-lg font-lato font-semibold hover:bg-green-800 transition-colors duration-200"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
