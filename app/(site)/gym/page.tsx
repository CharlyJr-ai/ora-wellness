import type { Metadata } from 'next'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Check, Clock, Dumbbell, Users, Target, ChevronDown, ArrowRight, Shield } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Button } from '@/components/shared/Button'
import { Badge } from '@/components/shared/Badge'
import { FAQ_GYM, SITE_SETTINGS } from '@/lib/constants'
import GymContent from './GymContent'

export const metadata: Metadata = {
  title: 'Gym — Musculation & Cardio | ORA Wellness',
  description:
    'Salle de gym premium à Bonapriso, Douala. Équipements Technogym, coachs certifiés, programmes personnalisés. Rejoignez ORA Gym dès 50 000 FCFA/mois.',
}

export default function GymPage() {
  return <GymContent />
}
