'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { MapPin, Phone, Instagram, ExternalLink, Clock, Check, ArrowRight } from 'lucide-react'
import { contactSchema, type ContactFormValues } from '@/lib/validations'
import { Button } from '@/components/shared/Button'
import { SITE_SETTINGS } from '@/lib/constants'

const HOURS = [
  { dept: 'ORA Gym', week: 'Lun–Sam 06h–22h', sun: 'Dim 08h–18h', color: '#2D5A27' },
  { dept: 'ORA Spa', week: 'Lun–Sam 09h–21h', sun: 'Dim 10h–18h', color: '#C4A355' },
  { dept: 'ORA Pilates', week: 'Lun–Sam 07h–20h', sun: 'Dim Fermé', color: '#3D7A35' },
  { dept: 'ORA Café', week: 'Lun–Dim 07h–23h', sun: 'Ven–Sam jusqu\'à 00h', color: '#8A5A2A' },
]

const SUBJECTS = [
  'Renseignement général',
  'Réservation Spa',
  'Abonnement Gym',
  'Cours Pilates',
  'Réservation Café',
  'Partenariat / Presse',
  'Autre',
]

const inputClass =
  'w-full bg-ora-charcoal border border-white/10 text-white font-jost text-sm px-4 py-3.5 focus:outline-none focus:border-ora-gold transition-colors placeholder:text-ora-muted/50'
