'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Badge } from '@/components/shared/Badge'
import { Button } from '@/components/shared/Button'

const featuredServices = [
  {
    id: 'gym',
    category: 'Gym',
    title: 'Strength Training',
    subtitle: 'Musculation & Cardio',
    description:
      'Un espace de performance conçu pour repousser vos limites. Équipements Technogym dernière génération, coachs certifiés et programmes personnalisés selon vos objectifs.',
    price: 'À partir de 50 000 FCFA/mois',
    href: '/gym',
    ctaLabel: 'Découvrir le Gym',
    gradient: 'linear-gradient(135deg, #141414 0%, #1E1E1E 30%, #2D5A27 70%, #141414 100%)',
    badgeVariant: 'green' as const,
    reverse: false,
  },
  {
    id: 'spa',
    category: 'Spa',
    title: 'Massage Relaxant',
    subtitle: 'Soin & Détente',
    description:
      'Laissez-vous emporter dans un univers de sérénité absolue. Massages aux huiles essentielles africaines, soins du visage premium et rituels hammam dans un cadre d\'exception.',
    price: 'À partir de 25 000 FCFA',
    href: '/spa',
    ctaLabel: 'Explorer le Spa',
    gradient: 'linear-gradient(135deg, #0A0A0A 0%, #141414 40%, #C4A355 80%, #1E1E1E 100%)',
    badgeVariant: 'gold' as const,
    reverse: true,
  },
  {
    id: 'pilates',
    category: 'Pilates',
    title: 'Mat Pilates',
    subtitle: 'Équilibre & Mouvement',
    description:
      'Cours collectifs et semi-privés pour tous les niveaux. Mat Pilates et Reformer avec des instructeurs certifiés internationaux. Transformez votre corps, libérez votre esprit.',
    price: 'À partir de 15 000 FCFA/session',
    href: '/pilates',
    ctaLabel: 'Voir les Cours',
    gradient: 'linear-gradient(135deg, #141414 0%, #1E1E1E 40%, #3D7A35 70%, #0A0A0A 100%)',
    badgeVariant: 'green' as const,
    reverse: false,
  },
]

export function FeaturedServices() {
  return (
    <section className="section-padding bg-ora-black overflow-hidden">
      <div className="container-site">
        <SectionHeader
          eyebrow="Services Phares"
          title="Ce Qui Nous Définit"
          subtitle="Chaque service a été conçu avec une attention extrême aux détails pour vous offrir une expérience inégalée."
          align="center"
          className="mb-20"
        />

        <div className="space-y-24">
          {featuredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${service.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-16 items-center`}
            >
              {/* Image block */}
              <motion.div
                initial={{ opacity: 0, x: service.reverse ? 60 : -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-full lg:w-1/2 relative"
              >
                <div
                  className="aspect-[4/3] w-full relative overflow-hidden"
                  style={{ background: service.gradient }}
                >
                  {/* Corner accent */}
                  <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-ora-gold/30" />
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-ora-gold/30" />

                  {/* Floating price tag */}
                  <div
                    className="absolute bottom-6 left-6 px-5 py-3"
                    style={{ background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(8px)' }}
                  >
                    <p className="font-jost text-xs text-ora-muted uppercase tracking-widest mb-0.5">
                      Tarif
                    </p>
                    <p className="font-cormorant text-lg text-ora-gold" style={{ fontFamily: 'var(--font-cormorant)' }}>
                      {service.price}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Text block */}
              <motion.div
                initial={{ opacity: 0, x: service.reverse ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-full lg:w-1/2"
              >
                <Badge variant={service.badgeVariant} className="mb-5">
                  {service.category}
                </Badge>

                <h3
                  className="font-cormorant font-light text-white mb-2"
                  style={{
                    fontFamily: 'var(--font-cormorant)',
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                  }}
                >
                  {service.title}
                </h3>

                <p className="font-jost text-sm text-ora-gold tracking-widest uppercase mb-6">
                  {service.subtitle}
                </p>

                <div className="w-10 h-px bg-ora-gold/40 mb-6" />

                <p className="font-jost text-white/60 leading-relaxed mb-8 text-base">
                  {service.description}
                </p>

                <Button
                  variant="ghost"
                  size="md"
                  href={service.href}
                  rightIcon={<ArrowRight size={14} />}
                >
                  {service.ctaLabel}
                </Button>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
