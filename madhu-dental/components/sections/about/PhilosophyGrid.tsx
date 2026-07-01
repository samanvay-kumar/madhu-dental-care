'use client'

import { Eye, Headphones, Cpu } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { FadeUp, StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'
import { motion } from 'framer-motion'

interface PhilosophyCardProps {
  icon: LucideIcon
  iconBg: string
  title: string
  description: string
}

function PhilosophyCard({ icon: Icon, iconBg, title, description }: PhilosophyCardProps) {
  return (
    <motion.div
      className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 apple-shadow flex flex-col gap-4"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.2, 1, 0.3, 1] }}
    >
      <div className={`w-10 h-10 rounded-full ${iconBg} flex items-center justify-center`}>
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <h3 className="text-xl font-bold text-on-surface">{title}</h3>
      <p className="text-sm md:text-body-md text-on-surface-variant leading-relaxed">{description}</p>
    </motion.div>
  )
}

const values = [
  {
    icon: Eye,
    iconBg: 'bg-surface-container',
    title: 'Transparency',
    description:
      'Every procedure is explained in plain language. We provide clear digital imaging and itemized treatment plans so you are never in the dark about your oral health.',
  },
  {
    icon: Headphones,
    iconBg: 'bg-secondary-container',
    title: 'Comfort',
    description:
      'Dentistry should not be stressful. From our noise-canceling headphones to our gentle injection techniques, we prioritize your physical and mental ease.',
  },
  {
    icon: Cpu,
    iconBg: 'bg-primary-fixed',
    title: 'Technology',
    description:
      'We invest in precision. Our clinic utilizes 3D scanning, laser diagnostics, and digital impressions to provide faster, more accurate, and less invasive care.',
  },
]

export function PhilosophyGrid() {
  return (
    <section className="bg-surface-container-low py-section-padding">
      <div className="max-w-container-max mx-auto px-5 md:px-16">
        <FadeUp className="text-center mb-16">
          <h2 className="text-headline-lg font-semibold text-on-surface mb-4">
            The Madhu Philosophy
          </h2>
          <p className="text-body-md text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            We don&apos;t just treat teeth; we care for people. Our practice is
            anchored in three core values that define every patient interaction.
          </p>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {values.map((value) => (
            <StaggerItem key={value.title}>
              <PhilosophyCard {...value} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
