'use client'

import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

const INITIAL: FormState = { name: '', email: '', subject: '', message: '' }

const inputClass =
  'w-full font-lato text-sm border border-gray-200 rounded-lg px-4 py-3 bg-white text-text-dark placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent transition'

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-center py-14">
        <CheckCircle className="w-14 h-14 text-primary-green mx-auto mb-4" />
        <h3 className="font-playfair text-2xl font-bold text-text-dark mb-2">Message Sent!</h3>
        <p className="font-lato text-text-muted text-sm">
          Thank you, <strong>{form.name}</strong>! We&apos;ll be in touch at <strong>{form.email}</strong> within one business day.
        </p>
        <button
          onClick={() => { setForm(INITIAL); setSubmitted(false) }}
          className="mt-6 font-lato text-sm font-semibold text-primary-green border-b border-primary-green/40 hover:border-primary-green transition-colors"
        >
          Send another message →
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-5">
      <div>
        <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
          Full Name *
        </label>
        <input name="name" required value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
      </div>
      <div>
        <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
          Email Address *
        </label>
        <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@email.com" className={inputClass} />
      </div>
      <div>
        <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
          Subject
        </label>
        <input name="subject" value={form.subject} onChange={handleChange} placeholder="Reservation inquiry, private event..." className={inputClass} />
      </div>
      <div>
        <label className="block font-lato text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
          Message *
        </label>
        <textarea
          name="message"
          required
          value={form.message}
          onChange={handleChange}
          rows={5}
          placeholder="How can we help you?"
          className={`${inputClass} resize-none`}
        />
      </div>
      <button
        type="submit"
        className="w-full bg-primary-green text-white py-4 rounded-lg font-lato font-bold text-sm hover:bg-green-800 transition-colors duration-200"
      >
        Send Message
      </button>
    </form>
  )
}
