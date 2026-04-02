import type { Metadata } from 'next'
import CafeContent from './CafeContent'

export const metadata: Metadata = {
  title: 'Café & Restaurant — ORA Café | ORA Wellness',
  description:
    'ORA Café à Bonapriso, Douala. Cuisine healthy, smoothies, cocktails artisanaux. Calme et raffiné en journée, festif le soir. Réservez votre table.',
}

export default function CafePage() {
  return <CafeContent />
}
