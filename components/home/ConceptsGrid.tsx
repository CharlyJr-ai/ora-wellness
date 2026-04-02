'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Dumbbell, Sparkles, Activity, Coffee, ArrowUpRight } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'

const concepts = [
  {
    id: 'gym',
    name: 'Gym',
    tagline: 'Force & Performance',
    description: 'Équipements premium dernière génération, coachs certifiés, programmes personnalisés.',
    href: '/gym',
    icon: Dumbbell,
    gradient: 'linear-gradient(135deg, #141414 0%, #1E1E1E 40%, #2D5A27 100%)',
    accentColor: '#3D7A35',
  },
  {
    id: 'spa',
    name: 'Spa',
    tagline: 'Sérénité & Soins',
    description: 'Soins du corps et du visage, massages thérapeutiques, rituels africains.',
    href: '/spa',
    icon: Sparkles,
    gradient: 'linear-gradient(135deg, #1E1E1E 0%, #141414 40%, #C4A355 100%)',
    accentColor: '#C4A355',
  },
  {
    id: 'pilates',
    name: 'Pilates',
    tagline: 'Équilibre & Mouvement',
    description: 'Mat Pilates et Reformer en petits groupes, instructeurs certifiés internationaux.',
    href: '/pilates',
    icon: Activity,
    gradient: 'linear-gradient(135deg, #141414 0%, #2D5A27 60%, #0A0A0A 100%)',
    accentColor: '#3D7A35',
  },
  {
    id: 'cafe',
    name: 'Café & Bar',
    tagline: 'Saveurs & Ambiance',
    description: 'Cuisine healthy en journée, cocktails raffinés le soir, musique live les weekends.',
    href: '/cafe',
    icon: Coffee,
    gradient: 'linear-gradient(135deg, #0A0A0A 0%, #141414 50%, #D4B870 100%)',
    accentColor: '#D4B870',
  },
]

export function ConceptsGrid() {
  return (
    <section className="section-padding bg-ora-black">
      <div className="container-site">
        <SectionHeader
          eyebrow="Notre Univers"
          title="Quatre Expériences, Un Seul Lieu"
          subtitle="ORA Wellness réunit sous un même toit tout ce qu'il vous faut pour prendre soin de votre corps et de votre esprit."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
          {concepts.map((concept, index) => {
            const Icon = concept.icon
            return (
              <motion.div
                key={concept.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                <Link href={concept.href} className="group block relative overflow-hidden h-80 lg:h-96">
                  {/* Background */}
                  <div
                    className="absolute inset-0 transition-transform duration-700 ease-luxury group-hover:scale-105"
                    style={{ background: concept.gradient }}
                  />

                  {/* Overlay on hover */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(135deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.1) 100%)`,
                    }}
                  />

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    {/* Top: Icon + arrow */}
                    <div className="flex items-start justify-between">
                      <div
                        className="w-12 h-12 flex items-center justify-center border"
                        style={{
                          borderColor: `${concept.accentColor}40`,
                          background: `${concept.accentColor}15`,
                          color: concept.accentColor,
                        }}
                      >
                        <Icon size={22} />
                      </div>

                      <div
                        className="w-10 h-10 flex items-center justify-center border border-white/10 text-white/30 group-hover:text-white group-hover:border-white/40 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                      >
                        <ArrowUpRight size={16} />
                      </div>
                    </div>

                    {/* Bottom: Text */}
                    <div>
                      <p
                        className="font-jost text-xs tracking-[0.25em] uppercase mb-2"
                        style={{ color: concept.accentColor }}
                      >
                        {concept.tagline}
                      </p>
                      <h3
                        className="font-cormorant text-4xl font-light text-white mb-3"
                        style={{ fontFamily: 'var(--font-cormorant)' }}
                      >
                        {concept.name}
                      </h3>
                      <p className="font-jost text-sm text-white/50 leading-relaxed max-w-xs group-hover:text-white/70 transition-colors duration-300">
                        {concept.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
