'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, ArrowRight, Calendar, Users, Clock } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Button } from '@/components/shared/Button'
import { Badge } from '@/components/shared/Badge'
import { CLASS_SCHEDULE, FAQ_PILATES } from '@/lib/constants'
import { cn } from '@/lib/utils'

const classTypes = [
  {
    name: 'Mat Pilates',
    level: 'Tous Niveaux',
    description: 'Le pilates dans sa forme pure — sur tapis. Renforcement profond du core, amélioration de la posture et de la flexibilité. Idéal pour commencer.',
    maxStudents: 12,
    duration: '55 min',
    price: '15 000 FCFA',
    gradient: 'linear-gradient(135deg, #141414 0%, #2D5A27 100%)',
  },
  {
    name: 'Reformer Pilates',
    level: 'Intermédiaire – Avancé',
    description: 'Sur machines Reformer, le travail en résistance offre un renforcement profond. En semi-privé (6 pers. max) pour un suivi optimal.',
    maxStudents: 6,
    duration: '55 min',
    price: '25 000 FCFA',
    gradient: 'linear-gradient(135deg, #1E1E1E 0%, #3D7A35 60%, #C4A355 100%)',
    recommended: true,
  },
  {
    name: 'Barre Fitness',
    level: 'Tous Niveaux',
    description: 'Inspiré de la danse classique, le Barre renforce et sculpte en douceur. Gainage, équilibre et élongation dans une ambiance musicale motivante.',
    maxStudents: 10,
    duration: '55 min',
    price: '15 000 FCFA',
    gradient: 'linear-gradient(135deg, #0A0A0A 0%, #2D5A27 50%, #141414 100%)',
  },
  {
    name: 'Stretch & Mobilité',
    level: 'Tous Niveaux',
    description: 'Récupération active, étirements profonds et mobilité articulaire. Parfait en complément du gym ou pour commencer votre pratique en douceur.',
    maxStudents: 15,
    duration: '55 min',
    price: '12 000 FCFA',
    gradient: 'linear-gradient(135deg, #141414 0%, #1E1E1E 40%, #C4A355 80%, #2D5A27 100%)',
  },
]

const DAY_NAMES = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
const DAYS_FULL = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']

const membershipOptions = [
  {
    name: 'Cours à l\'Unité',
    price: '15 000 – 25 000',
    unit: 'FCFA / cours',
    features: ['Réservation à la séance', 'Flexible', 'Tous types de cours'],
    cta: 'Réserver',
  },
  {
    name: 'Pack 10 Cours',
    price: '120 000',
    unit: 'FCFA',
    features: ['Valable 3 mois', 'Économisez 20%', 'Tous types de cours', 'Report d\'une séance possible'],
    cta: 'Acheter le Pack',
    recommended: true,
  },
  {
    name: 'Abonnement Mensuel Illimité',
    price: '45 000',
    unit: 'FCFA / mois',
    features: ['Mat Pilates illimité', '+Barre & Stretch illimités', 'Reformer 4×/mois inclus', 'Priorité de réservation'],
    cta: 'S\'abonner',
  },
]

const signupSchema = z.object({
  firstName: z.string().min(2, 'Prénom requis'),
  email: z.string().email('Email invalide'),
  phone: z.string().min(8, 'Téléphone requis'),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  preferredClass: z.string().min(1, 'Veuillez sélectionner un cours'),
})
type SignupValues = z.infer<typeof signupSchema>

