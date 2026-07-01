'use client'

import Link from 'next/link'
import { FadeUp } from '@/components/animations/MotionWrapper'

export function ServicesCTA() {
  return (
    <section className="max-w-container-max mx-auto px-5 md:px-16 py-32">
      <FadeUp>
        <div className="bg-primary text-on-primary rounded-2xl p-12 md:p-16 soft-shadow relative overflow-hidden text-center">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24 pointer-events-none" />

          <h2 className="text-headline-lg-mobile md:text-headline-lg font-semibold mb-6 relative z-10">
            Ready to transform your smile?
          </h2>
          <p className="text-body-lg text-on-primary/80 mb-10 max-w-2xl mx-auto relative z-10 leading-relaxed">
            Book a consultation with our experts today and experience the
            difference of premium dental care in Armur.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center relative z-10">
            <Link
              href="tel:+919618890234"
              className="px-10 py-4 bg-surface-container-lowest text-primary rounded-full font-semibold text-label-md hover:bg-white transition-all active:scale-95"
            >
              Book Online Now
            </Link>
            <Link
              href="tel:+919618890234"
              className="px-10 py-4 border border-on-primary/30 text-on-primary rounded-full font-semibold text-label-md hover:bg-white/10 transition-all active:scale-95"
            >
              Call Us Directly
            </Link>
          </div>
        </div>
      </FadeUp>
    </section>
  )
}
