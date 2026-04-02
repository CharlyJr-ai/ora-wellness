import { cn } from '@/lib/utils'

type BadgeVariant = 'green' | 'gold' | 'muted' | 'dark' | 'outline-gold' | 'outline-green'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
  size?: 'sm' | 'md'
}

const variantStyles: Record<BadgeVariant, string> = {
  green: 'bg-ora-green/20 text-ora-green-pale border border-ora-green/30',
  gold: 'bg-ora-gold/15 text-ora-gold border border-ora-gold/30',
  muted: 'bg-white/5 text-ora-muted border border-white/10',
  dark: 'bg-ora-charcoal text-white border border-white/10',
  'outline-gold': 'bg-transparent text-ora-gold border border-ora-gold/60',
  'outline-green': 'bg-transparent text-ora-green-pale border border-ora-green/60',
}

const sizeStyles = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-3 py-1 text-xs',
}

export function Badge({ children, variant = 'gold', className, size = 'md' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-jost font-medium tracking-widest uppercase rounded-sm',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  )
}
