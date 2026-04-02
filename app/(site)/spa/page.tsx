import type { Metadata } from 'next'
import SpaContent from './SpaContent'

export const metadata: Metadata = {
  title: 'Spa — Votre Sanctuaire en Ville | ORA Wellness',
  description:
    'Spa de luxe à Bonapriso, Douala. Massages, soins du visage, rituel hammam, enveloppements. Votre sanctuaire de bien-être au cœur de Douala.',
}

export default function SpaPage() {
  return <SpaContent />
}
