import { HeroSection } from '@/components/home/HeroSection'
import { ConceptsGrid } from '@/components/home/ConceptsGrid'
import { StatsBar } from '@/components/home/StatsBar'
import { FeaturedServices } from '@/components/home/FeaturedServices'
import { TestimonialsSlider } from '@/components/home/TestimonialsSlider'
import { CafeSpotlight } from '@/components/home/CafeSpotlight'
import { InstagramFeed } from '@/components/home/InstagramFeed'
import { CTABanner } from '@/components/home/CTABanner'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ConceptsGrid />
      <StatsBar />
      <FeaturedServices />
      <TestimonialsSlider />
      <CafeSpotlight />
      <InstagramFeed />
      <CTABanner />
    </>
  )
}
