'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Check, ArrowRight, MessageCircle } from 'lucide-react'
import { bookingSchema, type BookingFormValues } from '@/lib/validations'
import { Button } from '@/components/shared/Button'
import { SITE_SETTINGS } from '@/lib/constants'

const SERVICES = [
  { value: 'gym-tour', label: 'Visite du Gym' },
  { value: 'spa', label: 'Soin Spa' },
  { value: 'massage', label: 'Massage Relaxant' },
  { value: 'pilates', label: 'Cours de Pilates' },
  { value: 'pilates-reformer', label: 'Pilates Reformer' },
  { value: 'cafe', label: 'Réservation Table — ORA Café' },
  { value: 'abonnement', label: 'Abonnement Membership' },
  { value: 'coaching', label: 'Coaching Personnalisé' },
  { value: 'autre', label: 'Autre demande' },
]

const TIME_SLOTS = [
  '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
  '13:00', '14:00', '14:30', '15:00', '15:30', '16:00',
  '16:30', '17:00', '17:30', '18:00', '18:30', '19:00',
  '19:30', '20:00',
]

const inputClass =
  'w-full bg-ora-charcoal border border-white/10 text-white font-jost text-sm px-4 py-3.5 focus:outline-none focus:border-ora-gold transition-colors placeholder:text-ora-muted/50'
const labelClass = 'block font-jost text-xs tracking-widest uppercase text-ora-gold mb-2'
const errorClass = 'font-jost text-xs text-red-400 mt-1.5'

function BookForm() {
  const searchParams = useSearchParams()
  const preSelected = searchParams.get('service') ?? ''
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState(false)

  const matchedService = SERVICES.find((s) => s.value === preSelected)?.value ?? ''

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      service: matchedService,
      participants: 1,
    },
  })

  useEffect(() => {
    if (matchedService) setValue('service', matchedService)
  }, [matchedService, setValue])

  const onSubmit = async (data: BookingFormValues) => {
    setLoading(true)
    setServerError(false)
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${data.firstName} ${data.lastName}`,
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          service: SERVICES.find((s) => s.value === data.service)?.label ?? data.service,
          date: data.date,
          time: data.time,
          message: data.notes,
          participants: data.participants,
        }),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        setServerError(true)
      }
    } catch {
      setServerError(true)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-ora-charcoal border border-ora-gold/30 p-12 text-center max-w-lg mx-auto"
      >
        <div className="w-14 h-14 rounded-full bg-ora-green/15 flex items-center justify-center mx-auto mb-6">
          <Check size={24} className="text-ora-green" />
        </div>
        <h3
          className="font-cormorant text-4xl font-light text-white mb-3"
          style={{ fontFamily: 'var(--font-cormorant)' }}
        >
          Réservation reçue
        </h3>
        <p className="font-jost text-sm text-ora-muted mb-8 leading-relaxed">
          Merci ! Votre demande a été envoyée. Notre équipe vous contactera dans les prochaines 24 heures pour confirmer votre réservation.
        </p>
        <a
          href={`https://wa.me/${SITE_SETTINGS.whatsapp.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-jost text-xs tracking-widest uppercase text-ora-green hover:text-white transition-colors border border-ora-green/30 hover:border-white/30 px-6 py-3"
        >
          <MessageCircle size={16} />
          Contacter via WhatsApp
        </a>
      </motion.div>
    )
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit(onSubmit)}
      className="bg-ora-charcoal border border-white/10 p-8 md:p-12 space-y-7 max-w-2xl mx-auto"
    >
      {/* Service */}
      <div>
        <label className={labelClass}>Service souhaité</label>
        <select {...register('service')} className={inputClass + ' cursor-pointer'}>
          <option value="">— Sélectionnez un service —</option>
          {SERVICES.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
        {errors.service && <p className={errorClass}>{errors.service.message}</p>}
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Date préférée</label>
          <input {...register('date')} type="date" className={inputClass} />
          {errors.date && <p className={errorClass}>{errors.date.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Créneau horaire</label>
          <select {...register('time')} className={inputClass + ' cursor-pointer'}>
            <option value="">— Choisir un créneau —</option>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.time && <p className={errorClass}>{errors.time.message}</p>}
        </div>
      </div>

      {/* Name */}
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

      {/* Phone & Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Téléphone WhatsApp</label>
          <input {...register('phone')} type="tel" placeholder="+237 6XX XXX XXX" className={inputClass} />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Email</label>
          <input {...register('email')} type="email" placeholder="votre@email.com" className={inputClass} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
      </div>

      {/* Participants */}
      <div>
        <label className={labelClass}>Nombre de participants</label>
        <input
          {...register('participants', { valueAsNumber: true })}
          type="number"
          min={1}
          max={20}
          className={inputClass}
        />
        {errors.participants && <p className={errorClass}>{errors.participants.message}</p>}
      </div>

      {/* Notes */}
      <div>
        <label className={labelClass}>Message / Demandes spéciales</label>
        <textarea
          {...register('notes')}
          rows={4}
          placeholder="Toute information utile pour préparer votre expérience..."
          className={inputClass + ' resize-none'}
        />
        {errors.notes && <p className={errorClass}>{errors.notes.message}</p>}
      </div>

      {serverError && (
        <p className="font-jost text-xs text-red-400 text-center">
          Une erreur est survenue. Veuillez réessayer ou nous contacter via WhatsApp.
        </p>
      )}

      <Button
        type="submit"
        variant="gold"
        size="lg"
        fullWidth
        loading={loading}
        rightIcon={<ArrowRight size={16} />}
      >
        Envoyer ma réservation
      </Button>

      <p className="font-jost text-xs text-ora-muted text-center">
        Ou contactez-nous directement via{' '}
        <a
          href={`https://wa.me/${SITE_SETTINGS.whatsapp.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ora-green hover:underline"
        >
          WhatsApp
        </a>
      </p>
    </motion.form>
  )
}

export default function BookPage() {
  return (
    <main className="bg-ora-black text-white min-h-screen">
      {/* Hero */}
      <section
        className="pt-40 pb-20 px-6 text-center"
        style={{ background: 'linear-gradient(180deg, #141414 0%, #0A0A0A 100%)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-jost text-xs tracking-[0.3em] uppercase text-ora-gold mb-4">Réservation</p>
          <h1
            className="font-cormorant text-5xl md:text-6xl font-light text-white mb-5"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Réservez Votre{' '}
            <em className="italic text-ora-gold">Expérience ORA</em>
          </h1>
          <p className="font-jost text-sm text-ora-muted max-w-md mx-auto">
            Sélectionnez votre service, choisissez votre créneau. Notre équipe confirme sous 24h.
          </p>
        </motion.div>
      </section>

      {/* Form */}
      <section className="px-6 pb-32">
        <Suspense fallback={<div className="text-center py-20 text-ora-muted font-jost text-sm">Chargement...</div>}>
          <BookForm />
        </Suspense>
      </section>
    </main>
  )
}
