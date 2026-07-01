import type { Metadata } from 'next'
import { HeroSection } from '@/components/sections/home/HeroSection'
import { TrustBar } from '@/components/sections/home/TrustBar'
import { ServicesCarousel } from '@/components/sections/home/ServicesCarousel'
import { AboutTeaser } from '@/components/sections/home/AboutTeaser'
import { ReviewsSlider } from '@/components/sections/contact/ReviewsSlider'

export const metadata: Metadata = {
  description:
    'Experience premium dental care at Madhu Dental Care, the best dental clinic in Armur, Telangana. Boutique excellence in dentistry using advanced technology for your perfect smile.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesCarousel />
      <AboutTeaser />
      <ReviewsSlider />
    </>
  )
}
