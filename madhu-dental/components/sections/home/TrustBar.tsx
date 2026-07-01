'use client'

import { StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'

const stats = [
  { value: '10k+', label: 'Happy Patients Served' },
  { value: '15+ Years', label: 'Of Local Trust & Care' },
  { value: 'Modern Tech', label: 'Advanced Digital Diagnostics' },
]

export function TrustBar() {
  return (
    <section className="py-12 bg-surface-container-lowest border-y border-outline-variant/10">
      <div className="max-w-container-max mx-auto px-5 md:px-16">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x divide-outline-variant/20">
          {stats.map(({ value, label }) => (
            <StaggerItem
              key={label}
              className="flex flex-col items-center md:items-start md:px-10"
            >
              <span className="text-headline-md font-semibold text-primary">
                {value}
              </span>
              <span className="text-label-md font-medium text-on-surface-variant uppercase tracking-wider mt-1">
                {label}
              </span>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
