'use client'

import Image from 'next/image'
import { ScanLine, Camera } from 'lucide-react'
import { FadeUp } from '@/components/animations/MotionWrapper'

const techItems = [
  {
    icon: ScanLine,
    title: 'Digital X-rays',
    description:
      '90% less radiation than traditional methods with instant, high-definition results for accurate diagnosis.',
  },
  {
    icon: Camera,
    title: 'Intraoral Camera',
    description:
      'See exactly what we see. High-resolution internal imaging that helps you understand your oral health better.',
  },
]

export function TechSection() {
  return (
    <section className="bg-surface-container-low py-32">
      <div className="max-w-container-max mx-auto px-5 md:px-16">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          {/* Text side */}
          <FadeUp className="w-full md:w-1/2">
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-semibold text-on-background mb-8 leading-tight">
              Advanced Dental Technology
            </h2>
            <p className="text-body-lg text-on-secondary-container mb-12 leading-relaxed">
              Our clinic is equipped with the latest diagnostic and treatment
              tools to ensure precision and comfort at every step of your
              journey.
            </p>
            <div className="space-y-8">
              {techItems.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-6 items-start">
                  <div className="p-3 bg-primary/5 rounded-full shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2 text-on-surface">{title}</h4>
                    <p className="text-body-md text-on-secondary-container leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Image side */}
          <FadeUp className="w-full md:w-1/2" delay={0.15}>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/5 rounded-2xl -rotate-2 pointer-events-none" />
              <div className="relative aspect-square rounded-2xl overflow-hidden apple-shadow">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuARBKz_PopRvXIk9F4UfFltOF8d5D8sT9G73XcgoOpYK66WElACCW9qzEg1tFNOODynhrnYHl-QmQjuLog4ybHLne-oNBpJxQ2973XouImfpLl9pzX59fM-3qyUwvtvQnhDSzgu5mW9EI3r5i-I6EvVVjTXx5rZZJKFiqQ0j4uRNby0xwaJgovYV1_iKRO9GLdRJC9ONbhI6RzUNY_Eg3c9-GQjMgyL3jMSmibPNMrgibpRTvjXk9xXAgcGYC9bVD9nffRJGeNOX5Y"
                  alt="Advanced intraoral dental camera on a pristine dental tray"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
