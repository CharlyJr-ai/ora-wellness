'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Check, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react'
import { MembershipCard } from '@/components/memberships/MembershipCard'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Button } from '@/components/shared/Button'
import { MEMBERSHIPS } from '@/lib/constants'
import { membershipSignupSchema, type MembershipSignupValues } from '@/lib/validations'

const FAQ_ITEMS = [
  {
    q: 'Puis-je changer de plan après la souscription ?',
    a: 'Oui, vous pouvez upgrader votre plan à tout moment. Le passage à un plan inférieur est possible en fin de période de facturation.',
  },
  {
    q: 'Y a-t-il un engagement minimum ?',
    a: 'Nos abonnements sont mensuels sans engagement long terme. Vous pouvez résilier avec un préavis de 30 jours.',
  },
  {
    q: 'Comment fonctionne l\'essai gratuit ?',
    a: 'Nous offrons une séance découverte gratuite de 2 heures pour visiter nos installations et essayer nos équipements avant de vous engager.',
  },
  {
    q: 'Les abonnements sont-ils transférables ?',
    a: 'Les abonnements sont nominatifs et non-transférables. En cas d\'impossibilité médicale, une suspension peut être accordée sur présentation d\'un certificat.',
  },
  {
    q: 'Quels modes de paiement acceptez-vous ?',
    a: 'Nous acceptons les virements bancaires, Mobile Money (MTN & Orange), les espèces et les cartes bancaires internationales.',
  },
  {
    q: 'Les cours collectifs sont-ils inclus dans tous les plans ?',
    a: 'Les cours collectifs de gym sont inclus dans tous les plans. Les cours Pilates sont inclus dès le plan Premium (4 cours/mois) et illimités avec Elite.',
  },
]

const COMPARISON_FEATURES = [
  { feature: 'Accès Gym illimité', essential: true, premium: true, elite: true },
  { feature: 'Vestiaires premium', essential: true, premium: true, elite: true },
  { feature: 'Cours collectifs gym', essential: '2/sem', premium: 'Illimité', elite: 'Illimité' },
  { feature: 'Cours Pilates', essential: false, premium: '4/mois', elite: 'Illimité' },
  { feature: 'Soins spa', essential: '10% remise', premium: '2/trimestre', elite: '1/semaine' },
  { feature: 'Coaching personnalisé', essential: false, premium: '2×/mois', elite: 'Illimité' },
  { feature: 'Accès lounge VIP', essential: false, premium: false, elite: true },
  { feature: 'Invité(e)', essential: false, premium: false, elite: '1×/mois' },
  { feature: 'Invitations événements privés', essential: false, premium: false, elite: true },
]

function ComparisonCell({ value }: { value: boolean | string }) {
  if (value === true) return <Check size={16} className="mx-auto text-ora-green" />
  if (value === false) return <span className="text-ora-muted/40 text-lg mx-auto block text-center">—</span>
  return <span className="font-jost text-xs text-ora-gold text-center block">{value}</span>
}

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      className="border-b border-white/10"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="font-jost text-sm text-white/90 group-hover:text-ora-gold transition-colors">{q}</span>
        {open ? <ChevronUp size={16} className="shrink-0 text-ora-gold" /> : <ChevronDown size={16} className="shrink-0 text-ora-muted" />}
      </button>
      {open && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="font-jost text-sm text-ora-muted pb-5 leading-relaxed"
        >
          {a}
        </motion.p>
      )}
    </motion.div>
  )
}

