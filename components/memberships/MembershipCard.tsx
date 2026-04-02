'use client'

import { Check, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/shared/Button'
import type { Membership } from '@/types'

interface MembershipCardProps {
  membership: Membership
  index?: number
  className?: string
}

export function MembershipCard({ membership, index = 0, className }: MembershipCardProps) {
  const isHighlighted = membership.highlighted

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        'relative flex flex-col rounded-sm overflow-hidden',
        'border transition-all duration-300',
        isHighlighted
          ? 'border-ora-gold bg-ora-charcoal shadow-[0_0_60px_rgba(196,163,85,0.15)]'
          : 'border-white/10 bg-ora-charcoal/50 hover:border-white/25',
        className
      )}
    >
      {/* Recommended badge */}
      {isHighlighted && (
        <div className="absolute top-0 left-0 right-0 flex justify-center">
          <span className="bg-ora-gold text-ora-black text-[10px] font-jost font-semibold tracking-[0.25em] uppercase px-6 py-1.5">
            Recommandé
          </span>
        </div>
      )}

      {/* Header */}
      <div
        className={cn(
          'px-8 pt-10 pb-8',
          isHighlighted ? 'pt-14' : ''
        )}
        style={{
          background: isHighlighted
            ? 'linear-gradient(135deg, rgba(196,163,85,0.08) 0%, transparent 60%)'
            : 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 60%)',
        }}
      >
        {/* Tier indicator dot */}
        <div
          className="w-3 h-3 rounded-full mb-4"
          style={{ backgroundColor: membership.color }}
        />

        <h3
          className="font-cormorant text-3xl font-light text-white mb-1"
          style={{ fontFamily: 'var(--font-cormorant)' }}
        >
          {membership.name}
        </h3>
        <p className="font-jost text-xs text-ora-muted tracking-widest uppercase mb-6">
          Abonnement Mensuel
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span
            className="font-cormorant text-5xl font-light"
            style={{
              color: isHighlighted ? '#C4A355' : 'white',
              fontFamily: 'var(--font-cormorant)',
            }}
          >
            {(membership.price / 1000).toLocaleString('fr-FR')}k
          </span>
          <span className="font-jost text-sm text-ora-muted">FCFA / mois</span>
        </div>

        <div
          className="w-full h-px mt-6"
          style={{
            background: isHighlighted
              ? 'linear-gradient(to right, transparent, rgba(196,163,85,0.5), transparent)'
              : 'linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent)',
          }}
        />
      </div>

      {/* Features */}
      <div className="px-8 py-6 flex-1">
        <ul className="space-y-3">
          {membership.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check
                size={14}
                className="shrink-0 mt-0.5"
                style={{ color: isHighlighted ? '#C4A355' : '#3D7A35' }}
              />
              <span className="font-jost text-sm text-white/80">{feature}</span>
            </li>
          ))}
          {membership.notIncluded?.map((feature, i) => (
            <li key={`no-${i}`} className="flex items-start gap-3 opacity-40">
              <X size={14} className="shrink-0 mt-0.5 text-ora-muted" />
              <span className="font-jost text-sm text-ora-muted line-through">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="px-8 pb-8">
        <Button
          variant={isHighlighted ? 'gold' : 'secondary'}
          size="md"
          href="/book?service=abonnement"
          fullWidth
          className="justify-center"
        >
          {membership.cta}
        </Button>
      </div>
    </motion.div>
  )
}
