'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  titleColor?: string
  eyebrowColor?: string
  className?: string
  animate?: boolean
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  titleColor,
  eyebrowColor,
  className,
  animate = true,
}: SectionHeaderProps) {
  const alignStyles = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right',
  }

  const dividerAlign = {
    left: 'mr-auto',
    center: 'mx-auto',
    right: 'ml-auto',
  }

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
  }

  const Wrapper = animate ? motion.div : 'div'
  const animProps = animate
    ? {
        variants: container,
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, margin: '-50px' },
      }
    : {}

  const Item = animate ? motion.div : 'div'
  const itemAnimProps = animate ? { variants: item } : {}

  return (
    <Wrapper
      className={cn('flex flex-col', alignStyles[align], className)}
      {...animProps}
    >
      {eyebrow && (
        <Item {...itemAnimProps}>
          <span
            className={cn(
              'font-jost text-xs font-medium tracking-[0.3em] uppercase mb-3 block',
              eyebrowColor || 'text-ora-gold'
            )}
          >
            {eyebrow}
          </span>
        </Item>
      )}

      <Item {...itemAnimProps}>
        <h2
          className={cn(
            'font-cormorant font-light leading-tight',
            'text-display-md',
            titleColor || 'text-white'
          )}
          style={{ fontFamily: 'var(--font-cormorant)' }}
        >
          {title}
        </h2>
      </Item>

      <Item {...itemAnimProps}>
        <div
          className={cn(
            'w-14 h-px my-5',
            'bg-gradient-to-r from-transparent via-ora-gold to-transparent',
            dividerAlign[align]
          )}
        />
      </Item>

      {subtitle && (
        <Item {...itemAnimProps}>
          <p
            className={cn(
              'font-jost text-ora-muted leading-relaxed max-w-xl',
              align === 'center' && 'mx-auto'
            )}
          >
            {subtitle}
          </p>
        </Item>
      )}
    </Wrapper>
  )
}
