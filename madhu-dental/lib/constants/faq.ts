export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I find the clinic from Sri Rama Orthopedic Hospital?',
    answer:
      'We are located just a 2-minute walk from Sri Rama Orthopedic Hospital. If you are facing the hospital main entrance, take a left and we are the third building on the right-hand side, clearly marked with our boutique signage.',
  },
  {
    id: 'faq-2',
    question: 'What should I bring for my first consultation?',
    answer:
      'Please bring a valid ID, any previous dental X-rays if available, and a list of current medications. Arriving 10 minutes early allows us to complete your boutique patient profile comfortably.',
  },
  {
    id: 'faq-3',
    question: 'Do you offer emergency dental services?',
    answer:
      'Yes, we prioritize dental emergencies including severe pain, broken teeth, or trauma. Please call our clinic directly for immediate triage and same-day scheduling.',
  },
  {
    id: 'faq-4',
    question: 'Is parking available at the clinic?',
    answer:
      'Dedicated parking is available for all Madhu Dental Care patients. Simply pull up to our entrance and our staff will assist you.',
  },
  {
    id: 'faq-5',
    question: 'How do I book an appointment online?',
    answer:
      'You can book an appointment by clicking the "Book Appointment" button on our website, calling us directly at +91 96188 90234, or messaging us on WhatsApp for instant scheduling.',
  },
]
