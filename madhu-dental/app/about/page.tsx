import type { Metadata } from 'next'
import { DoctorHero } from '@/components/sections/about/DoctorHero'
import { PhilosophyGrid } from '@/components/sections/about/PhilosophyGrid'
import { ClinicTour } from '@/components/sections/about/ClinicTour'
import { FadeUp } from '@/components/animations/MotionWrapper'
import Link from 'next/link'

export const metadata: Metadata = {
  description:
    'Meet Dr. S. Nihar, Chief Dental Surgeon at Madhu Dental Care in Armur. Over 20 years of cosmetic and restorative dentistry expertise with a patient-first philosophy.',
}

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      <DoctorHero />
      <PhilosophyGrid />
      <ClinicTour />

      {/* CTA Section */}
      <FadeUp className="mb-section-padding px-5 mt-24">
        <div className="max-w-4xl mx-auto bg-primary text-on-primary rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
          {/* Dot pattern */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          <h2 className="text-display-lg-mobile md:text-display-lg font-bold mb-8 relative z-10 leading-tight">
            Start Your Journey with Dr. S. Nihar
          </h2>
          <div className="flex flex-col md:flex-row gap-6 justify-center relative z-10">
            <Link
              href="/contact"
              className="bg-surface-container-lowest text-primary px-10 py-4 rounded-full font-semibold text-label-md hover:bg-white transition-colors active:scale-95"
            >
              Request a Consultation
            </Link>
            <Link
              href="tel:+919618890234"
              className="border border-white/30 text-on-primary px-10 py-4 rounded-full font-semibold text-label-md hover:bg-white/10 transition-colors active:scale-95"
            >
              Call Our Office
            </Link>
          </div>
        </div>
      </FadeUp>
    </div>
  )
}
