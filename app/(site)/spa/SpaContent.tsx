'use client'

import { motion } from 'framer-motion'
import { Sparkles, Clock, Star, ArrowRight, Check } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Button } from '@/components/shared/Button'
import { Badge } from '@/components/shared/Badge'

const services = [
  {
    name: 'Massages',
    items: ['Massage Relaxant (60 min)', 'Massage Sportif (60 min)', 'Massage Aux Pierres Chaudes (90 min)', 'Massage Duo (60 min)'],
    priceFrom: '25 000',
    gradient: 'linear-gradient(135deg, #141414 0%, #C4A355 100%)',
  },
  {
    name: 'Soins Visage',
    items: ['Soin Visage Hydratant (60 min)', 'Soin Visage Anti-Âge (75 min)', 'Soin Visage Éclat (60 min)', 'Nettoyage & Gommage (45 min)'],
    priceFrom: '20 000',
    gradient: 'linear-gradient(135deg, #1E1E1E 0%, #D4B870 100%)',
  },
  {
    name: 'Corps & Rituels',
    items: ['Rituel Hammam (90 min)', 'Enveloppement Corps (60 min)', 'Gommage Corps (45 min)', 'Soin Corps Complet (120 min)'],
    priceFrom: '30 000',
    gradient: 'linear-gradient(135deg, #0A0A0A 0%, #C4A355 60%, #2D5A27 100%)',
  },
  {
    name: 'Packages',
    items: ['Duo Amoureux (2h30)', 'Journée Détente Totale (4h)', 'Package Mariée', 'Weekend Wellness'],
    priceFrom: '60 000',
    gradient: 'linear-gradient(135deg, #141414 0%, #1E1E1E 40%, #C4A355 80%, #141414 100%)',
  },
]

const treatments = [
  {
    name: 'Massage Relaxant Signature',
    duration: '60 ou 90 min',
    price: '25 000 FCFA',
    description: 'Notre massage phare aux huiles essentielles africaines. Tensions musculaires dissoutes, esprit libéré. Un voyage sensoriel unique.',
    benefits: ['Libère les tensions', 'Améliore la circulation', 'Réduit le stress', 'Favorise le sommeil'],
    gradient: 'linear-gradient(135deg, #141414 0%, #C4A355 60%, #1E1E1E 100%)',
  },
  {
    name: 'Rituel Hammam Marocain',
    duration: '90 min',
    price: '35 000 FCFA',
    description: 'Rituel traditionnel authentique: savon noir, gant kessa, ghassoul. La peau est purifiée, régénérée, resplendissante.',
    benefits: ['Purification profonde', 'Peau régénérée', 'Relaxation totale', 'Tradition préservée'],
    gradient: 'linear-gradient(135deg, #0A0A0A 0%, #D4B870 50%, #141414 100%)',
  },
  {
    name: 'Soin Visage Premium Anti-Âge',
    duration: '75 min',
    price: '30 000 FCFA',
    description: 'Protocole complet avec produits cosmétiques de luxe. Nettoyage, gommage enzymatique, masque collagène, modelage et sérum actif.',
    benefits: ['Éclat immédiat', 'Hydratation profonde', 'Action anti-âge', 'Teint unifié'],
    gradient: 'linear-gradient(135deg, #1E1E1E 0%, #C4A355 40%, #0A0A0A 100%)',
  },
  {
    name: 'Soin Corps Complet',
    duration: '120 min',
    price: '55 000 FCFA',
    description: 'L\'expérience spa absolue: gommage complet, enveloppement aromatique et massage relaxant enchainés pour un résultat exceptionnel.',
    benefits: ['Expérience complète', 'Peau transformée', 'Détente profonde', 'Résultats durables'],
    gradient: 'linear-gradient(135deg, #141414 0%, #1E1E1E 30%, #C4A355 70%, #2D5A27 100%)',
  },
]

