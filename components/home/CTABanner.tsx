'use client'

import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { Button } from '@/components/shared/Button'

const benefits = [
  'Accès à 4 espaces de bien-être',
  'Cours collectifs & coachs certifiés',
  'Soins spa de luxe inclus',
  'Communauté & événements exclusifs',
]

export function CTABanner() {
  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: '#2D5A27' }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: 'radial-gradient(ellipse at top right, #C4A355 0%, transparent 60%), radial-gradient(ellipse at bottom left, #0A0A0A 0%, transparent 50%)',
        }}
      />

      {/* Gold corner accents */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-ora-gold/20" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-ora-gold/20" />

      <div className="container-site relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left: Text */}
          <div className="text-center lg:text-left max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block font-jost text-xs tracking-[0.4em] uppercase text-ora-gold mb-4"
            >
              Rejoignez-Nous
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-cormorant font-light text-white mb-6"
              style={{
                fontFamily: 'var(--font-cormorant)',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                lineHeight: 1.1,
              }}
            >
              Rejoignez la Communauté ORA
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8"
            >
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-ora-gold/20 border border-ora-gold/40 flex items-center justify-center shrink-0">
                    <Check size={10} className="text-ora-gold" />
                  </div>
                  <span className="font-jost text-sm text-white/80">{benefit}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: CTA box */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col items-center gap-6 p-8 border border-white/10 bg-white/5 w-full max-w-sm"
            style={{ backdropFilter: 'blur(8px)' }}
          >
            <div className="text-center">
              <p className="font-cormorant italic text-white/60 text-lg mb-1" style={{ fontFamily: 'var(--font-cormorant)' }}>
                À partir de
              </p>
              <p
                className="font-cormorant font-light text-white"
                style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '3.5rem',
                  lineHeight: 1,
                  color: '#C4A355',
                }}
              >
                50k
              </p>
              <p className="font-jost text-sm text-white/50 mt-1">FCFA / mois</p>
            </div>

            <div className="w-full h-px bg-white/10" />

            <Button
              variant="gold"
              size="lg"
              href="/memberships"
              rightIcon={<ArrowRight size={14} />}
              fullWidth
              className="justify-center"
            >
              Voir les Abonnements
            </Button>

            <Button
              variant="secondary"
              size="sm"
              href="/book"
              fullWidth
              className="justify-center"
            >
              Essai Découverte
            </Button>

            <p className="font-jost text-xs text-white/30 text-center">
              Sans engagement · Annulable à tout moment
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
