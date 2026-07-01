'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Wand2, Wind, Gem, LayoutGrid, Building2, Layers, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { FadeUp, StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'
import { motion } from 'framer-motion'

interface BentoCardProps {
  icon: LucideIcon
  title: string
  description: string
  href: string
  className?: string
  imageSrc?: string
  imageAlt?: string
  imageOrientation?: 'bottom' | 'right'
}

function BentoCard({ icon: Icon, title, description, href, className = '', imageSrc, imageAlt, imageOrientation = 'bottom' }: BentoCardProps) {
  return (
    <motion.div
      className={`bg-surface-container-lowest rounded-xl p-6 soft-shadow border border-outline-variant/15 cursor-pointer hover-lift group ${className}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.2, 1, 0.3, 1] }}
    >
      {imageOrientation === 'right' && imageSrc ? (
        <div className="flex flex-col md:flex-row gap-6 h-full items-center">
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-on-background mb-2">{title}</h3>
              <p className="text-sm md:text-body-md text-on-secondary-container mb-4 leading-relaxed">{description}</p>
              <Link href={href} className="inline-flex items-center gap-2 text-primary font-semibold text-label-md group-hover:gap-3 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-square rounded-xl overflow-hidden shrink-0 relative">
            <Image src={imageSrc} alt={imageAlt ?? title} fill sizes="300px" className="object-cover" />
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-full justify-between gap-6">
          <div>
            <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center mb-4">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-on-background mb-2">{title}</h3>
            <p className="text-sm md:text-body-md text-on-secondary-container mb-4 leading-relaxed">{description}</p>
            <Link href={href} className="inline-flex items-center gap-2 text-primary font-semibold text-label-md group-hover:gap-3 transition-all">
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {imageSrc && (
            <div className="rounded-xl overflow-hidden aspect-video md:aspect-[21/9] relative w-full h-44 md:h-auto">
              <Image src={imageSrc} alt={imageAlt ?? title} fill sizes="(max-width: 768px) 100vw, 66vw" className="object-cover" />
            </div>
          )}
        </div>
      )}
    </motion.div>
  )
}

export function ServicesBentoGrid() {
  return (
    <section className="max-w-container-max mx-auto px-5 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-gutter mb-32">
      {/* 1. Smile Design — Featured (col-span-8) */}
      <StaggerContainer className="md:col-span-8">
        <StaggerItem>
          <BentoCard
            icon={Wand2}
            title="Smile Design"
            description="Planning your treatment beforehand using digital tools lets you visualize the potential results. We aim to help you achieve a natural, balanced smile that fits your facial features and boosts your daily confidence."
            href="/services#smile-design"
            imageAlt="Smile design process planning at Madhu Dental Care"
          />
        </StaggerItem>
      </StaggerContainer>

      {/* 2. Root Canal (col-span-4) */}
      <StaggerContainer className="md:col-span-4">
        <StaggerItem>
          <BentoCard
            icon={Wind}
            title="Root Canal Treatment"
            description="We use gentle endodontic techniques and modern diagnostic tools to save your natural teeth whenever possible, focusing on swift pain relief and long-term tooth health."
            href="/services#root-canal"
          />
        </StaggerItem>
      </StaggerContainer>

      {/* 3. Cosmetic */}
      <FadeUp className="md:col-span-4" delay={0.05}>
        <BentoCard
          icon={Gem}
          title="Cosmetic Dentistry"
          description="From safe, professional teeth whitening to minor composite bonding, we help correct dental irregularities to give you a clean, comfortable, and natural-looking smile."
          href="/services#cosmetic"
        />
      </FadeUp>

      {/* 4. Aligners */}
      <FadeUp className="md:col-span-4" delay={0.1}>
        <BentoCard
          icon={LayoutGrid}
          title="Aligners & Braces"
          description="We offer custom clear aligners and traditional braces for children and adults to align misaligned teeth, improve bite comfort, and make daily brushing and flossing easier."
          href="/services#aligners"
        />
      </FadeUp>

      {/* 5. Crowns */}
      <FadeUp className="md:col-span-4" delay={0.15}>
        <BentoCard
          icon={Building2}
          title="Crowns & Bridges"
          description="Durable, custom-fit ceramic caps and dental bridges to protect weakened teeth or replace missing ones, designed to restore your normal chewing function."
          href="/services#crowns"
        />
      </FadeUp>

      {/* 6. Implants (col-span-6, image right) */}
      <FadeUp className="md:col-span-6" delay={0.1}>
        <div className="relative">
          <BentoCard
            icon={Layers}
            title="Dental Implants"
            description="A reliable, long-lasting solution to replace missing teeth. Implants look and feel like natural teeth, providing strong support for comfortable eating and speech."
            href="/services#implants"
            imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuBrH9-S-ZXbvkDEy58MIr0sWk6vgVKoG6934kegFojyLxdufhU4zFWZEXc0uaDQWg3sUaeyeHmOwJ-jDdSSRRrfnqMDYJU1IbQLV6-Bg1kDNbTYPXurN8tYvYn_YEYf7iFA-OfbYPYgQ5cN_CKPcmZvekPUmrMGOfwxHcPo8kqdx4otcGgVxJHLZ1Iw_nlVd3jCXw9HostTEH883kRMVECt-r-EKvEm00JauGIsCI6iWLOX-cfyryylfc8n2qFiwDujO7inQeVVvLg"
            imageAlt="3D rendering of a dental implant alongside a ceramic crown"
            imageOrientation="right"
          />
        </div>
      </FadeUp>

      {/* 7. Gum Care (col-span-6) */}
      <FadeUp className="md:col-span-6" delay={0.15}>
        <BentoCard
          icon={Zap}
          title="Gum Care & Laser Dentistry"
          description="Treatments focused on keeping your gums healthy and preventing bone loss. We use modern, gentle therapies to treat gum tissues without unnecessary discomfort."
          href="/services#gum-care"
        />
      </FadeUp>
    </section>
  )
}
