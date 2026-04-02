'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Clock, ArrowRight, Check } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Button } from '@/components/shared/Button'
import { Badge } from '@/components/shared/Badge'
import { MENU_ITEMS, SITE_SETTINGS } from '@/lib/constants'
import { tableReservationSchema, type TableReservationValues } from '@/lib/validations'

const FEATURED_ITEMS = MENU_ITEMS.filter((i) => i.featured).slice(0, 6)

const GALLERY_ITEMS = [
  { label: 'Terrasse', gradient: 'linear-gradient(135deg, #1E1E1E 0%, #8A5A2A 100%)' },
  { label: 'Bar', gradient: 'linear-gradient(135deg, #141414 0%, #9A6530 80%)' },
  { label: 'Cuisine', gradient: 'linear-gradient(135deg, #1E1E1E 0%, #7A4A1A 100%)' },
  { label: 'Cocktails', gradient: 'linear-gradient(135deg, #0A0A0A 0%, #C4A355 100%)' },
  { label: 'Ambiance', gradient: 'linear-gradient(135deg, #141414 0%, #8A6A3A 100%)' },
  { label: 'Soirée', gradient: 'linear-gradient(135deg, #0A0A0A 0%, #9A7A4A 100%)' },
]

const dietaryLabels: Record<string, string> = {
  vegan: 'Vegan',
  vegetarian: 'Végétarien',
  'gluten-free': 'Sans Gluten',
  'dairy-free': 'Sans Lactose',
  spicy: 'Épicé',
  signature: 'Signature',
  halal: 'Halal',
}

const inputClass =
  'w-full bg-ora-charcoal border border-white/10 text-white font-jost text-sm px-4 py-3.5 focus:outline-none focus:border-ora-gold transition-colors placeholder:text-ora-muted/50'
const labelClass = 'block font-jost text-xs tracking-widest uppercase text-ora-gold mb-2'
const errorClass = 'font-jost text-xs text-red-400 mt-1.5'

