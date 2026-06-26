import type { Metadata } from 'next'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us | La Piazza Ristorante',
  description:
    'Learn the story behind La Piazza Ristorante — a family-owned Italian restaurant in downtown London, Ontario, born from a love of Neapolitan cooking and Canadian hospitality.',
}

const TEAM = [
  {
    name: 'Marco Conti',
    role: 'Chef & Co-Founder',
    roleIt: 'Chef e Co-Fondatore',
    bio: 'Trained at Università dei Sapori in Perugia and apprenticed under two Michelin-starred chefs in Naples. Marco brings 25 years of Italian culinary tradition to every dish he creates.',
  },
  {
    name: 'Isabella Conti',
    role: 'Co-Founder & Host',
    roleIt: 'Co-Fondatrice e Ospite',
    bio: 'The heart of La Piazza\'s hospitality. Isabella ensures every guest feels at home — managing the front of house with warmth and a smile that could only come from someone who truly loves people.',
  },
  {
    name: 'Luca Ferretti',
    role: 'Sous Chef',
    roleIt: 'Sous Chef',
    bio: 'A London, Ontario native who trained in Bologna and Rome. Luca leads the pasta program, hand-rolling fresh tagliatelle, pappardelle, and gnocchi every morning before service.',
  },
]

const PHILOSOPHY = [
  {
    title: 'La Qualità',
    subtitle: 'Quality',
    text: 'We source DOP-certified Italian ingredients alongside the finest local Ontario produce. Every ingredient is chosen with intention — nothing mediocre ever reaches your plate.',
  },
  {
    title: 'La Comunità',
    subtitle: 'Community',
    text: 'La Piazza is woven into the fabric of London, Ontario. We support local farms, partner with Oxford County producers, and give back to the community that has given us so much.',
  },
  {
    title: 'La Tradizione',
    subtitle: 'Tradition',
    text: 'Our recipes span generations — some unchanged since 1978. We believe Italian food is not just cuisine: it is memory, family, and love made tangible.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div
        className="pt-32 pb-20 px-4 text-center"
        style={{ background: 'linear-gradient(160deg, #0d2318 0%, #3A6B4A 65%, #FDFAF4 100%)' }}
      >
        <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-4">
          La Nostra Storia
        </p>
        <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white">
          Our Story
        </h1>
        <p className="mt-4 font-lato text-white/70 text-lg max-w-xl mx-auto leading-relaxed">
          Born in Naples. Raised in London, Ontario. Built on love.
        </p>
      </div>

      {/* Story */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <div className="prose prose-lg max-w-none">
          <p className="font-playfair text-2xl text-text-dark leading-relaxed mb-6">
            <em>Marco and Isabella Conti arrived in London, Ontario in 2001</em>, carrying little more than their passion for food and a box of their grandmother&apos;s handwritten recipes.
          </p>
          <p className="font-lato text-text-muted leading-relaxed mb-4">
            After years perfecting his craft at Università dei Sapori in Perugia and apprenticing under renowned Neapolitan chefs, Marco carried his knowledge across the Atlantic. Isabella — his partner in life and in business — brought the warmth of a Campanian household to every guest who walked through their door.
          </p>
          <p className="font-lato text-text-muted leading-relaxed mb-4">
            La Piazza opened on a quiet Thursday evening in March 2008, with 12 tables, a wood-fired oven, and a menu of just nine dishes. Within three months, the weekend wait list stretched to an hour. Word had spread: something genuinely special had arrived on Richmond Street.
          </p>
          <p className="font-lato text-text-muted leading-relaxed">
            Today, La Piazza is a cornerstone of downtown London&apos;s dining scene. The menu has grown — thoughtfully, never carelessly — but the soul has never changed. Every plate still carries the flavours of Naples, the warmth of the Conti family kitchen, and a genuine love for the people of London, Ontario.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-stone-50 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-3">La Nostra Filosofia</p>
            <h2 className="font-playfair text-4xl md:text-5xl text-text-dark font-bold">Our Philosophy</h2>
            <div className="mt-4 mx-auto w-16 h-0.5 bg-accent-gold" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PHILOSOPHY.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <h3 className="font-playfair text-2xl font-bold italic text-primary-green mb-1">{p.title}</h3>
                <p className="font-lato text-xs text-text-muted font-bold tracking-widest uppercase mb-4">{p.subtitle}</p>
                <p className="font-lato text-text-muted leading-relaxed text-sm">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-3">Il Nostro Team</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-text-dark font-bold">Meet the Team</h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-accent-gold" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map((member) => (
            <div key={member.name} className="text-center bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div
                className="w-24 h-24 rounded-full mx-auto mb-5 flex items-center justify-center text-3xl font-playfair font-bold text-white"
                style={{ background: 'linear-gradient(135deg, #3A6B4A, #C8992A)' }}
              >
                {member.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <h3 className="font-playfair text-xl font-bold text-text-dark">{member.name}</h3>
              <p className="font-lato text-xs text-accent-gold font-bold tracking-wide uppercase mt-1 mb-4">{member.role}</p>
              <p className="font-lato text-text-muted text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Map */}
      <section className="bg-stone-50 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="font-lato text-accent-gold text-xs font-bold tracking-[0.3em] uppercase mb-3">Dove Siamo</p>
            <h2 className="font-playfair text-3xl md:text-4xl text-text-dark font-bold">Find Us</h2>
            <div className="flex items-center justify-center gap-2 mt-3 font-lato text-text-muted text-sm">
              <MapPin className="w-4 h-4 text-primary-green" />
              <span>123 Richmond Street, London, Ontario, N6A 1H1</span>
            </div>
          </div>
          <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2919.9!2d-81.2497!3d42.9849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882ef14b4a7a9f1b%3A0x1c8b3fca2f4f3d!2sRichmond%20St%2C%20London%2C%20ON!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="La Piazza Ristorante location — 123 Richmond Street, London, Ontario"
            />
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="flex flex-col items-center gap-2">
              <Phone className="w-5 h-5 text-primary-green" />
              <a href="tel:+15195550192" className="font-lato text-sm font-semibold text-text-dark hover:text-primary-green transition-colors">(519) 555-0192</a>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Mail className="w-5 h-5 text-primary-green" />
              <a href="mailto:info@lapiazzaristorante.ca" className="font-lato text-sm font-semibold text-text-dark hover:text-primary-green transition-colors">info@lapiazzaristorante.ca</a>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Clock className="w-5 h-5 text-primary-green" />
              <p className="font-lato text-sm text-text-muted">Lunch 11:30 – 14:30 | Dinner 17:30 – 22:00</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
