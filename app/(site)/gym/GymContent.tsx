'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Check, Clock, Dumbbell, Users, Target, ChevronDown, ArrowRight, Shield, Zap } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Button } from '@/components/shared/Button'
import { Badge } from '@/components/shared/Badge'
import { FAQ_GYM, SITE_SETTINGS } from '@/lib/constants'

const equipment = [
  {
    name: 'Musculation',
    description: 'Machines Technogym, racks de squat, bancs inclinables, câbles multifonctionnels.',
    icon: Dumbbell,
    gradient: 'linear-gradient(135deg, #141414 0%, #2D5A27 100%)',
  },
  {
    name: 'Cardio',
    description: 'Tapis de course, vélos elliptiques, rameurs, vélos stationnaires dernière génération.',
    icon: Zap,
    gradient: 'linear-gradient(135deg, #1E1E1E 0%, #3D7A35 100%)',
  },
  {
    name: 'Free Weights',
    description: 'Haltères de 2 à 60kg, kettlebells, médecine balls, barres olympiques.',
    icon: Target,
    gradient: 'linear-gradient(135deg, #141414 0%, #2D5A27 70%, #C4A355 100%)',
  },
  {
    name: 'Fonctionnel',
    description: 'TRX, battle ropes, boîtes de pliométrie, barres de traction, espace HIIT.',
    icon: Shield,
    gradient: 'linear-gradient(135deg, #0A0A0A 0%, #1E1E1E 50%, #3D7A35 100%)',
  },
]

const membershipPreviews = [
  { name: 'Essential', price: '50 000', features: ['Gym illimité', 'Vestiaires premium', '2 cours/semaine', 'Évaluation fitness'] },
  { name: 'Premium', price: '80 000', features: ['Gym illimité', 'Cours illimités', '2 soins spa/trimestre', 'Coaching 2×/mois'], recommended: true },
  { name: 'Elite', price: '120 000', features: ['Tout illimité', 'Spa 1×/semaine', 'Coaching illimité', 'Accès VIP lounge'] },
]

const hours = [
  { day: 'Lundi – Vendredi', time: '06h00 – 22h00' },
  { day: 'Samedi', time: '07h00 – 20h00' },
  { day: 'Dimanche', time: '08h00 – 18h00' },
  { day: 'Jours Fériés', time: '08h00 – 16h00' },
]

const galleryGradients = [
  'linear-gradient(135deg, #141414 0%, #2D5A27 60%, #C4A355 100%)',
  'linear-gradient(135deg, #1E1E1E 0%, #141414 50%, #3D7A35 100%)',
  'linear-gradient(135deg, #0A0A0A 0%, #2D5A27 80%, #141414 100%)',
  'linear-gradient(135deg, #141414 0%, #1E1E1E 40%, #C4A355 80%, #2D5A27 100%)',
  'linear-gradient(135deg, #1E1E1E 0%, #3D7A35 50%, #0A0A0A 100%)',
  'linear-gradient(135deg, #0A0A0A 0%, #141414 60%, #2D5A27 100%)',
]

