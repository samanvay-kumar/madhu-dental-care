import type { Metadata } from 'next'
import { FadeUp } from '@/components/animations/MotionWrapper'
import { ServicesBentoGrid } from '@/components/sections/services/ServicesBentoGrid'
import { TechSection } from '@/components/sections/services/TechSection'
import { ServicesCTA } from '@/components/sections/services/ServicesCTA'

export const metadata: Metadata = {
  description:
    'Explore premium dental services at Madhu Dental Care, the leading dentist in Armur. Specializing in Root Canal, Dental Implants, Smile Design, Cosmetic Dentistry, and more.',
}

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24">
      {/* Page header */}
      <FadeUp className="max-w-container-max mx-auto px-5 md:px-16 mb-24 text-center">
        <h1 className="text-display-lg-mobile md:text-display-lg font-bold text-on-background mb-6">
          Our Expertise
        </h1>
        <p className="text-body-lg text-on-secondary-container max-w-2xl mx-auto leading-relaxed">
          Providing specialized dental treatments designed to restore your oral health and keep you smiling comfortably. 
          We use modern, safe diagnostic equipment to offer transparent, reliable care in Armur.
        </p>
      </FadeUp>

      <ServicesBentoGrid />
      <TechSection />
      <ServicesCTA />
    </div>
  )
}
