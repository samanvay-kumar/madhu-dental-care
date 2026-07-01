'use client'

import Link from 'next/link'
import { MapPin, Phone, MessageCircle, ArrowUpRight, Zap } from 'lucide-react'
import { FadeUp, StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'

const contactCards = [
  {
    icon: MapPin,
    title: 'Our Location',
    detail: 'Hospital Lane, Near Sri Rama Orthopedic Hospital, Mahalaxmi Colony, Armur, Telangana – 503224',
    link: { label: 'Get Directions', href: 'https://share.google/L7tUEvyGNqng1udTe', icon: ArrowUpRight },
  },
  {
    icon: Phone,
    title: 'Call Us',
    detail: '+91 96188 90234',
    sub: 'Mon – Sat, 10:00 AM – 8:00 PM',
    link: { label: 'Call Now', href: 'tel:+919618890234', icon: Phone },
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    detail: 'Instant support & booking',
    link: { label: 'Chat Now', href: 'https://wa.me/919618890234', icon: Zap },
  },
]

export function ContactHero() {
  return (
    <section className="max-w-container-max mx-auto px-5 md:px-16 mb-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Info column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <FadeUp>
            <span className="text-primary font-medium text-xs tracking-widest uppercase mb-2 block">
              Reach Out
            </span>
            <h1 className="text-headline-md font-semibold text-on-background leading-tight mb-2">
              Expert dental care near Sri Rama Orthopedic Hospital.
            </h1>
            <p className="text-sm text-on-secondary-container max-w-md leading-relaxed">
              We are dedicated to providing compassionate, reliable dental care for patients of all ages. Visit our clinic today for honest consultations and gentle treatments.
            </p>
          </FadeUp>
 
          <StaggerContainer className="flex flex-col gap-3.5">
            {contactCards.map(({ icon: Icon, title, detail, sub, link }) => (
              <StaggerItem key={title}>
                <div className="glass-card p-3.5 rounded-xl premium-shadow flex items-start gap-3 hover:shadow-md transition-shadow group border border-outline-variant/15">
                  <div className="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center text-primary group-hover:scale-105 transition-transform shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-on-background mb-0.5">{title}</h4>
                    <p className="text-xs text-on-secondary-container leading-relaxed">{detail}</p>
                    {sub && (
                      <p className="text-[11px] text-on-secondary-container/60 mt-0.5">{sub}</p>
                    )}
                    {link && (
                      <Link
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-primary font-semibold mt-1 inline-flex items-center gap-1 hover:underline text-[11px]"
                      >
                        {link.label}
                        <link.icon className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
 
        {/* Map column */}
        <FadeUp
          className="lg:col-span-7 h-[380px] lg:h-[500px] w-full rounded-xl overflow-hidden premium-shadow border border-outline-variant/15"
          delay={0.2}
        >
          <iframe
            title="Madhu Dental Care Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12429.925702749868!2d78.29291295166205!3d18.788374242456175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcdc18d88192d57%3A0x443d75f866875326!2sMADHU%20DENTAL%20CARE!5e0!3m2!1sen!2sin!4v1782855942661!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </FadeUp>
      </div>
    </section>
  )
}
