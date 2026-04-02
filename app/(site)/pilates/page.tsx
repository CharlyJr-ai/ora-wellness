import type { Metadata } from 'next'
import PilatesContent from './PilatesContent'

export const metadata: Metadata = {
  title: 'Pilates — Move. Breathe. Transform. | ORA Wellness',
  description:
    'Studio Pilates premium à Douala. Mat Pilates et Reformer en petits groupes, instructeurs certifiés. Transformez votre corps, libérez votre esprit.',
}

export default function PilatesPage() {
  return <PilatesContent />
}
