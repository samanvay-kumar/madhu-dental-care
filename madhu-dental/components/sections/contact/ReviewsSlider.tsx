'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Quote } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { REVIEWS } from '@/lib/constants/reviews'
import type { Review } from '@/lib/constants/reviews'

export function ReviewsSlider() {
  const [index, setIndex] = useState(0)

  // Dynamically group reviews into pairs of 2
  const pairs: Review[][] = []
  for (let i = 0; i < REVIEWS.length; i += 2) {
    if (i + 1 < REVIEWS.length) {
      pairs.push([REVIEWS[i], REVIEWS[i + 1]])
    } else {
      pairs.push([REVIEWS[i]])
    }
  }

  // Auto-rotate slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % pairs.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [pairs.length])

  const currentPair = pairs[index] || []

  return (
    <section className="bg-inverse-surface py-28 text-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Subtitle */}
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#FBBC05] mb-4">
          Stories
        </span>
        
        {/* Main Title */}
        <h2 className="text-2xl md:text-headline-lg font-bold text-white mb-12 leading-tight">
          What our patients say
        </h2>

        {/* Slider Area */}
        <div className="w-full relative min-h-[360px] md:min-h-[260px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.97, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -15 }}
              transition={{ duration: 0.5, ease: [0.2, 1, 0.3, 1] }}
              className="grid grid-cols-2 gap-3 xs:gap-4 md:gap-8 w-full max-w-5xl"
            >
              {currentPair.map((review) => (
                <div
                  key={review.id}
                  className="bg-black border border-white/10 rounded-2xl p-3 xs:p-4 sm:p-7 md:p-8 flex flex-col justify-between shadow-2xl relative text-left min-h-[110px] xs:min-h-[135px] sm:min-h-[250px] md:min-h-[220px]"
                >
                  {/* Decorative Quote Mark in top right of card */}
                  <div className="absolute top-3 right-3 sm:top-6 sm:right-6 text-[#FBBC05] opacity-10 pointer-events-none">
                    <Quote className="w-3 h-3 sm:w-8 sm:h-8 fill-current scale-y-[-1] rotate-180" />
                  </div>

                  {/* Quote Text */}
                  <p className="text-[10px] xs:text-xs sm:text-sm md:text-base text-white/90 leading-relaxed italic mb-2 xs:mb-4 sm:mb-8 relative z-10">
                    “{review.quote}”
                  </p>

                  {/* Patient Profile info */}
                  <div className="flex items-center gap-1.5 xs:gap-2 sm:gap-3.5 mt-auto border-t border-white/5 pt-2 sm:pt-4">
                    <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full overflow-hidden relative border border-white/10 shrink-0">
                      <Image
                        src={review.avatarSrc}
                        alt={review.avatarAlt}
                        fill
                        sizes="(max-width: 640px) 28px, 40px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-white text-[9px] xs:text-xs sm:text-sm leading-tight">
                        {review.name}
                      </p>
                      <p className="text-white/50 text-[8px] xs:text-[10px] sm:text-xs font-medium mt-0.5">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="flex gap-2.5 mt-12 justify-center items-center">
          {pairs.map((pair, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2.5 transition-all duration-300 rounded-full cursor-pointer ${
                i === index 
                  ? 'w-7 bg-[#FBBC05]' 
                  : 'w-2.5 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
