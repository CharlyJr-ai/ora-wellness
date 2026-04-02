'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/shared/Button'

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18, delayChildren: 0.3 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  }

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video / Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #0A0A0A 0%, #1E1E1E 25%, #2D5A27 55%, #141414 80%, #0A0A0A 100%)',
          }}
        />
        {/* Grain texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          }}
        />
        {/* Dark overlay gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0.2) 40%, rgba(10,10,10,0.6) 80%, rgba(10,10,10,0.95) 100%)',
          }}
        />
        {/* Side vignettes */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 40%, rgba(10,10,10,0.7) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-site text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          {/* Eyebrow */}
          <motion.div variants={item}>
            <span className="inline-block font-jost text-xs tracking-[0.4em] uppercase text-ora-gold mb-8">
              Bonapriso · Douala · Cameroun
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={item}
            className="font-cormorant font-light text-white mb-2"
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(4rem, 12vw, 9rem)',
              lineHeight: 0.95,
              letterSpacing: '-0.02em',
            }}
          >
            <span style={{ color: '#C4A355' }}>ORA</span>
          </motion.h1>

          <motion.h2
            variants={item}
            className="font-cormorant font-light italic text-white/90 mb-8"
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(1.8rem, 5vw, 3.5rem)',
              lineHeight: 1.1,
              letterSpacing: '0.05em',
            }}
          >
            Wellness
          </motion.h2>

          {/* Divider */}
          <motion.div variants={item} className="flex items-center justify-center gap-6 mb-10">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-ora-gold/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-ora-gold/60" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-ora-gold/60" />
          </motion.div>

          {/* Subtitles */}
          <motion.div variants={item} className="mb-3">
            <p
              className="font-cormorant italic text-xl text-white/80"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              L&apos;art du bien-être à Douala
            </p>
          </motion.div>
          <motion.div variants={item} className="mb-12">
            <p className="font-jost text-sm tracking-widest text-white/40 uppercase">
              The art of wellness in Douala
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button variant="primary" size="lg" href="/book">
              Réserver une Session
            </Button>
            <Button variant="secondary" size="lg" href="/memberships">
              Voir les Abonnements
            </Button>
          </motion.div>

          {/* Service pills */}
          <motion.div
            variants={item}
            className="flex flex-wrap justify-center gap-3 mt-12"
          >
            {['Gym', 'Spa', 'Pilates', 'Café'].map((s) => (
              <span
                key={s}
                className="font-jost text-xs tracking-widest text-white/30 px-4 py-1.5 border border-white/10"
              >
                {s}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToContent}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/30 hover:text-ora-gold transition-colors"
        aria-label="Défiler vers le bas"
      >
        <span className="font-jost text-[10px] tracking-[0.3em] uppercase">Découvrir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  )
}
