'use client'

import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { FadeUp, StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'

const checklist = [
  'Personalized Treatment Planning',
  'Strict Hygiene Standards (Class B Sterilization)',
  'Conservative & Gentle Care Protocols',
]

export function AboutTeaser() {
  return (
    <section id="about" className="py-section-padding bg-surface-container-low overflow-hidden">
      <div className="max-w-container-max mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Image */}
          <FadeUp className="relative">
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative">
              <Image
                src="https://res.cloudinary.com/dybpntnhv/image/upload/v1782888495/f9773d80-5125-494b-bf3e-5e150e158066.png"
                alt="Dr. Nihar at Madhu Dental Care clinic"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeUp>

          {/* Content */}
          <FadeUp delay={0.15}>
            <span className="text-label-md font-medium text-primary uppercase tracking-[0.2em] mb-6 block">
              Our Philosophy
            </span>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-semibold text-primary mb-8 leading-tight">
              Honest Dental Care Rooted in Safety & Compassion
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-8 leading-relaxed">
              At Madhu Dental Care, we focus on providing straightforward, dependable dental care for your entire family. 
              Dr. Nihar and our dedicated team prioritize patient comfort and safety, ensuring that you understand every 
              step of your treatment in a supportive, friendly environment.
            </p>

            <StaggerContainer className="space-y-5 mb-12">
              {checklist.map((item) => (
                <StaggerItem key={item} className="flex gap-4 items-start">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-body-md font-medium text-on-surface">{item}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <Link
              href="/about"
              className="inline-flex px-8 py-4 bg-primary text-on-primary rounded-full text-label-md font-semibold hover:shadow-xl transition-all active:scale-95"
            >
              Discover Our Story
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