export default function CafeContent() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<TableReservationValues>({
    resolver: zodResolver(tableReservationSchema),
    defaultValues: { guests: 2 },
  })

  const onSubmit = async (data: TableReservationValues) => {
    setLoading(true)
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          phone: data.phone,
          service: `Réservation Table ORA Café — ${data.guests} personnes`,
          date: data.date,
          time: data.time,
          message: data.requests ?? '',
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
        className="relative min-h-screen flex items-end pb-20 px-6 overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #0A0A0A 0%, #1A0E00 50%, #2A1A00 100%)' }}
      >
        <div className="absolute inset-0 opacity-20"
          style={{ background: 'radial-gradient(ellipse at 60% 40%, #C4A355 0%, transparent 60%)' }} />
        <div className="relative z-10 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="flex flex-wrap gap-3 mb-8">
              {['Cuisine', 'Café', 'Cocktails', 'Ambiance'].map((tag) => (
                <Badge key={tag} variant="gold">{tag}</Badge>
              ))}
            </div>
            <h1 className="font-cormorant text-6xl md:text-8xl font-light text-white mb-6 leading-none"
              style={{ fontFamily: 'var(--font-cormorant)' }}>
              ORA <em className="italic text-ora-gold">Café</em>
            </h1>
            <p className="font-jost text-base text-ora-muted max-w-md mb-10">
              Calme et raffiné en journée · Festif et dansant en soirée
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="gold" size="lg" href="#reservation" rightIcon={<ArrowRight size={16} />}>
                Réserver une Table
              </Button>
              <Button variant="secondary" size="lg" href="/cafe/menu">
                Voir le Menu
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Concept */}
      <section className="px-6 py-24" style={{ background: '#0D0D0D' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-jost text-xs tracking-[0.3em] uppercase text-ora-gold mb-5">Le Concept</p>
            <h2 className="font-cormorant text-4xl md:text-5xl font-light text-white mb-6 leading-snug"
              style={{ fontFamily: 'var(--font-cormorant)' }}>
              Deux âmes,<br />
              <em className="italic text-ora-gold">Un seul lieu</em>
            </h2>
            <p className="font-jost text-sm text-ora-muted leading-relaxed mb-6">
              Le jour, ORA Café est un sanctuaire de calme et de raffinement. Lumière naturelle, musique douce, une carte healthy qui inspire. L&apos;endroit idéal pour télétravailler, déjeuner entre amis ou simplement s&apos;accorder une pause méritée.
            </p>
            <p className="font-jost text-sm text-ora-muted leading-relaxed mb-8">
              Le soir du vendredi au samedi, l&apos;ambiance bascule. Lumières tamisées, musique live, cocktails créatifs et une énergie festive qui a fait la réputation d&apos;ORA sur TikTok.
            </p>
            <div className="space-y-3">
              {[
                'Menus à partir de 4 000 FCFA',
                'Boissons à partir de 2 000 FCFA',
                'Réservations groupes acceptées',
                'Service en salle & take-away',
              ].map((feat) => (
                <div key={feat} className="flex items-center gap-3">
                  <Check size={14} className="text-ora-gold shrink-0" />
                  <span className="font-jost text-sm text-white/80">{feat}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="aspect-square w-full"
              style={{ background: 'linear-gradient(135deg, #1A0E00 0%, #C4A355 50%, #8A5A2A 100%)' }} />
          </motion.div>
        </div>
      </section>

      {/* Hours */}
      <section className="px-6 py-16 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-ora-charcoal border border-white/10 p-8"
          >
            <div className="flex items-center gap-3 mb-5">
              <Clock size={18} className="text-ora-gold" />
              <span className="font-jost text-xs tracking-widest uppercase text-ora-gold">Horaires</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="font-jost text-sm text-white/70">Lun – Jeu</span>
                <span className="font-jost text-sm text-white">{SITE_SETTINGS.openingHours.cafe.weekdays}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-jost text-sm text-white/70">Vendredi</span>
                <span className="font-jost text-sm text-ora-gold">{SITE_SETTINGS.openingHours.cafe.saturday} ✦ Festif</span>
              </div>
              <div className="flex justify-between">
                <span className="font-jost text-sm text-white/70">Samedi</span>
                <span className="font-jost text-sm text-ora-gold">{SITE_SETTINGS.openingHours.cafe.saturday} ✦ Festif</span>
              </div>
              <div className="flex justify-between">
                <span className="font-jost text-sm text-white/70">Dimanche</span>
                <span className="font-jost text-sm text-white">{SITE_SETTINGS.openingHours.cafe.sunday}</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-ora-charcoal border border-white/10 p-8"
          >
            <div className="flex items-center gap-3 mb-5">
              <MapPin size={18} className="text-ora-gold" />
              <span className="font-jost text-xs tracking-widest uppercase text-ora-gold">Adresse</span>
            </div>
            <p className="font-jost text-sm text-white mb-1">{SITE_SETTINGS.address}</p>
            <p className="font-jost text-xs text-ora-muted mb-4">Quartier Bonapriso, Douala</p>
            <Button variant="ghost" size="sm" href="/contact">
              Voir sur la carte
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <SectionHeader eyebrow="Menu" title="Nos Incontournables" align="center" className="mb-14" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {FEATURED_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-ora-charcoal border border-white/8 p-6 group hover:border-ora-gold/30 transition-colors"
            >
              <div className="aspect-[4/3] w-full mb-5"
                style={{ background: 'linear-gradient(135deg, #1E1E1E 0%, #8A5A2A 100%)' }} />
              <div className="flex flex-wrap gap-1.5 mb-3">
                {item.tags.slice(0, 2).map((tag) => (
                  <Badge key={tag} variant={tag === 'signature' ? 'gold' : 'muted'}>
                    {dietaryLabels[tag] ?? tag}
                  </Badge>
                ))}
              </div>
              <h3 className="font-cormorant text-xl text-white mb-1" style={{ fontFamily: 'var(--font-cormorant)' }}>
                {item.nameFr}
              </h3>
              <p className="font-jost text-xs text-ora-muted mb-4 line-clamp-2">{item.description}</p>
              <p className="font-jost text-sm font-medium text-ora-gold">
                {item.price.toLocaleString('fr-FR')} FCFA
              </p>
            </motion.div>
          ))}
        </div>
        <div className="text-center">
          <Button variant="gold" size="lg" href="/cafe/menu" rightIcon={<ArrowRight size={16} />}>
            Voir le Menu Complet
          </Button>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-6 pb-24 max-w-6xl mx-auto">
        <SectionHeader eyebrow="Galerie" title="L'Atmosphère ORA Café" align="center" className="mb-12" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className={`relative overflow-hidden group ${i === 0 || i === 3 ? 'aspect-[3/4]' : 'aspect-square'}`}
            >
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{ background: item.gradient }} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end p-4">
                <span className="font-jost text-xs tracking-widest uppercase text-white/0 group-hover:text-white/80 transition-colors duration-300">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Reservation Form */}
      <section id="reservation" className="px-6 pb-32 max-w-2xl mx-auto">
        <SectionHeader
          eyebrow="Réservation"
          title="Réserver une Table"
          subtitle="Garantissez votre place pour une expérience ORA Café inoubliable."
          align="center"
          className="mb-12"
        />

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-ora-charcoal border border-ora-gold/30 p-12 text-center"
          >
            <div className="w-12 h-12 rounded-full bg-ora-gold/15 flex items-center justify-center mx-auto mb-6">
              <Check size={20} className="text-ora-gold" />
            </div>
            <h3 className="font-cormorant text-3xl text-white mb-3" style={{ fontFamily: 'var(--font-cormorant)' }}>
              Table réservée !
            </h3>
            <p className="font-jost text-sm text-ora-muted">
              Merci ! Notre équipe confirme votre réservation dans les 24h.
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
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Prénom</label>
                <input {...register('firstName')} placeholder="Prénom" className={inputClass} />
                {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Nom</label>
                <input {...register('lastName')} placeholder="Nom" className={inputClass} />
                {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Email</label>
                <input {...register('email')} type="email" placeholder="email@example.com" className={inputClass} />
                {errors.email && <p className={errorClass}>{errors.email.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Téléphone</label>
                <input {...register('phone')} type="tel" placeholder="+237 6XX XXX XXX" className={inputClass} />
                {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Date</label>
                <input {...register('date')} type="date" className={inputClass} />
                {errors.date && <p className={errorClass}>{errors.date.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Heure</label>
                <select {...register('time')} className={inputClass + ' cursor-pointer'}>
                  <option value="">— Choisir —</option>
                  {['12:00','12:30','13:00','13:30','19:00','19:30','20:00','20:30','21:00'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                {errors.time && <p className={errorClass}>{errors.time.message}</p>}
              </div>
            </div>
            <div>
              <label className={labelClass}>Nombre de personnes</label>
              <input {...register('guests', { valueAsNumber: true })} type="number" min={1} max={20} className={inputClass} />
              {errors.guests && <p className={errorClass}>{errors.guests.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Demandes spéciales (optionnel)</label>
              <textarea {...register('requests')} rows={3} placeholder="Occasion spéciale, allergies, préférences de placement..." className={inputClass + ' resize-none'} />
            </div>
            <Button type="submit" variant="gold" size="lg" fullWidth loading={loading} rightIcon={<ArrowRight size={16} />}>
              Confirmer la Réservation
            </Button>
          </motion.form>
        )}
      </section>
    </main>
  )
}