const labelClass = 'block font-jost text-xs tracking-widest uppercase text-ora-gold mb-2'
const errorClass = 'font-jost text-xs text-red-400 mt-1.5'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormValues) => {
    setLoading(true)
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          phone: data.phone ?? '',
          service: `Contact — ${data.subject}`,
          message: data.message,
        }),
      })
      if (res.ok) setSubmitted(true)
    } catch {
      // fail silently
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="bg-ora-black text-white min-h-screen">
      {/* Hero */}
      <section
        className="pt-40 pb-20 px-6 text-center"
        style={{ background: 'linear-gradient(180deg, #141414 0%, #0A0A0A 100%)' }}
      >
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="font-jost text-xs tracking-[0.3em] uppercase text-ora-gold mb-4">ORA Wellness</p>
          <h1
            className="font-cormorant text-5xl md:text-7xl font-light text-white mb-5"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Contactez-<em className="italic text-ora-gold">Nous</em>
          </h1>
          <p className="font-jost text-sm text-ora-muted max-w-md mx-auto">
            Notre équipe est disponible pour répondre à toutes vos questions et préparer votre visite.
          </p>
        </motion.div>
      </section>

      {/* Info + Map */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 shrink-0 border border-ora-gold/30 flex items-center justify-center">
                <MapPin size={16} className="text-ora-gold" />
              </div>
              <div>
                <p className="font-jost text-xs tracking-widest uppercase text-ora-gold mb-1">Adresse</p>
                <p className="font-jost text-sm text-white">{SITE_SETTINGS.address}</p>
                <p className="font-jost text-xs text-ora-muted mt-0.5">Quartier Bonapriso, Douala</p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 shrink-0 border border-ora-green/30 flex items-center justify-center">
                <Phone size={16} className="text-ora-green" />
              </div>
              <div>
                <p className="font-jost text-xs tracking-widest uppercase text-ora-gold mb-1">WhatsApp</p>
                <a
                  href={`https://wa.me/${SITE_SETTINGS.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-jost text-sm text-white hover:text-ora-green transition-colors"
                >
                  {SITE_SETTINGS.phone}
                </a>
              </div>
            </div>

            {/* Instagram */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 shrink-0 border border-white/15 flex items-center justify-center">
                <Instagram size={16} className="text-white" />
              </div>
              <div>
                <p className="font-jost text-xs tracking-widest uppercase text-ora-gold mb-1">Instagram</p>
                <a
                  href="https://instagram.com/ora.cameroon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-jost text-sm text-white hover:text-ora-gold transition-colors flex items-center gap-1.5"
                >
                  @ora.cameroon <ExternalLink size={12} className="text-ora-muted" />
                </a>
              </div>
            </div>

            {/* Hours */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 shrink-0 border border-white/15 flex items-center justify-center">
                  <Clock size={16} className="text-ora-muted" />
                </div>
                <p className="font-jost text-xs tracking-widest uppercase text-ora-gold">Horaires</p>
              </div>
              <div className="space-y-4 pl-14">
                {HOURS.map((h) => (
                  <div key={h.dept} className="border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: h.color }} />
                      <span className="font-jost text-xs tracking-widest uppercase" style={{ color: h.color }}>
                        {h.dept}
                      </span>
                    </div>
                    <p className="font-jost text-sm text-white">{h.week}</p>
                    <p className="font-jost text-xs text-ora-muted">{h.sun}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="w-full aspect-square bg-ora-charcoal border border-white/10 flex flex-col items-center justify-center gap-4"
              style={{ background: 'linear-gradient(135deg, #141414 0%, #1A2A18 100%)' }}
            >
              <MapPin size={36} className="text-ora-gold/50" />
              <div className="text-center">
                <p className="font-cormorant text-2xl text-white mb-1" style={{ fontFamily: 'var(--font-cormorant)' }}>
                  ORA Wellness
                </p>
                <p className="font-jost text-xs text-ora-muted mb-4">Rue Njo-Njo, Bonapriso, Douala</p>
                <a
                  href="https://maps.google.com/?q=Bonapriso+Douala+Cameroun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-jost text-xs tracking-widest uppercase text-ora-gold border border-ora-gold/30 px-5 py-2.5 hover:bg-ora-gold hover:text-ora-black transition-all duration-300"
                >
                  Voir sur Google Maps <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="px-6 pb-32 max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-jost text-xs tracking-[0.3em] uppercase text-ora-gold mb-4">Message</p>
          <h2
            className="font-cormorant text-4xl font-light text-white"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Envoyez-nous un message
          </h2>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-ora-charcoal border border-ora-gold/30 p-12 text-center"
          >
            <div className="w-12 h-12 rounded-full bg-ora-green/15 flex items-center justify-center mx-auto mb-6">
              <Check size={20} className="text-ora-green" />
            </div>
            <h3 className="font-cormorant text-3xl text-white mb-3" style={{ fontFamily: 'var(--font-cormorant)' }}>
              Message envoyé
            </h3>
            <p className="font-jost text-sm text-ora-muted">
              Merci ! Notre équipe vous répondra dans les 24h.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit(onSubmit)}
            className="bg-ora-charcoal border border-white/10 p-8 md:p-10 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Prénom</label>
                <input {...register('firstName')} placeholder="Votre prénom" className={inputClass} />
                {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Nom</label>
                <input {...register('lastName')} placeholder="Votre nom" className={inputClass} />
                {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
              </div>
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input {...register('email')} type="email" placeholder="votre@email.com" className={inputClass} />
              {errors.email && <p className={errorClass}>{errors.email.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Téléphone (optionnel)</label>
              <input {...register('phone')} type="tel" placeholder="+237 6XX XXX XXX" className={inputClass} />
              {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Sujet</label>
              <select {...register('subject')} className={inputClass + ' cursor-pointer'}>
                <option value="">— Choisir un sujet —</option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.subject && <p className={errorClass}>{errors.subject.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Message</label>
              <textarea
                {...register('message')}
                rows={5}
                placeholder="Comment pouvons-nous vous aider ?"
                className={inputClass + ' resize-none'}
              />
              {errors.message && <p className={errorClass}>{errors.message.message}</p>}
            </div>
            <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} rightIcon={<ArrowRight size={16} />}>
              Envoyer le message
            </Button>
          </motion.form>
        )}
      </section>
    </main>
  )
}
