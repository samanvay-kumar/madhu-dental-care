import type { Metadata } from 'next'
import { ContactHero } from '@/components/sections/contact/ContactHero'
import { FaqSection } from '@/components/sections/contact/FaqSection'
import { ReviewsSlider } from '@/components/sections/contact/ReviewsSlider'

export const metadata: Metadata = {
  description:
    'Contact Madhu Dental Care in Armur. Located near Sri Rama Orthopedic Hospital. Call +91 96188 90234 or WhatsApp us for appointments. Get answers to frequently asked questions.',
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where is Madhu Dental Care located?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Madhu Dental Care is located at Hospital Lane, Near Sri Rama Orthopedic Hospital, Mahalaxmi Colony, Armur, Telangana – 503224.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I book an emergency appointment?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For immediate dental assistance, call us directly at +91 96188 90234 or message us via WhatsApp for prioritized scheduling.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer emergency dental services?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, we prioritize dental emergencies including severe pain, broken teeth, or trauma. Please call our clinic directly for immediate triage and same-day scheduling.',
      },
    },
  ],
}

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="pt-32 pb-24">
        <ContactHero />
        <FaqSection />
        <ReviewsSlider />
      </div>
    </>
  )
}
