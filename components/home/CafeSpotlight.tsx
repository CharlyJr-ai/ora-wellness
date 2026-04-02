'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Coffee, Music } from 'lucide-react'
import { Button } from '@/components/shared/Button'

export function CafeSpotlight() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #0A0A0A 0%, #141414 30%, #1E1E1E 50%, #C4A355 85%, #D4B870 100%)',
        }}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 60%, rgba(10,10,10,0.3) 100%)',
        }}
      />

      {/* Decorative circles */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: '#C4A355' }}
      />
      <div
        className="absolute right-48 top-0 w-64 h-64 rounded-full opacity-5 blur-2xl"
        style={{ background: '#D4B870' }}
      />

      <div className="container-site relative z-10 py-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block font-jost text-xs tracking-[0.4em] uppercase text-ora-gold mb-6">
              Restaurant & Bar
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-cormorant font-light text-white mb-4"
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 1.0,
            }}
          >
            ORA Café
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            style={{ transformOrigin: 'left' }}
            className="w-16 h-px bg-ora-gold/60 my-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-cormorant italic text-xl text-white/80 mb-4"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Calme et raffiné en journée · Festif et dansant en soirée
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="font-jost text-white/50 leading-relaxed mb-8 max-w-lg"
          >
            Cuisine healthy, smoothies frais et café camerounais en journée. Le soir, notre bar s&apos;anime avec cocktails artisanaux, musique live et une atmosphère unique à Bonapriso.
          </motion.p>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-6 mb-10"
          >
            <div className="flex items-center gap-2">
              <Coffee size={16} className="text-ora-gold" />
              <span className="font-jost text-sm text-white/60">Café & Cuisine Healthy</span>
            </div>
            <div className="flex items-center gap-2">
              <Music size={16} className="text-ora-gold" />
              <span className="font-jost text-sm text-white/60">Musique Live · Weekend</span>
            </div>
          </motion.div>

          {/* Price tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mb-10"
          >
            <span className="font-cormorant italic text-3xl text-ora-gold" style={{ fontFamily: 'var(--font-cormorant)' }}>
              À partir de 2 000 FCFA
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              variant="gold"
              size="lg"
              href="/book?service=cafe-reservation"
              rightIcon={<ArrowRight size={14} />}
            >
              Réserver une Table
            </Button>
            <Button variant="secondary" size="lg" href="/cafe/menu">
              Voir le Menu
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