export default function MembershipsPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MembershipSignupValues>({
    resolver: zodResolver(membershipSignupSchema),
    defaultValues: { plan: 'premium' },
  })

  const onSubmit = async (data: MembershipSignupValues) => {
    setLoading(true)
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, service: `Abonnement ${data.plan}`, type: 'membership' }),
      })
      if (res.ok) setSubmitted(true)
    } catch {
      // handle silently
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full bg-ora-charcoal border border-white/10 text-white font-jost text-sm px-4 py-3 focus:outline-none focus:border-ora-gold transition-colors placeholder:text-ora-muted/50'
  const labelClass = 'block font-jost text-xs tracking-widest uppercase text-ora-gold mb-2'
  const errorClass = 'font-jost text-xs text-red-400 mt-1'

  return (
    <main className="bg-ora-black text-white min-h-screen">
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 px-6 text-center overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #141414 0%, #0A0A0A 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, #C4A355 0%, transparent 70%)',
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <p className="font-jost text-xs tracking-[0.3em] uppercase text-ora-gold mb-4">Abonnements ORA</p>
          <h1
            className="font-cormorant text-5xl md:text-7xl font-light text-white mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Investissez dans{' '}
            <em className="text-ora-gold italic">Votre Bien-être</em>
          </h1>
          <p className="font-jost text-base text-ora-muted max-w-xl mx-auto">
            Choisissez le plan qui correspond à votre style de vie. Sans engagement, résiliable à tout moment.
          </p>
        </motion.div>
      </section>

      {/* Cards */}
      <section className="px-6 pb-24 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MEMBERSHIPS.map((m, i) => (
            <MembershipCard key={m.id} membership={m} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center font-jost text-xs text-ora-muted mt-8"
        >
          * Prix affichés en FCFA. TVA incluse. Tarifs valables jusqu&apos;au 30 juin 2025.
        </motion.p>
      </section>

      {/* Comparison Table */}
      <section className="px-6 pb-24 max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Comparaison"
          title="Ce qui est inclus"
          align="center"
          className="mb-12"
        />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left font-jost text-xs tracking-widest uppercase text-ora-muted py-4 pr-6 w-1/2">Fonctionnalité</th>
                <th className="text-center font-jost text-xs tracking-widest uppercase text-ora-muted py-4 px-4">Essential</th>
                <th className="text-center font-jost text-xs tracking-widest uppercase text-ora-gold py-4 px-4">Premium</th>
                <th className="text-center font-jost text-xs tracking-widest uppercase text-ora-muted py-4 px-4">Elite</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_FEATURES.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.02]' : ''}`}
                >
                  <td className="font-jost text-sm text-white/80 py-4 pr-6">{row.feature}</td>
                  <td className="py-4 px-4"><ComparisonCell value={row.essential} /></td>
                  <td className="py-4 px-4 bg-ora-gold/5"><ComparisonCell value={row.premium} /></td>
                  <td className="py-4 px-4"><ComparisonCell value={row.elite} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 pb-24 max-w-3xl mx-auto">
        <SectionHeader eyebrow="Questions" title="Foire aux questions" align="center" className="mb-12" />
        <div>
          {FAQ_ITEMS.map((item, i) => (
            <FaqItem key={i} q={item.q} a={item.a} index={i} />
          ))}
        </div>
      </section>

      {/* Signup Form */}
      <section className="px-6 pb-32 max-w-2xl mx-auto">
        <SectionHeader
          eyebrow="Inscription"
          title="Rejoignez ORA Wellness"
          subtitle="Remplissez le formulaire ci-dessous. Notre équipe vous contactera dans les 24h pour finaliser votre adhésion."
          align="center"
          className="mb-12"
        />

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-ora-charcoal border border-ora-gold/30 p-12 text-center"
          >
            <div className="w-12 h-12 rounded-full bg-ora-green/20 flex items-center justify-center mx-auto mb-6">
              <Check size={20} className="text-ora-green" />
            </div>
            <h3 className="font-cormorant text-3xl text-white mb-3" style={{ fontFamily: 'var(--font-cormorant)' }}>
              Demande reçue
            </h3>
            <p className="font-jost text-sm text-ora-muted mb-6">
              Merci pour votre intérêt. Notre équipe vous contactera dans les 24h pour finaliser votre adhésion ORA.
            </p>
            <Button variant="secondary" href="/contact" size="sm">
              Nous contacter directement
            </Button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit(onSubmit)}
            className="bg-ora-charcoal border border-white/10 p-8 md:p-12 space-y-6"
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
              <label className={labelClass}>Téléphone / WhatsApp</label>
              <input {...register('phone')} type="tel" placeholder="+237 6XX XXX XXX" className={inputClass} />
              {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Plan choisi</label>
              <select {...register('plan')} className={inputClass + ' cursor-pointer'}>
                <option value="essential">ORA Essential — 50 000 FCFA/mois</option>
                <option value="premium">ORA Premium — 80 000 FCFA/mois</option>
                <option value="elite">ORA Elite — 120 000 FCFA/mois</option>
              </select>
              {errors.plan && <p className={errorClass}>{errors.plan.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Date de début souhaitée</label>
              <input {...register('startDate')} type="date" className={inputClass} />
              {errors.startDate && <p className={errorClass}>{errors.startDate.message}</p>}
            </div>
            <div className="flex items-start gap-3">
              <input
                {...register('agreeToTerms')}
                type="checkbox"
                id="terms"
                className="mt-1 w-4 h-4 accent-ora-gold cursor-pointer shrink-0"
              />
              <label htmlFor="terms" className="font-jost text-xs text-ora-muted cursor-pointer">
                J&apos;accepte les{' '}
                <a href="/legal/cgv" className="text-ora-gold hover:underline">
                  conditions générales de vente
                </a>{' '}
                d&apos;ORA Wellness.
              </label>
            </div>
            {errors.agreeToTerms && <p className={errorClass}>{errors.agreeToTerms.message}</p>}

            <Button type="submit" variant="gold" size="lg" fullWidth loading={loading} rightIcon={<ArrowRight size={16} />}>
              Envoyer ma demande
            </Button>
          </motion.form>
        )}
      </section>
    </main>
  )
}
