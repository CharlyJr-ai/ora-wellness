'use client'

import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'
import { STATS } from '@/lib/constants'

export function StatsBar() {
  return (
    <section
      className="py-14 relative overflow-hidden"
      style={{ background: '#141414' }}
    >
      {/* Gold top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(196,163,85,0.5), transparent)',
        }}
      />
      {/* Gold bottom border */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(196,163,85,0.5), transparent)',
        }}
      />

      {/* Subtle bg decoration */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, #C4A355 0%, transparent 70%)',
        }}
      />

      <div className="container-site relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {STATS.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="flex flex-col items-center text-center"
            >
              {/* Value */}
              <div
                className="font-cormorant font-light mb-2"
                style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                  lineHeight: 1,
                  color: '#C4A355',
                }}
              >
                {stat.isText ? (
                  <span>{stat.value}</span>
                ) : (
                  <AnimatedCounter
                    to={typeof stat.value === 'number' ? stat.value : 0}
                    suffix={stat.suffix || ''}
                    duration={2000}
                  />
                )}
              </div>

              {/* Divider */}
              <div
                className="w-8 h-px my-3"
                style={{
                  background: 'linear-gradient(to right, transparent, rgba(196,163,85,0.6), transparent)',
                }}
              />

              {/* Label */}
              <p className="font-jost text-xs tracking-[0.2em] uppercase text-white/50">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
