'use client'

import Image from 'next/image'
import { FadeUp } from '@/components/animations/MotionWrapper'

const clinicImages = [
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMy8UkwOo4GESc8w18vglIppSpvw9eZWGx_PpBnjdauy-jEEixABcWwUf9AgE6nNopow1_ktC4FRYBt4S66SB2WCANXOGZHwzDfFnI5dnErGmfvEYrYqQ4wAJUjLHSOOFoQKy9Ar4rViSXtgJGByV-c__blh57UoeR4Ze-gsxNyOicI1leuPFfae1vRZl7wizmLkmV-YS_vrqmGdVswdKS_GtbKfX2iJUTnLRQRDElIClQ6sJuIBP7-WTu2eMsJXUNlGiJC-yXQ-E',
    alt: 'Modern dental clinic waiting area with Scandinavian furniture',
    label: 'Patient Reception',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmfYD7dYBBsFVpif8PFfAHB9ENaarngvQ54K4Jh0qv1RRyxWnjnAjSlDjNFMqCzT2qFCn3FJRTDrBU48vtG5xH9XiekzsR4jHTzGUbUMCUe9FaiEr39vmkdrJzo1vspjDjdW60Du95AKWB_7S8T3jvC4Bwwg4uf8lI-NzSRgpZYRLCnQ4dVNN3i3TjqcfnQlIdMJlAGbtGkr9G_Pnz0nfcVRw_8eTr6HiySypcAETeOdaLoYfSpOZJ7DJE-I02KFE3hmQn6_aiJow',
    alt: 'State-of-the-art dental treatment room with sleek white chair',
    label: 'Clinical Suite',
  },
]

export function ClinicTour() {
  return (
    <section className="py-section-padding">
      <div className="max-w-container-max mx-auto px-5 md:px-16">
        {/* Header */}
        <FadeUp className="flex flex-col md:flex-row justify-between items-end gap-gutter mb-12">
          <div className="max-w-xl">
            <h2 className="text-headline-lg font-semibold text-on-surface mb-4">
              A Sanctuary for Smile
            </h2>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              Step into a clinical environment designed with the warmth of a
              luxury lounge. Our space is engineered to promote serenity from
              the moment you arrive.
            </p>
          </div>
        </FadeUp>

        {/* 2-col image grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {clinicImages.map((img, i) => (
            <FadeUp key={img.label} delay={i * 0.1}>
              <div className="relative overflow-hidden rounded-2xl group">
                <div className="aspect-video relative">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                {/* Glass label */}
                <div className="absolute bottom-4 left-4 glass-card px-6 py-3 rounded-xl apple-shadow">
                  <span className="text-label-md font-bold text-on-surface">
                    {img.label}
                  </span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