export default function PilatesContent() {
  const [activeDay, setActiveDay] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SignupValues>({ resolver: zodResolver(signupSchema) })

  const onSubmit = async (data: SignupValues) => {
    await new Promise((r) => setTimeout(r, 1000))
    setSubmitted(true)
    reset()
  }

  const dayClasses = CLASS_SCHEDULE.filter((c) => c.dayOfWeek === activeDay)
  const levelColors: Record<string, string> = {
    beginner: '#3D7A35',
    intermediate: '#C4A355',
    advanced: '#E53E3E',
    all: '#8A8A8A',
  }
  const levelLabels: Record<string, string> = {
    beginner: 'Débutant',
    intermediate: 'Intermédiaire',
    advanced: 'Avancé',
    all: 'Tous Niveaux',
  }

  return (
    <div className="bg-ora-black">
      {/* ====== HERO ====== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #1E1E1E 25%, #3D7A35 60%, #141414 100%)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.5) 70%, rgba(10,10,10,0.1) 100%)' }}
        />

        <div className="container-site relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-2xl"
          >
            <Badge variant="green" className="mb-6">Studio Pilates</Badge>
            <h1
              className="font-cormorant font-light text-white mb-8"
              style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', lineHeight: 1.0 }}
            >
              Move.{' '}
              <span className="italic" style={{ color: '#C4A355' }}>Breathe.</span>
              <br />
              Transform.
            </h1>
            <p className="font-jost text-white/55 text-base leading-relaxed mb-10 max-w-lg">
              Des cours de Pilates conçus pour transformer votre rapport à votre corps. Mat, Reformer, Barre — guidés par des instructeurs certifiés internationalement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" href="/book?service=pilates-mat">
                Essayer un Cours
              </Button>
              <Button variant="secondary" size="lg" href="#schedule">
                Voir le Planning
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====== ABOUT ====== */}
      <section className="section-padding bg-ora-dark">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <SectionHeader eyebrow="Notre Philosophie" title="Le Pilates selon ORA" align="left" animate={false} />
              <p className="font-jost text-white/55 leading-relaxed mt-8 mb-6">
                Chez ORA, nous croyons que le Pilates est bien plus qu&apos;un exercice physique. C&apos;est une pratique qui rééduque le corps en profondeur, améliore la connexion corps-esprit et génère des changements durables.
              </p>
              <p className="font-jost text-white/55 leading-relaxed mb-8">
                Nos instructeurs, certifiés Balanced Body et Stott Pilates, adaptent chaque cours aux besoins individuels de nos membres.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {['Petits groupes', 'Instructeurs certifiés', 'Tous niveaux', 'Studio équipé', 'Suivi personnalisé', 'Ambiance premium'].map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check size={12} className="text-ora-green" />
                    <span className="font-jost text-sm text-white/65">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="grid grid-cols-2 gap-3"
            >
              {[
                'linear-gradient(135deg, #141414 0%, #3D7A35 100%)',
                'linear-gradient(135deg, #1E1E1E 0%, #2D5A27 60%, #C4A355 100%)',
                'linear-gradient(135deg, #0A0A0A 0%, #C4A355 70%, #141414 100%)',
                'linear-gradient(135deg, #141414 0%, #2D5A27 50%, #1E1E1E 100%)',
              ].map((g, i) => (
                <div key={i} className="aspect-square" style={{ background: g }} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====== CLASS TYPES ====== */}
      <section className="section-padding bg-ora-black">
        <div className="container-site">
          <SectionHeader
            eyebrow="Nos Cours"
            title="Trouvez Votre Pratique"
            subtitle="Quatre disciplines complémentaires pour un programme de bien-être complet."
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {classTypes.map((cls, i) => (
              <motion.div
                key={cls.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative p-8 border transition-all duration-300 ${cls.recommended
                  ? 'border-ora-gold bg-ora-charcoal'
                  : 'border-white/5 bg-ora-charcoal/30 hover:border-white/20'}`}
              >
                {cls.recommended && (
                  <span className="absolute top-4 right-4 font-jost text-[10px] tracking-[0.25em] uppercase text-ora-black bg-ora-gold px-3 py-1">
                    Populaire
                  </span>
                )}
                <div
                  className="w-16 h-1 mb-6"
                  style={{ background: cls.gradient }}
                />
                <h3 className="font-cormorant text-2xl text-white mb-1" style={{ fontFamily: 'var(--font-cormorant)' }}>{cls.name}</h3>
                <p className="font-jost text-xs text-ora-gold tracking-widest uppercase mb-4">{cls.level}</p>
                <p className="font-jost text-sm text-white/55 leading-relaxed mb-6">{cls.description}</p>
                <div className="flex items-center gap-6 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Clock size={12} className="text-ora-muted" />
                    <span className="font-jost text-xs text-white/50">{cls.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={12} className="text-ora-muted" />
                    <span className="font-jost text-xs text-white/50">Max {cls.maxStudents} pers.</span>
                  </div>
                  <span className="font-cormorant text-xl text-ora-gold ml-auto" style={{ fontFamily: 'var(--font-cormorant)' }}>
                    {cls.price}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== SCHEDULE ====== */}
      <section id="schedule" className="section-padding bg-ora-dark">
        <div className="container-site">
          <SectionHeader
            eyebrow="Planning"
            title="Cours de la Semaine"
            subtitle="Réservez à l'avance pour garantir votre place, les cours se remplissent vite !"
            align="center"
            className="mb-12"
          />

          {/* Day selector */}
          <div className="flex overflow-x-auto gap-2 pb-2 mb-8 scrollbar-hide">
            {[1, 2, 3, 4, 5, 6].map((day) => {
              const hasClasses = CLASS_SCHEDULE.some((c) => c.dayOfWeek === day)
              return (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={cn(
                    'shrink-0 px-5 py-3 font-jost text-xs tracking-widest uppercase border transition-all duration-200',
                    activeDay === day
                      ? 'border-ora-gold bg-ora-gold/10 text-ora-gold'
                      : hasClasses
                      ? 'border-white/10 text-white/60 hover:border-white/25'
                      : 'border-white/5 text-white/25 cursor-default'
                  )}
                >
                  {DAY_NAMES[day]}
                </button>
              )
            })}
          </div>

          {/* Classes for active day */}
          <div className="space-y-3">
            {dayClasses.length === 0 ? (
              <p className="font-jost text-white/30 text-center py-10">Aucun cours ce jour.</p>
            ) : (
              dayClasses.map((cls, i) => (
                <motion.div
                  key={cls.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="flex items-center gap-6 p-5 border border-white/5 hover:border-ora-gold/20 transition-colors"
                >
                  <div className="text-center shrink-0 w-16">
                    <p className="font-cormorant text-2xl text-white" style={{ fontFamily: 'var(--font-cormorant)' }}>{cls.startTime}</p>
                    <p className="font-jost text-xs text-white/30">{cls.endTime}</p>
                  </div>
                  <div
                    className="w-px h-12 shrink-0"
                    style={{ background: levelColors[cls.level] + '60' }}
                  />
                  <div className="flex-1">
                    <p className="font-jost text-sm font-medium text-white">{cls.className}</p>
                    <p className="font-jost text-xs text-white/45">{cls.instructor}</p>
                  </div>
                  <div className="hidden sm:block">
                    <span
                      className="font-jost text-[10px] tracking-widest uppercase px-2 py-1 border"
                      style={{ color: levelColors[cls.level], borderColor: levelColors[cls.level] + '40' }}
                    >
                      {levelLabels[cls.level]}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users size={12} className="text-white/30" />
                    <span className="font-jost text-xs text-white/30">{cls.capacity}</span>
                  </div>
                  <Button variant="ghost" size="sm" href={`/book?service=pilates-${cls.type}`}>
                    Réserver
                  </Button>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ====== PRICING ====== */}
      <section className="section-padding bg-ora-black">
        <div className="container-site">
          <SectionHeader
            eyebrow="Tarifs"
            title="Choisissez Votre Formule"
            align="center"
            className="mb-14"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {membershipOptions.map((opt, i) => (
              <motion.div
                key={opt.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`p-8 border ${opt.recommended
                  ? 'border-ora-gold bg-ora-charcoal'
                  : 'border-white/10 bg-ora-charcoal/40'}`}
              >
                {opt.recommended && (
                  <span className="inline-block font-jost text-[10px] tracking-[0.3em] uppercase text-ora-black bg-ora-gold px-3 py-1 mb-4">
                    Meilleure Valeur
                  </span>
                )}
                <h3 className="font-cormorant text-2xl text-white mb-2" style={{ fontFamily: 'var(--font-cormorant)' }}>{opt.name}</h3>
                <p className="font-cormorant text-4xl text-ora-gold mb-1" style={{ fontFamily: 'var(--font-cormorant)' }}>{opt.price}</p>
                <p className="font-jost text-xs text-white/40 mb-6">{opt.unit}</p>
                <ul className="space-y-2 mb-8">
                  {opt.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2">
                      <Check size={12} className="text-ora-green" />
                      <span className="font-jost text-xs text-white/60">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={opt.recommended ? 'gold' : 'secondary'}
                  size="sm"
                  href="/book?service=pilates-mat"
                  fullWidth
                  className="justify-center"
                >
                  {opt.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== SIGNUP FORM ====== */}
      <section className="section-padding bg-ora-dark">
        <div className="container-site max-w-2xl mx-auto">
          <SectionHeader
            eyebrow="Inscription"
            title="Rejoignez le Studio"
            subtitle="Remplissez ce formulaire et notre équipe vous contactera dans les 24h pour confirmer votre première session."
            align="center"
            className="mb-12"
          />

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 border border-ora-green/20 bg-ora-green/5"
            >
              <div className="w-12 h-12 rounded-full bg-ora-green/20 border border-ora-green/30 flex items-center justify-center mx-auto mb-4">
                <Check size={20} className="text-ora-green-pale" />
              </div>
              <h3 className="font-cormorant text-2xl text-white mb-2" style={{ fontFamily: 'var(--font-cormorant)' }}>
                Inscription Reçue !
              </h3>
              <p className="font-jost text-sm text-white/50">Notre équipe vous contactera très prochainement.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-jost text-xs tracking-widest uppercase text-white/50 mb-2">Prénom *</label>
                  <input {...register('firstName')} className={cn('w-full', errors.firstName && 'input-error')} placeholder="Marie" />
                  {errors.firstName && <p className="error-message">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="block font-jost text-xs tracking-widest uppercase text-white/50 mb-2">Email *</label>
                  <input {...register('email')} type="email" className={cn('w-full', errors.email && 'input-error')} placeholder="marie@email.com" />
                  {errors.email && <p className="error-message">{errors.email.message}</p>}
                </div>
              </div>
              <div>
                <label className="block font-jost text-xs tracking-widest uppercase text-white/50 mb-2">Téléphone *</label>
                <input {...register('phone')} className={cn('w-full', errors.phone && 'input-error')} placeholder="+237 6XX XXX XXX" />
                {errors.phone && <p className="error-message">{errors.phone.message}</p>}
              </div>
              <div>
                <label className="block font-jost text-xs tracking-widest uppercase text-white/50 mb-2">Votre Niveau *</label>
                <select {...register('level')} className={cn('w-full', errors.level && 'input-error')}>
                  <option value="">Sélectionner votre niveau</option>
                  <option value="beginner">Débutant(e) — Jamais pratiqué</option>
                  <option value="intermediate">Intermédiaire — Quelques cours</option>
                  <option value="advanced">Avancé(e) — Pratique régulière</option>
                </select>
                {errors.level && <p className="error-message">{errors.level.message}</p>}
              </div>
              <div>
                <label className="block font-jost text-xs tracking-widest uppercase text-white/50 mb-2">Cours Préféré *</label>
                <select {...register('preferredClass')} className={cn('w-full', errors.preferredClass && 'input-error')}>
                  <option value="">Sélectionner un cours</option>
                  <option value="mat">Mat Pilates</option>
                  <option value="reformer">Reformer Pilates</option>
                  <option value="barre">Barre Fitness</option>
                  <option value="stretch">Stretch & Mobilité</option>
                </select>
                {errors.preferredClass && <p className="error-message">{errors.preferredClass.message}</p>}
              </div>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={isSubmitting}
                fullWidth
                className="justify-center mt-2"
              >
                Envoyer ma Demande
              </Button>
            </form>
          )}
        </div>
      </section>

      {/* ====== PROMO BANNER ====== */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg, #2D5A27 0%, #3D7A35 100%)' }}>
        <div className="container-site flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <p className="font-jost text-xs tracking-[0.3em] uppercase text-white/60 mb-2">Offre Découverte</p>
            <h2 className="font-cormorant text-3xl text-white" style={{ fontFamily: 'var(--font-cormorant)' }}>
              Premier Cours à <span style={{ color: '#C4A355' }}>5 000 FCFA</span>
            </h2>
            <p className="font-jost text-sm text-white/60 mt-2">Valable pour tout nouveau membre · Réservable en ligne</p>
          </div>
          <Button variant="gold" size="lg" href="/book?service=pilates-mat" rightIcon={<ArrowRight size={14} />}>
            Profiter de l&apos;Offre
          </Button>
        </div>
      </section>
    </div>
  )
}