export default function GymContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="bg-ora-black">
      {/* ====== HERO ====== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #1E1E1E 30%, #2D5A27 65%, #141414 100%)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.5) 60%, rgba(10,10,10,0.2) 100%)' }}
        />
        <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-ora-gold/40 to-transparent" />

        <div className="container-site relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-3xl"
          >
            <Badge variant="green" className="mb-6">Performance & Force</Badge>
            <h1
              className="font-cormorant font-light text-white mb-6"
              style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(3rem, 7vw, 6rem)', lineHeight: 0.95 }}
            >
              ORA<br />
              <span style={{ color: '#C4A355' }}>Gym</span>
            </h1>
            <p className="font-jost text-white/60 text-lg leading-relaxed mb-10 max-w-xl">
              Un espace de performance conçu pour repousser vos limites. Équipements Technogym premium, coachs certifiés et programmes sur mesure dans un environnement d&apos;exception.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" href="/book?service=gym-visite">
                Visiter le Gym
              </Button>
              <Button variant="secondary" size="lg" href="/memberships">
                Voir les Tarifs
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Stats overlay */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/5">
          <div className="container-site">
            <div className="grid grid-cols-3 divide-x divide-white/5">
              {[
                { value: '500m²', label: 'Surface' },
                { value: '100+', label: 'Équipements' },
                { value: '16h/j', label: 'Ouvert' },
              ].map((s, i) => (
                <div key={i} className="py-5 px-6 bg-ora-dark/80 backdrop-blur-sm text-center">
                  <p className="font-cormorant text-2xl text-ora-gold" style={{ fontFamily: 'var(--font-cormorant)' }}>{s.value}</p>
                  <p className="font-jost text-xs text-white/40 tracking-widest uppercase">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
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
              <div
                className="aspect-[4/3] relative"
                style={{ background: 'linear-gradient(135deg, #141414 0%, #2D5A27 50%, #C4A355 100%)' }}
              >
                <div className="absolute top-4 left-4 w-10 h-10 border-t border-l border-ora-gold/30" />
                <div className="absolute bottom-4 right-4 w-10 h-10 border-b border-r border-ora-gold/30" />
                <div
                  className="absolute bottom-6 right-6 px-5 py-3"
                  style={{ background: 'rgba(10,10,10,0.9)' }}
                >
                  <p className="font-cormorant text-2xl text-ora-gold" style={{ fontFamily: 'var(--font-cormorant)' }}>3+ ans</p>
                  <p className="font-jost text-xs text-white/50 tracking-widest uppercase">D&apos;excellence</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <SectionHeader
                eyebrow="Notre Approche"
                title="Plus qu'une Salle de Sport"
                align="left"
                animate={false}
              />
              <p className="font-jost text-white/60 leading-relaxed mt-6 mb-6">
                Chez ORA, nous croyons que la performance est autant mentale que physique. Nos coachs certifiés travaillent avec vous pour créer un programme adapté à vos objectifs et à votre style de vie.
              </p>
              <p className="font-jost text-white/60 leading-relaxed mb-8">
                Chaque détail de notre gym a été pensé pour vous offrir une expérience premium : vestiaires de luxe, équipements dernière génération et atmosphère motivante.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {['Coachs certifiés', 'Programmes personnalisés', 'Suivi nutritionnel', 'Évaluation mensuelle'].map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check size={14} className="text-ora-green" />
                    <span className="font-jost text-sm text-white/70">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====== EQUIPMENT ====== */}
      <section className="section-padding bg-ora-black">
        <div className="container-site">
          <SectionHeader
            eyebrow="Équipements"
            title="Technologie au Service de la Performance"
            subtitle="Nos équipements sont sélectionnés parmi les meilleures marques mondiales pour garantir efficacité et confort."
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {equipment.map((eq, index) => {
              const Icon = eq.icon
              return (
                <motion.div
                  key={eq.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative overflow-hidden border border-white/5 hover:border-ora-gold/20 transition-all duration-300 group"
                >
                  <div
                    className="absolute inset-0 opacity-60"
                    style={{ background: eq.gradient }}
                  />
                  <div className="relative p-8">
                    <div className="w-12 h-12 border border-ora-gold/20 flex items-center justify-center mb-5 text-ora-gold group-hover:border-ora-gold/50 transition-colors">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-cormorant text-2xl text-white mb-3" style={{ fontFamily: 'var(--font-cormorant)' }}>{eq.name}</h3>
                    <p className="font-jost text-sm text-white/55 leading-relaxed">{eq.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ====== HOURS ====== */}
      <section className="section-padding bg-ora-dark">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <SectionHeader
                eyebrow="Horaires"
                title="Quand Vous Le Souhaitez"
                align="left"
                animate={false}
              />
              <div className="mt-10 space-y-4">
                {hours.map((h, i) => (
                  <div key={i} className="flex items-center justify-between py-4 border-b border-white/5">
                    <div className="flex items-center gap-3">
                      <Clock size={14} className="text-ora-gold" />
                      <span className="font-jost text-sm text-white/70">{h.day}</span>
                    </div>
                    <span className="font-cormorant text-lg text-white" style={{ fontFamily: 'var(--font-cormorant)' }}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeader
                eyebrow="Coaching"
                title="Des Pros à Vos Côtés"
                align="left"
                animate={false}
              />
              <p className="font-jost text-white/55 leading-relaxed mt-6 mb-6">
                Nos coachs sont disponibles pour des sessions individuelles ou semi-privées. Chaque programme est construit autour de vos objectifs spécifiques.
              </p>
              <div className="space-y-4">
                {[
                  { service: 'Session individuelle (1h)', price: '35 000 FCFA' },
                  { service: 'Pack 5 sessions', price: '150 000 FCFA' },
                  { service: 'Pack 10 sessions', price: '280 000 FCFA' },
                ].map((p, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="font-jost text-sm text-white/60">{p.service}</span>
                    <span className="font-cormorant text-lg text-ora-gold" style={{ fontFamily: 'var(--font-cormorant)' }}>
                      {p.price}
                    </span>
                  </div>
                ))}
              </div>
              <Button variant="ghost" size="md" href="/book?service=gym-coaching" className="mt-8" rightIcon={<ArrowRight size={14} />}>
                Réserver un Coach
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ====== MEMBERSHIP PREVIEW ====== */}
      <section className="section-padding bg-ora-black">
        <div className="container-site">
          <SectionHeader
            eyebrow="Abonnements"
            title="Choisissez Votre Parcours"
            align="center"
            className="mb-14"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {membershipPreviews.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`p-8 border transition-all duration-300 ${plan.recommended
                  ? 'border-ora-gold bg-ora-charcoal'
                  : 'border-white/10 bg-ora-charcoal/50 hover:border-white/25'}`}
              >
                {plan.recommended && (
                  <span className="inline-block font-jost text-[10px] tracking-[0.3em] uppercase text-ora-black bg-ora-gold px-3 py-1 mb-4">
                    Recommandé
                  </span>
                )}
                <h3 className="font-cormorant text-2xl text-white mb-1" style={{ fontFamily: 'var(--font-cormorant)' }}>{plan.name}</h3>
                <p className="font-cormorant text-4xl text-ora-gold mb-6" style={{ fontFamily: 'var(--font-cormorant)' }}>{plan.price}k <span className="text-lg text-white/40">FCFA</span></p>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2">
                      <Check size={12} className="text-ora-green" />
                      <span className="font-jost text-xs text-white/60">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/memberships" className="font-jost text-xs tracking-widest uppercase text-ora-gold hover:text-white transition-colors">
                  En savoir plus →
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Button variant="primary" size="lg" href="/memberships">
              Voir Tous les Abonnements
            </Button>
          </div>
        </div>
      </section>

      {/* ====== GALLERY ====== */}
      <section className="section-padding bg-ora-dark">
        <div className="container-site">
          <SectionHeader eyebrow="Galerie" title="Découvrez l'Espace" align="center" className="mb-12" />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {galleryGradients.map((g, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="aspect-square"
                style={{ background: g }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ====== FAQ ====== */}
      <section className="section-padding bg-ora-black">
        <div className="container-site max-w-3xl mx-auto">
          <SectionHeader eyebrow="FAQ" title="Questions Fréquentes" align="center" className="mb-12" />
          <div className="space-y-2">
            {FAQ_GYM.map((faq, i) => (
              <div key={i} className="border border-white/5 overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/2 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-jost text-sm text-white/80 pr-8">{faq.question}</span>
                  <ChevronDown
                    size={16}
                    className={`text-ora-gold shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 font-jost text-sm text-white/50 leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== BOOKING CTA ====== */}
      <section className="py-20" style={{ background: '#2D5A27' }}>
        <div className="container-site text-center">
          <h2
            className="font-cormorant font-light text-white mb-4"
            style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Prêt(e) à Commencer ?
          </h2>
          <p className="font-jost text-white/60 mb-8">Rejoignez ORA Gym et transformez votre routine fitness.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="lg" href="/book?service=gym-visite">
              Réserver une Visite
            </Button>
            <Button variant="secondary" size="lg" href="/contact">
              Nous Contacter
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