export default function SpaContent() {
  return (
    <div className="bg-ora-black">
      {/* ====== HERO ====== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #141414 30%, #C4A355 65%, #1E1E1E 100%)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.6) 60%, rgba(10,10,10,0.2) 100%)' }}
        />

        <div className="container-site relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-2xl"
          >
            <Badge variant="gold" className="mb-6">Spa & Bien-Être</Badge>
            <h1
              className="font-cormorant font-light text-white mb-4"
              style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(3rem, 7vw, 6rem)', lineHeight: 0.95 }}
            >
              Votre Sanctuaire<br />
              <span style={{ color: '#C4A355' }}>en Ville</span>
            </h1>

            <div className="w-16 h-px my-8" style={{ background: 'linear-gradient(to right, #C4A355, transparent)' }} />

            <p className="font-cormorant italic text-2xl text-white/70 mb-4" style={{ fontFamily: 'var(--font-cormorant)' }}>
              Your Sanctuary in the City
            </p>
            <p className="font-jost text-white/55 text-base leading-relaxed mb-10 max-w-lg">
              Laissez le monde s&apos;effacer. Dans nos cabines de soins conçues pour l&apos;intimité totale, chaque traitement devient un voyage vers vous-même.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="gold" size="lg" href="/book?service=spa-massage">
                Réserver un Soin
              </Button>
              <Button variant="secondary" size="lg" href="#services">
                Voir les Soins
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====== SERVICES GRID ====== */}
      <section id="services" className="section-padding bg-ora-dark">
        <div className="container-site">
          <SectionHeader
            eyebrow="Menu des Soins"
            title="Une Offre Complète pour Chaque Besoin"
            subtitle="Du massage relaxant aux rituels corps complets, chaque soin est dispensé par des thérapeutes certifiés."
            align="center"
            className="mb-16"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative overflow-hidden border border-white/5 hover:border-ora-gold/20 transition-all duration-300 group"
              >
                <div className="absolute top-0 left-0 right-0 h-24" style={{ background: cat.gradient }} />
                <div className="relative mt-16 p-6 bg-ora-charcoal">
                  <h3 className="font-cormorant text-xl text-white mb-3" style={{ fontFamily: 'var(--font-cormorant)' }}>{cat.name}</h3>
                  <ul className="space-y-1 mb-4">
                    {cat.items.map((item, j) => (
                      <li key={j} className="font-jost text-xs text-white/50 leading-relaxed">{item}</li>
                    ))}
                  </ul>
                  <p className="font-cormorant text-lg text-ora-gold" style={{ fontFamily: 'var(--font-cormorant)' }}>
                    Dès {cat.priceFrom} FCFA
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== EXPERIENCE ====== */}
      <section className="section-padding bg-ora-black">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <SectionHeader
                eyebrow="L'Expérience ORA Spa"
                title="Chaque Détail Compte"
                align="left"
                animate={false}
              />
              <p className="font-jost text-white/55 leading-relaxed mt-8 mb-6">
                Nos cabines sont des havres de paix où le temps s&apos;arrête. Lumière tamisée, huiles bio sélectionnées, musique apaisante — tout est conçu pour élever votre expérience.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Sparkles, title: 'Produits Premium', desc: 'Cosmétiques de luxe bio sélectionnés' },
                  { icon: Star, title: 'Thérapeutes Certifiés', desc: 'Formation internationale, expertise locale' },
                  { icon: Clock, title: 'Temps Dédié', desc: 'Accueil 15min avant chaque soin' },
                ].map((item, i) => {
                  const Icon = item.icon
                  return (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-10 h-10 border border-ora-gold/30 flex items-center justify-center shrink-0 mt-1">
                        <Icon size={16} className="text-ora-gold" />
                      </div>
                      <div>
                        <p className="font-jost text-sm font-medium text-white mb-0.5">{item.title}</p>
                        <p className="font-jost text-xs text-white/45">{item.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="aspect-square relative"
              style={{ background: 'linear-gradient(135deg, #1E1E1E 0%, #C4A355 50%, #141414 100%)' }}
            >
              <div className="absolute top-6 left-6 w-12 h-12 border-t border-l border-white/20" />
              <div className="absolute bottom-6 right-6 w-12 h-12 border-b border-r border-white/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="font-cormorant italic text-2xl text-white/60 text-center px-12" style={{ fontFamily: 'var(--font-cormorant)' }}>
                  &ldquo;Un moment pour soi,<br />un retour à l&apos;essentiel.&rdquo;
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====== FEATURED TREATMENTS ====== */}
      <section className="section-padding bg-ora-dark">
        <div className="container-site">
          <SectionHeader
            eyebrow="Soins Phares"
            title="Nos Signatures Spa"
            subtitle="Quatre soins incontournables sélectionnés par notre équipe de thérapeutes."
            align="center"
            className="mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {treatments.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex gap-6 p-6 border border-white/5 hover:border-ora-gold/20 transition-all duration-300 group"
              >
                <div
                  className="w-24 h-24 shrink-0"
                  style={{ background: t.gradient }}
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2 gap-3">
                    <h3 className="font-cormorant text-xl text-white" style={{ fontFamily: 'var(--font-cormorant)' }}>{t.name}</h3>
                    <span className="font-cormorant text-lg text-ora-gold shrink-0" style={{ fontFamily: 'var(--font-cormorant)' }}>{t.price}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock size={11} className="text-ora-muted" />
                    <span className="font-jost text-xs text-ora-muted">{t.duration}</span>
                  </div>
                  <p className="font-jost text-xs text-white/50 leading-relaxed mb-4">{t.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {t.benefits.map((b, j) => (
                      <span key={j} className="font-jost text-[10px] tracking-widest uppercase text-ora-green-pale/50 border border-ora-green/20 px-2 py-0.5">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== BOOKING CTA ====== */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #1E1E1E 50%, #C4A355 100%)' }}
      >
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(10,10,10,0.75)' }}
        />
        <div className="container-site relative z-10 text-center">
          <h2
            className="font-cormorant font-light text-white mb-4"
            style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Votre Soin Vous Attend
          </h2>
          <p className="font-jost text-white/55 mb-10 max-w-md mx-auto">
            Réservez votre expérience spa dès maintenant. Nous vous recommandons d&apos;arriver 15 minutes avant votre rendez-vous.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="lg" href="/book?service=spa-massage" rightIcon={<ArrowRight size={14} />}>
              Réserver un Soin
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
