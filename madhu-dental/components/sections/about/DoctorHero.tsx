'use client'

import Image from 'next/image'
import { FadeUp } from '@/components/animations/MotionWrapper'

export function DoctorHero() {
  return (
    <section className="max-w-container-max mx-auto px-5 md:px-16 mb-section-padding">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
        {/* Image side */}
        <FadeUp className="md:col-span-5 relative group">
          <div className="absolute -inset-4 bg-primary-fixed rounded-2xl -z-10 group-hover:scale-105 transition-transform duration-700 opacity-30 pointer-events-none" />
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden apple-shadow">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7_A4Wd7xtLNzZ_NJQuXxU1MBQlmav7OURIHl4W0y8bYa3wTN3U6C4VA2bJ8L1TNLySfYOF9iZwOGUNb6XZ8BV_obBKqHwAGVVW-dnyT04QzT2yfUPgx22s_7u09wJ8ecyCoOUEG0yRJfU3m9hTtgUX7UdLS3RnbwyerDum_WRa3IVpEJZwD-kY1185UvQAB_FiZTfDoaH0xCatC5N3eLs87q06N3RjVJ4hgtiW-atOxn13Cvf905jtMA44BuRQbjXvd8y_CqlWn8"
              alt="Portrait of Dr. S. Nihar in a clean clinical setting"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover object-top"
            />
          </div>
        </FadeUp>

        {/* Content side */}
        <FadeUp className="md:col-span-7 flex flex-col gap-6 md:pl-12" delay={0.15}>
          <span className="text-primary font-medium text-label-md tracking-widest uppercase">
            Cosmetic Dental Surgeon{' '}
            <span className="block text-[10px] opacity-70 mt-1 normal-case tracking-normal">
              Reg. No. A-6843
            </span>
          </span>

          <h1 className="text-display-lg-mobile md:text-display-lg font-bold text-on-surface leading-tight">
            Dr. S. Nihar
          </h1>

          <div className="w-20 h-1 bg-primary/20 rounded-full" />

          <p className="text-body-lg text-on-surface-variant leading-relaxed">
            With over two decades of clinical mastery, Dr. Nihar embodies the
            convergence of artisanal craftsmanship and medical science. His
            practice is built on a foundation of{' '}
            <span className="text-on-surface font-semibold">
              Expert Precision
            </span>{' '}
            and an unwavering{' '}
            <span className="text-on-surface font-semibold">
              Patient-First Philosophy
            </span>
            .
          </p>

          <p className="text-body-md text-on-surface-variant leading-relaxed">
            Dr. Nihar specializes in advanced restorative and cosmetic
            procedures, utilizing the latest in digital dentistry to ensure
            results that are as durable as they are beautiful. He believes that
            the most effective treatment begins with a listening ear and a calm
            environment.
          </p>

          {/* Stats */}
          <div className="flex gap-12 mt-4">
            <div>
              <div className="text-headline-md font-semibold text-primary">20+</div>
              <div className="text-label-md font-medium text-on-secondary-container mt-1">
                Years Experience
              </div>
            </div>
            <div>
              <div className="text-headline-md font-semibold text-primary">5k+</div>
              <div className="text-label-md font-medium text-on-secondary-container mt-1">
                Successful Cases
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
