'use client'

import Link from 'next/link'
import { useRef, useState, useEffect } from 'react'
import { Sparkles, Layers, Wand2, HeartPulse, ArrowRight } from 'lucide-react'
import { FadeUp } from '@/components/animations/MotionWrapper'
import type { LucideIcon } from 'lucide-react'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  href: string
}

function ServiceCard({ icon: Icon, title, description, href }: ServiceCardProps) {
  return (
    <div className="w-[280px] md:w-[340px] p-6 bg-surface-container-lowest rounded-xl group hover:bg-inverse-surface border border-outline-variant/15 transition-all duration-500 cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between h-[240px] shrink-0 select-none">
      <div>
        <div className="w-9 h-9 rounded-full bg-primary/8 flex items-center justify-center mb-4 group-hover:bg-white/15 transition-colors">
          <Icon className="w-4.5 h-4.5 text-primary group-hover:text-white transition-colors" />
        </div>
        <h3 className="text-lg font-bold mb-2 text-on-surface group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="text-xs md:text-sm text-on-surface-variant group-hover:text-white/75 mb-4 transition-colors leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 text-primary font-semibold text-xs group-hover:text-white transition-colors"
      >
        Learn More
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  )
}

const services = [
  {
    icon: Sparkles,
    title: 'Digital Smile Design',
    description:
      'Visualize your transformation before we start. Advanced 3D modelling for perfect aesthetics.',
    href: '/services#smile-design',
  },
  {
    icon: Layers,
    title: 'Boutique Implants',
    description:
      'Titanium-grade precision and custom zirconia crowns for lifetime durability.',
    href: '/services#implants',
  },
  {
    icon: Wand2,
    title: 'Clear Orthodontics',
    description:
      'The invisible path to alignment. Personalized aligner plans for children and adults.',
    href: '/services#orthodontics',
  },
  {
    icon: HeartPulse,
    title: 'Painless Therapy',
    description:
      'Laser-assisted endodontics and specialized sedation for a stress-free experience.',
    href: '/services#painless',
  },
]

// Duplicate the items array to make the auto-scrolling loop mathematically seamless
const doubleServices = [...services, ...services]

export function ServicesCarousel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isInteracting, setIsInteracting] = useState(false)
  const isInteractingRef = useRef(false)

  // Sync ref with state to read inside requestAnimationFrame loop without re-triggering effects
  useEffect(() => {
    isInteractingRef.current = isInteracting
  }, [isInteracting])

  // Continuous auto-scrolling loop using requestAnimationFrame
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationFrameId: number
    let lastTime = performance.now()
    const speed = 0.035 // Pixels per millisecond

    const scroll = (time: number) => {
      const delta = time - lastTime
      lastTime = time

      if (!isInteractingRef.current && container) {
        container.scrollLeft += speed * delta
        
        // Loop back seamlessly once scrolled halfway through the duplicated items
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0
        }
      }
      animationFrameId = requestAnimationFrame(scroll)
    }

    animationFrameId = requestAnimationFrame(scroll)

    return () => cancelAnimationFrame(animationFrameId)
  }, [])

  // Mouse drag-to-scroll on desktop screens
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsInteracting(true)
    const container = containerRef.current
    if (!container) return

    const startX = e.pageX - container.offsetLeft
    const initialScrollLeft = container.scrollLeft

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!container) return
      const x = moveEvent.pageX - container.offsetLeft
      const walk = (x - startX) * 1.5 // Scroll multiplier
      container.scrollLeft = initialScrollLeft - walk
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      
      // Delay resuming auto-scroll to let the user read
      setTimeout(() => {
        setIsInteracting(false)
      }, 2000)
    };

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  // Touch handlers to pause auto-scroll during swiping on mobile screens
  const handleTouchStart = () => {
    setIsInteracting(true)
  }

  const handleTouchEnd = () => {
    setTimeout(() => {
      setIsInteracting(false)
    }, 2000)
  }

  return (
    <section id="services" className="py-24 bg-background overflow-hidden">
      <div className="max-w-container-max mx-auto px-5 md:px-16 mb-12">
        <FadeUp>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-2.5 block">
            Discover
          </span>
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-semibold text-primary mb-4">
            Precision Services
          </h2>
          <p className="text-body-md md:text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
            Curated dental treatments designed with aesthetic precision. Swipe left or right to explore them freely.
          </p>
        </FadeUp>
      </div>

      {/* Auto-scrolling + Drag-swipable track */}
      <div className="w-full relative mb-14 select-none">
        {/* Left & Right gradient masks for premium fades */}
        <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex gap-6 overflow-x-auto hide-scrollbar px-5 md:px-16 cursor-grab active:cursor-grabbing py-4"
        >
          {doubleServices.map((service, index) => (
            <ServiceCard key={`${service.title}-${index}`} {...service} />
          ))}
        </div>
      </div>

      {/* View All Services Link */}
      <div className="flex justify-center">
        <FadeUp delay={0.15}>
          <Link
            href="/services"
            className="px-8 py-3.5 bg-primary text-white rounded-full font-semibold text-label-md hover:bg-primary/90 hover:shadow-lg active:scale-95 transition-all duration-300 inline-flex items-center gap-2"
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </FadeUp>
      </div>
    </section>
  )
}
